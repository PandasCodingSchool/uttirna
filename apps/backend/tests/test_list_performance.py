"""Attempt lists read list_meta_json instead of the full report; subject accuracy is counted in the database."""
import pytest
from sqlalchemy.ext.asyncio import create_async_engine
from sqlalchemy.pool import StaticPool
from sqlmodel import SQLModel
from sqlmodel.ext.asyncio.session import AsyncSession

from app.cache import get_cache
from app.db.models import Exam, ExamAttempt, User
from app.db.models.analytics import ExamQuestionResponse, build_list_meta
from app.db.models.enums import AttemptStatus, QuestionSourceType
from app.db.models.question import Question, QuestionOption
from app.services.analytics_service import AnalyticsService
from app.services.exam_session_service import ExamSessionService


@pytest.fixture
def anyio_backend():
    return "asyncio"


@pytest.fixture
async def session():
    engine = create_async_engine(
        "sqlite+aiosqlite:///:memory:", connect_args={"check_same_thread": False}, poolclass=StaticPool
    )
    async with engine.begin() as conn:
        await conn.run_sync(SQLModel.metadata.create_all)
    await get_cache().clear()
    async with AsyncSession(engine, expire_on_commit=False) as s:
        s.add(User(id=1, full_name="Test Student", email="student@example.test"))
        s.add(Exam(id=1, code="E1", name="GS Paper 2024", exam_type=QuestionSourceType.PYQ,
                   subject_code="Polity", source_year=2024))
        await s.commit()
        yield s
    await get_cache().clear()
    await engine.dispose()


def test_build_list_meta_keeps_only_list_fields():
    report = {
        "topic_name": "Rivers", "accuracy": 0, "is_guest_synced": False, "target_exam": None,
        "part_1_per_question_analysis": ["large"],
        "metadata": {"exam_attempt": {"exam_name": "Mock 1"}},
    }
    assert build_list_meta(report) == {
        "topic_name": "Rivers", "accuracy": 0, "is_guest_synced": False, "meta_exam_name": "Mock 1",
    }
    assert build_list_meta(None) is None
    assert build_list_meta({"metadata": "text"}) == {}


@pytest.mark.anyio
async def test_list_meta_follows_the_report(session):
    attempt = ExamAttempt(user_id=1, exam_id=1, report_metadata_json={"topic_name": "Rivers", "big": "x"})
    session.add(attempt)
    await session.commit()
    await session.refresh(attempt)
    assert attempt.list_meta_json == {"topic_name": "Rivers"}

    attempt.report_metadata_json = {"traceable_exam_name": "Mock 7"}
    await session.commit()
    await session.refresh(attempt)
    assert attempt.list_meta_json == {"traceable_exam_name": "Mock 7"}

    # Saving something else leaves it alone; clearing the report (evaluation retry) clears it
    attempt.total_score = 5
    await session.commit()
    await session.refresh(attempt)
    assert attempt.list_meta_json == {"traceable_exam_name": "Mock 7"}
    attempt.report_metadata_json = None
    await session.commit()
    await session.refresh(attempt)
    assert attempt.list_meta_json is None


@pytest.mark.anyio
async def test_attempt_list_and_dashboard_names(session):
    session.add(ExamAttempt(user_id=1, exam_id=1, total_questions=10, report_metadata_json={
        "is_guest_synced": True, "topic_name": "Rivers", "accuracy": 42.5}))
    await session.commit()
    session.add(ExamAttempt(user_id=1, exam_id=1, total_questions=100))
    await session.commit()
    service = ExamSessionService(session)
    names = {i["exam_name"] for i in (await service.list_user_attempts(user_id=1))["items"]}
    assert names == {"Guest Practice: Rivers (10 Qs)", "GS Paper 2024"}

    guest = next(a for a in (await service.get_student_dashboard_stats(1))["recentAttempts"] if a["isGuestSynced"])
    assert guest["examName"] == "Guest Practice: Rivers (10 Qs)"
    assert guest["accuracy"] == 42.5


@pytest.mark.anyio
async def test_subject_performance_counts_every_answer(session):
    session.add(Question(id=1, exam_id=1, question_number_in_paper=1, section_code="Economy"))
    session.add(Question(id=2, exam_id=1, question_number_in_paper=2))
    session.add(QuestionOption(id=1, question_id=1, option_label="A", display_order=1))
    session.add(QuestionOption(id=2, question_id=2, option_label="A", display_order=1))
    for attempt_id, correct in ((1, True), (2, False)):
        session.add(ExamAttempt(id=attempt_id, user_id=1, exam_id=1, status=AttemptStatus.EVALUATED))
        session.add(ExamQuestionResponse(attempt_id=attempt_id, question_id=1, selected_option_id=1, is_correct=correct))
    session.add(ExamQuestionResponse(attempt_id=1, question_id=2, selected_option_id=2, is_correct=True))
    session.add(ExamQuestionResponse(attempt_id=2, question_id=2))  # unanswered: not counted
    await session.commit()

    by_subject = {s["subject"]: s for s in await AnalyticsService(session).get_user_subject_performance(1)}
    assert (by_subject["Economy"]["total_attempted"], by_subject["Economy"]["accuracy"]) == (2, 50)
    assert (by_subject["Polity"]["total_attempted"], by_subject["Polity"]["accuracy"]) == (1, 100)
