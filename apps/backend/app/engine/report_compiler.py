import asyncio
import uuid
from typing import Dict, Any, Optional
from datetime import datetime, timezone
from sqlmodel import select, col
from sqlmodel.ext.asyncio.session import AsyncSession
from app.db.models import (
    User,
    Exam,
    ExamAttempt,
    ExamAttemptReport,
)
from app.config.logger import setup_logger

logger = setup_logger("ReportCompiler")

# How long opening a report waits for the background run that is already building it (20 s in all)
REPORT_WAIT_STEPS = 80
REPORT_WAIT_SECONDS = 0.25


async def compile_comprehensive_psychometric_report(
    session: AsyncSession,
    user_id: Optional[int] = None,
    exam_id: Optional[int] = None,
    attempt_id: Optional[int] = None,
) -> Dict[str, Any]:
    """
    Compiles or retrieves a comprehensive 4-part psychometric diagnostic report.
    Guarantees authentic, mode-aware matrix evaluation (zero dummy data).
    """
    attempt: Optional[ExamAttempt] = None

    if attempt_id:
        attempt = await session.get(ExamAttempt, attempt_id)
        if not attempt:
            raise ValueError(f"Exam attempt with ID '{attempt_id}' not found.")
        user_id = attempt.user_id
        exam_id = attempt.exam_id
    elif user_id and exam_id:
        att_res = await session.exec(
            select(ExamAttempt)
            .where(ExamAttempt.user_id == user_id, ExamAttempt.exam_id == exam_id)
            .order_by(col(ExamAttempt.created_at).desc())
        )
        attempt = att_res.first()
        if not attempt:
            raise ValueError(f"No attempt found for User '{user_id}' on Exam '{exam_id}'.")
    else:
        raise ValueError("Must provide either attempt_id or both user_id and exam_id.")

    # 1. Return cached evaluated report from attempt.report_metadata_json if it is complete
    if attempt.report_metadata_json and isinstance(attempt.report_metadata_json, dict):
        if "part_2_exam_macro_scorecard" in attempt.report_metadata_json or "part_3_aggregated_user_report" in attempt.report_metadata_json:
            return attempt.report_metadata_json

    # 2. Check ExamAttemptReport in DB
    from app.engine.post_submission_pipeline import _IN_FLIGHT_PIPELINES, _run_pipeline_core

    aid = attempt.id
    rep_stmt = select(ExamAttemptReport).where(ExamAttemptReport.attempt_id == aid)
    rep_db = (await session.exec(rep_stmt)).first()
    if rep_db and rep_db.full_report_json is not None:
        return rep_db.full_report_json

    # The report is usually opened right after submitting, while the background run is still building it.
    # Wait for that run rather than doing the same work alongside it: both would insert the same rows.
    for _ in range(REPORT_WAIT_STEPS):
        attempt = await session.get(ExamAttempt, aid, with_for_update=True, populate_existing=True)
        rep_db = (await session.exec(rep_stmt)).first()
        if rep_db and rep_db.full_report_json is not None:
            await session.commit()  # lets go of the row
            return rep_db.full_report_json
        if aid not in _IN_FLIGHT_PIPELINES:
            break
        await session.commit()
        await asyncio.sleep(REPORT_WAIT_SECONDS)

    # 3. Synchronously execute post-submission pipeline core
    from app.db.models.enums import AttemptStatus
    logger.info(f"Report for Attempt '{attempt.id}' requested. Evaluating 12 psychometric matrices synchronously...")
    started_here = aid not in _IN_FLIGHT_PIPELINES
    _IN_FLIGHT_PIPELINES.add(aid)
    try:
        await _run_pipeline_core(session, aid)
        await session.refresh(attempt)
    except Exception as pipe_err:
        logger.error(f"Error during synchronous evaluation of attempt '{aid}': {pipe_err}", exc_info=True)
        # The failed transaction has to be dropped before the failure can be recorded
        await session.rollback()
        attempt = await session.get(ExamAttempt, aid, populate_existing=True)
        attempt.report_metadata_json = {
            "status": "FAILED",
            "is_ready": False,
            "can_retry": True,
            "error_message": str(pipe_err),
            "failed_at": datetime.now(timezone.utc).isoformat(),
        }
        session.add(attempt)
        await session.commit()
        raise ValueError(f"Evaluation failed for Attempt '{aid}': {pipe_err}")
    finally:
        if started_here:
            _IN_FLIGHT_PIPELINES.discard(aid)

    # 4. Check ExamAttemptReport in DB after pipeline execution
    rep_stmt = select(ExamAttemptReport).where(ExamAttemptReport.attempt_id == attempt.id)
    rep_db = (await session.exec(rep_stmt)).first()
    if rep_db and rep_db.full_report_json is not None:
        return rep_db.full_report_json

    if attempt.report_metadata_json and isinstance(attempt.report_metadata_json, dict):
        if "part_2_exam_macro_scorecard" in attempt.report_metadata_json or "part_3_aggregated_user_report" in attempt.report_metadata_json:
            return attempt.report_metadata_json

    raise ValueError(f"Unable to compile psychometric report for Attempt '{attempt.id}': no valid questions or responses.")
