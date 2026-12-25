"""073_list_performance

Revision ID: 073_list_performance
Revises: 072_user_feedback
Create Date: 2026-12-26 00:00:00.000000

Faster lists, search and deletes:
  - exam_attempts.list_meta_json: the few report fields attempt lists show, so they never read the full report
  - indexes on foreign keys of fast-growing tables (without one, deleting a question or option scans the table)
  - the question search index, which databases created from the models (and stamped at head) never received
"""
from typing import Sequence, Union
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects.postgresql import JSONB

revision: str = '073_list_performance'
down_revision: Union[str, None] = '072_user_feedback'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

INDEXES = [
    ("exam_question_responses", "selected_option_id"),
    ("exam_question_responses", "initial_option_id"),
    ("user_question_responses", "initial_selected_option_id"),
    ("question_switch_logs", "from_option_id"),
    ("question_switch_logs", "to_option_id"),
    ("practice_answers", "question_id"),
    ("practice_answers", "selected_option_id"),
    ("challenge_responses", "selected_option_id"),
    ("leaderboard_snapshots", "user_id"),
    ("study_tasks", "planner_subtopic_id"),
    ("user_syllabus_coverage", "planner_subtopic_id"),
]


def upgrade() -> None:
    bind = op.get_bind()
    is_postgres = bind.dialect.name == "postgresql"

    if "list_meta_json" not in {c["name"] for c in sa.inspect(bind).get_columns("exam_attempts")}:
        op.add_column(
            "exam_attempts",
            sa.Column("list_meta_json", sa.JSON().with_variant(JSONB, "postgresql"), nullable=True),
        )

    if is_postgres:
        # Same fields as build_list_meta() in app/db/models/analytics.py
        op.execute(
            """
            UPDATE exam_attempts SET list_meta_json = jsonb_strip_nulls(jsonb_build_object(
                'is_guest_synced', report_metadata_json->'is_guest_synced',
                'guest_session_id', report_metadata_json->'guest_session_id',
                'topic_name', report_metadata_json->'topic_name',
                'subtopic_name', report_metadata_json->'subtopic_name',
                'traceable_exam_name', report_metadata_json->'traceable_exam_name',
                'target_exam', report_metadata_json->'target_exam',
                'target_year', report_metadata_json->'target_year',
                'accuracy', report_metadata_json->'accuracy',
                'meta_exam_name', report_metadata_json->'metadata'->'exam_attempt'->'exam_name'
            ))
            WHERE list_meta_json IS NULL AND jsonb_typeof(report_metadata_json) = 'object'
            """
        )

    for table, column in INDEXES:
        op.create_index(f"ix_{table}_{column}", table, [column], if_not_exists=True)

    if is_postgres:
        op.execute(
            "CREATE INDEX IF NOT EXISTS ix_question_translations_text_fts "
            "ON question_translations USING gin (to_tsvector('simple', question_text))"
        )


def downgrade() -> None:
    # The search index belongs to 069, so it stays.
    for table, column in reversed(INDEXES):
        op.drop_index(f"ix_{table}_{column}", table_name=table, if_exists=True)
    op.drop_column("exam_attempts", "list_meta_json")
