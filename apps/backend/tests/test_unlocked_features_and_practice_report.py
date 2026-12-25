"""Pro features open to everyone while FREE_PLAN_LIMITS_ENABLED is off, and practice answers showing up in progress."""
from datetime import timedelta

import pytest

from app.config.settings import settings
from app.db.models.analytics import PracticeAnswer
from app.services import free_plan
from sqlmodel.ext.asyncio.session import AsyncSession

from tests.test_free_plan import N_QUESTIONS, _h, _state, _usage, client, test_engine  # noqa: F401


@pytest.fixture
def unlocked(monkeypatch):
    monkeypatch.setattr(settings, "FREE_PLAN_LIMITS_ENABLED", False)


async def _practise(client, who, idx, right=True):
    qid, good, bad = _state["questions"][idx]
    return await client.post("/api/v1/practice/answers", json={"question_id": qid, "selected_option_id": good if right else bad}, headers=_h(who))


async def _get(client, who, path):
    res = await client.get(f"/api/v1{path}", headers=_h(who))
    assert res.status_code == 200, f"{path}: {res.text}"
    return res.json()


@pytest.mark.anyio
async def test_a_free_student_gets_everything_while_limits_are_off(client, unlocked):
    for i in range(N_QUESTIONS):
        assert (await _practise(client, "single", i)).status_code == 200
    assert (await _usage(client, "single"))["limited"] is False
    assert (await _get(client, "single", "/auth/me"))["subscription_tier"] == "PREMIUM"
    await _get(client, "single", "/analytics/trends/speed-negative")
    await _get(client, "single", "/users/me/mistakes?limit=10")


@pytest.mark.anyio
async def test_the_stored_plan_is_untouched_and_the_limits_come_back(client, monkeypatch):
    monkeypatch.setattr(settings, "FREE_PLAN_LIMITS_ENABLED", False)
    assert (await _get(client, "batch", "/auth/me"))["subscription_tier"] == "PREMIUM"
    monkeypatch.setattr(settings, "FREE_PLAN_LIMITS_ENABLED", True)
    assert (await _get(client, "batch", "/auth/me"))["subscription_tier"] == "FREE"
    assert (await _usage(client, "batch"))["limited"] is True
    assert (await client.get("/api/v1/analytics/trends/speed-negative", headers=_h("batch"))).status_code == 403


@pytest.mark.anyio
async def test_challenge_cap_only_applies_with_limits_on(client, monkeypatch):
    from fastapi import HTTPException
    from app.core import deps
    from app.db.models.challenge import Challenge
    from app.db.models.user import User

    uid = _state["users"]["submit"][0]
    async with AsyncSession(test_engine, expire_on_commit=False) as s:
        for n in range(deps.FREE_CHALLENGE_LIMIT):
            s.add(Challenge(creator_id=uid, title=f"c{n}", share_token=f"cap-{n}"))
        await s.commit()
        user = await s.get(User, uid)
        with pytest.raises(HTTPException):
            await deps.require_challenge_quota(user, s)
        monkeypatch.setattr(settings, "FREE_PLAN_LIMITS_ENABLED", False)
        assert await deps.require_challenge_quota(user, s) is user


@pytest.mark.anyio
async def test_practice_history_groups_by_indian_day(client):
    uid = _state["users"]["report"][0]
    start, _ = free_plan.ist_day_bounds()
    async with AsyncSession(test_engine) as s:
        for minutes, idx, right in ((-5, 0, True), (-10, 1, False), (-60 * 24 * 40, 2, True)):
            qid, good, bad = _state["questions"][idx]
            s.add(PracticeAnswer(user_id=uid, question_id=qid, selected_option_id=good if right else bad,
                                 is_correct=right, answered_at=start + timedelta(minutes=minutes)))
        await s.commit()
    assert (await _practise(client, "report", 3)).status_code == 200

    history = await _get(client, "report", "/practice/history?days=30")
    today = start.astimezone(free_plan.IST).date()
    # the 40-day-old answer counts in the totals but not in the days
    assert (history["answered"], history["correct"]) == (4, 3)
    assert history["days"] == [
        {"date": today.isoformat(), "answered": 1, "correct": 1},
        {"date": (today - timedelta(days=1)).isoformat(), "answered": 2, "correct": 1},
    ]
    empty = await _get(client, "admin", "/practice/history")
    assert empty == {"answered": 0, "correct": 0, "days": []}


