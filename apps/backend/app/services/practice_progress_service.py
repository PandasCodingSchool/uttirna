"""How much of the question bank a student has worked through, and how often each topic is asked."""
from collections import defaultdict
from typing import Any, Dict, List, Optional, Set, Tuple

from sqlalchemy import func
from sqlmodel import col, select
from sqlmodel.ext.asyncio.session import AsyncSession

from app.db.models import Exam, Question, QuestionHierarchyLink, Subject, Subtopic, Topic
from app.db.models.analytics import ExamAttempt, ExamQuestionResponse, PracticeAnswer
from app.db.models.enums import QuestionSourceType, QuestionStatus
from app.services.study_plan_generator import _DONE


async def tagged(session: AsyncSession, subject: Optional[str], *extra, where=()) -> List[Any]:
    """(question_id, subject, topic, *extra) for published questions, tagged by their own subtopic or a link."""
    rows: List[Any] = []
    for via_link in (False, True):
        stmt = select(Question.id, Subject.name, Topic.name, *extra).select_from(Question)
        if via_link:
            stmt = stmt.join(QuestionHierarchyLink, col(QuestionHierarchyLink.question_id) == col(Question.id))
            stmt = stmt.join(Subtopic, col(Subtopic.id) == col(QuestionHierarchyLink.subtopic_id))
        else:
            stmt = stmt.join(Subtopic, col(Subtopic.id) == col(Question.subtopic_id))
        stmt = (stmt.join(Topic, col(Topic.id) == col(Subtopic.topic_id))
                .join(Subject, col(Subject.id) == col(Topic.subject_id))
                .join(Exam, col(Exam.id) == col(Question.exam_id), isouter=True)
                .where(Question.status == QuestionStatus.PUBLISHED, *where))
        if subject:
            stmt = stmt.where(func.lower(Subject.name) == subject.lower())
        rows.extend((await session.exec(stmt)).all())
    return rows


async def _attempted(session: AsyncSession, user_id: int) -> Set[int]:
    """Every question the student has answered, in a finished test or in practice."""
    tests = await session.exec(
        select(ExamQuestionResponse.question_id)
        .join(ExamAttempt, col(ExamAttempt.id) == col(ExamQuestionResponse.attempt_id))
        .where(ExamAttempt.user_id == user_id, col(ExamAttempt.status).in_(_DONE),
               col(ExamQuestionResponse.selected_option_id).is_not(None)))
    practice = await session.exec(select(PracticeAnswer.question_id).where(PracticeAnswer.user_id == user_id))
    return set(tests.all()) | set(practice.all())


async def progress(session: AsyncSession, user_id: int, subject: Optional[str] = None) -> Dict[str, Any]:
    """Published and attempted question counts per subject, or per topic when a subject is given."""
    done = await _attempted(session, user_id)
    groups: Dict[str, Set[int]] = defaultdict(set)
    for question_id, subject_name, topic_name in await tagged(session, subject):
        groups[topic_name if subject else subject_name].add(question_id)
    return {"rows": [{"name": name, "total": len(ids), "attempted": len(ids & done)}
                     for name, ids in sorted(groups.items())]}


async def topic_frequency(session: AsyncSession, subject: str, years: int = 10) -> Dict[str, Any]:
    """Past-paper questions per topic per year, for the latest `years` years that have any."""
    year = func.coalesce(Question.source_year, Exam.source_year)
    past_paper = (col(Exam.exam_type) == QuestionSourceType.PYQ, year.is_not(None))
    asked: Set[Tuple[int, str, int]] = {
        (question_id, topic, int(y))
        for question_id, _subject, topic, y in await tagged(session, subject, year, where=past_paper)
    }
    shown = sorted({y for _q, _t, y in asked})[-years:]
    counts: Dict[str, Dict[int, int]] = defaultdict(lambda: defaultdict(int))
    for _question_id, topic, y in asked:
        if y in shown:
            counts[topic][y] += 1
    topics = [{"topic": t, "total": sum(by.values()), "by_year": [by.get(y, 0) for y in shown]}
              for t, by in counts.items()]
    topics.sort(key=lambda x: (-x["total"], x["topic"]))
    return {"years": shown, "topics": topics}
