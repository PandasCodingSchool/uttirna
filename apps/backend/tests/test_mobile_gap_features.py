import unittest
from datetime import date, timedelta
from unittest.mock import AsyncMock, patch

from fastapi import HTTPException

from app.cache import get_cache
from app.db.models import Exam, PracticeAnswer, Question
from app.db.models.enums import ConfidenceLevel, QuestionSourceType
from app.schemas.exam_attempt import StartExamRequest
from app.services import free_plan, practice_progress_service
from app.services.exam_session_service import ExamSessionService, dynamic_exam_name
from app.services.planner_engine import PlanOptions, build_schedule, js_dow
from tests import test_dynamic_subject_exam as bank


class TestMobileGapFeatures(unittest.IsolatedAsyncioTestCase):
    """Uses the subject-wise test's question bank: Polity (Constitution, Parliament) and History."""

    async def asyncSetUp(self):
        await get_cache().delete_pattern("*")
        await bank.TestDynamicSubjectExam.asyncSetUp(self)

    async def asyncTearDown(self):
        await get_cache().delete_pattern("*")
        await self.engine.dispose()

    async def test_several_subjects_draw_from_each(self):
        async with self.session_factory() as s:
            service = ExamSessionService(s)
            both = await service.count_dynamic_questions(
                StartExamRequest(exam_id="dynamic", dynamic_subjects=["Polity", "history"]))
            polity = await service.count_dynamic_questions(StartExamRequest(exam_id="dynamic", dynamic_subject="Polity"))
            history = await service.count_dynamic_questions(StartExamRequest(exam_id="dynamic", dynamic_subject="History"))
        self.assertEqual(both, polity + history)
        name = dynamic_exam_name(StartExamRequest(exam_id="dynamic", dynamic_subjects=["Polity", "History"]))
        self.assertTrue(name.startswith("Polity + History"))

    async def test_weak_topics_come_first(self):
        async with self.session_factory() as s:
            from sqlmodel import select
            from app.db.models import QuestionHierarchyLink
            # Wrong on every History question, so History's subtopic is the weak one
            links = (await s.exec(select(QuestionHierarchyLink))).all()
            for link in links:
                if link.question_id in self.history_ids:
                    q = await s.get(Question, link.question_id)
                    q.subtopic_id = link.subtopic_id
                    s.add(q)
                    s.add(PracticeAnswer(user_id=self.user.id, question_id=q.id, is_correct=False))
            await s.commit()
            req = StartExamRequest(exam_id="dynamic", dynamic_weak_first=True, dynamic_limit=len(self.history_ids))
            with patch.object(free_plan, "is_limited", AsyncMock(return_value=True)):
                with self.assertRaises(HTTPException) as refused:
                    await ExamSessionService(s)._select_dynamic_questions(req, self.user.id)
            self.assertEqual(refused.exception.status_code, 403)
            with patch.object(free_plan, "is_limited", AsyncMock(return_value=False)):
                rows = await ExamSessionService(s)._select_dynamic_questions(req, self.user.id)
        self.assertEqual({r[0] for r in rows}, self.history_ids)

    async def test_progress_counts_attempted_questions_once(self):
        answered = next(iter(self.history_ids))
        async with self.session_factory() as s:
            s.add_all([PracticeAnswer(user_id=self.user.id, question_id=answered, is_correct=True),
                       PracticeAnswer(user_id=self.user.id, question_id=answered, is_correct=False)])
            await s.commit()
            rows = (await practice_progress_service.progress(s, self.user.id))["rows"]
            topics = (await practice_progress_service.progress(s, self.user.id, "polity"))["rows"]
        history = next(r for r in rows if r["name"] == "History")
        self.assertEqual((history["total"], history["attempted"]), (len(self.history_ids), 1))
        self.assertEqual({r["name"] for r in topics}, {"Constitution", "Parliament"})

    async def test_topic_frequency_by_year(self):
        async with self.session_factory() as s:
            from sqlmodel import select
            for exam in (await s.exec(select(Exam))).all():
                exam.exam_type = QuestionSourceType.PYQ
                s.add(exam)
            await s.commit()
            out = await practice_progress_service.topic_frequency(s, "Polity")
        self.assertEqual(out["years"], [2022, 2023])
        parliament = next(t for t in out["topics"] if t["topic"] == "Parliament")
        self.assertEqual(parliament["total"], sum(parliament["by_year"]))
        self.assertEqual(parliament["by_year"][0], 1)

    async def test_bookmarks_filter_by_subject(self):
        from fastapi import Response
        from app.db.models import QuestionBookmark
        from app.routers.users import list_bookmarks
        history = next(iter(self.history_ids))
        polity = next(iter(self.polity_ids))
        async with self.session_factory() as s:
            s.add_all([QuestionBookmark(user_id=self.user.id, question_id=history),
                       QuestionBookmark(user_id=self.user.id, question_id=polity)])
            await s.commit()
            out = await list_bookmarks(Response(), skip=0, limit=10, q=None, difficulty=None, subject="history",
                                       session=s, current_user=self.user)
        self.assertEqual((out["total"], out["items"][0]["question_id"]), (1, str(history)))
        self.assertEqual(out["subjects"], ["History", "Polity"])

    def test_off_days_are_left_free(self):
        items = [{"sub": "Polity", "top": "T", "st": f"S{i}", "id": i, "bank": None} for i in range(10)]
        today = date(2027, 1, 4)
        schedule = build_schedule(items, 14, PlanOptions(rest=0, off_days=[6], mock=None, tail=False), today)
        kinds = {js_dow(today + timedelta(days=i)): kind for i, kind in enumerate(schedule["cal"])}
        self.assertEqual((kinds[0], kinds[6], kinds[1]), ("rest", "rest", "study"))