@pytest.mark.anyio
async def test_practice_shows_in_accuracy_and_readiness_straight_away(client):
    who = "mixed"

    async def totals():
        rows = await _get(client, who, "/analytics/subject-performance")
        return sum(r["total_attempted"] for r in rows), sum(r["total_correct"] for r in rows)

    async def home():
        stats = await _get(client, who, "/attempts/student-dashboard-stats")
        me = await _get(client, who, "/auth/me")
        return stats["totalQuestionsAttempted"], stats["overallAccuracy"], me["total_questions_attempted"]

    async def readiness():
        return await _get(client, who, "/analytics/monthly-benchmark")

    # read first, so the answers below have to replace cached figures
    assert await totals() == (0, 0)
    assert await home() == (0, 0.0, 0)
    assert (await readiness())["overall_accuracy"] is None
    assert (await _practise(client, who, 0)).status_code == 200
    assert (await _practise(client, who, 1, right=False)).status_code == 200
    assert await totals() == (2, 1)
    assert await home() == (2, 50.0, 2)
    me = await _get(client, who, "/auth/me")
    assert me["current_streak"] == 1 and me["today_questions_attempted"] == 2
    report = await readiness()
    assert report["overall_accuracy"] == 50.0
    assert sum(s["total_attempted"] for s in report["subject_benchmark"]) == 2
    # two answers are too few to project a rank or readiness from
    assert report["predicted_rank"] is None and report["readiness_index"] is None
    res = await client.get("/api/v1/analytics/monthly-benchmark", headers=_h(who))
    assert "max-age" not in res.headers.get("cache-control", "")


@pytest.mark.anyio
async def test_a_quick_answer_keeps_its_real_time(client, unlocked):
    from sqlmodel import select
    from app.db.models.analytics import ExamQuestionResponse
    from tests.test_free_plan import _start

    attempt = await _start(client, "submit")
    (q0, right, _), (q1, _, _) = _state["questions"][0], _state["questions"][1]
    res = await client.post(f"/api/v1/attempts/{attempt}/submit", headers=_h("submit"), json={"responses": [
        {"question_id": q0, "selected_option_id": right, "time_spent_seconds": 7}]})
    assert res.status_code == 200, res.text
    async with AsyncSession(test_engine) as s:
        times = {r.question_id: r.time_taken_seconds for r in (await s.exec(
            select(ExamQuestionResponse).where(ExamQuestionResponse.attempt_id == attempt))).all()}
    assert times[q0] == 7.0
    assert times.get(q1, 0.0) == 0.0


@pytest.mark.anyio
async def test_opening_a_report_waits_for_the_run_already_building_it(client, monkeypatch):
    """Both used to compute it at once; on a student's first test the second one crashed on duplicate rows."""
    import asyncio
    from app.db.models.analytics import ExamAttempt, ExamAttemptReport
    from app.db.models.enums import AttemptStatus
    from app.engine import post_submission_pipeline as pipeline, report_compiler

    async def must_not_run(*_args, **_kwargs):
        raise AssertionError("computed the report a second time")

    monkeypatch.setattr(pipeline, "_run_pipeline_core", must_not_run)
    monkeypatch.setattr(report_compiler, "REPORT_WAIT_SECONDS", 0.05)
    uid = _state["users"]["pro"][0]
    async with AsyncSession(test_engine, expire_on_commit=False) as s:
        attempt = ExamAttempt(user_id=uid, exam_id=_state["exam"], max_duration_seconds=60, status=AttemptStatus.SUBMITTED)
        s.add(attempt)
        await s.commit()
        pipeline._IN_FLIGHT_PIPELINES.add(attempt.id)
        try:
            opened = asyncio.create_task(report_compiler.compile_comprehensive_psychometric_report(s, attempt_id=attempt.id))
            await asyncio.sleep(0.2)
            assert not opened.done()
            async with AsyncSession(test_engine) as other:
                other.add(ExamAttemptReport(attempt_id=attempt.id, user_id=uid, exam_id=_state["exam"], full_report_json={"ok": 1}))
                await other.commit()
            assert await asyncio.wait_for(opened, 5) == {"ok": 1}
        finally:
            pipeline._IN_FLIGHT_PIPELINES.discard(attempt.id)


@pytest.mark.anyio
@pytest.mark.parametrize("who,uses_ai", [("batch", False), ("pro", True)])
async def test_only_pro_students_get_ai_written_advice_while_unlocked(client, unlocked, monkeypatch, who, uses_ai):
    from app.engine.cumulative_analytics_aggregator import CumulativeAnalyticsAggregator
    from app.engine.post_submission_pipeline import run_post_submission_pipeline
    from app.engine.report_ai_synthesizer import ReportAISynthesizer
    from tests.test_free_plan import _answer, _start

    calls = []

    async def fake_insight(**kwargs):
        calls.append(kwargs)
        return ReportAISynthesizer.rule_based_insight(**kwargs)

    monkeypatch.setattr(ReportAISynthesizer, "generate_diagnostic_insight", staticmethod(fake_insight))
    attempt = await _start(client, who)
    for i in range(3):
        assert (await _answer(client, who, attempt, i, wrong=(i == 2))).status_code == 200
    assert (await client.post(f"/api/v1/attempts/{attempt}/submit", json={}, headers=_h(who))).status_code == 200
    async with AsyncSession(test_engine, expire_on_commit=False) as s:
        await run_post_submission_pipeline(attempt, session=s)
    async with AsyncSession(test_engine, expire_on_commit=False) as s:
        await CumulativeAnalyticsAggregator.compute_user_cumulative_report(s, _state["users"][who][0], force_recompute=True)
    assert bool(calls) is uses_ai

    # the full report is open to both, advice included
    report = await _get(client, who, f"/analytics/reports/attempts/{attempt}/exam")
    assert report["llm_insight"] and report["matrices_summary"]
