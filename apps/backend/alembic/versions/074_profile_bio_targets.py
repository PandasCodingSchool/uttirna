"""Student profile: personal goal/motto and backup exam targets.

Revision ID: 074_profile_bio_targets
Revises: 073_list_performance
"""
from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op
from sqlalchemy.dialects import postgresql

revision: str = '074_profile_bio_targets'
down_revision: Union[str, None] = '073_list_performance'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column('student_profiles', sa.Column('bio', sa.String(length=120), nullable=True))
    op.add_column('student_profiles', sa.Column('extra_targets', postgresql.JSONB(), nullable=True))


def downgrade() -> None:
    op.drop_column('student_profiles', 'extra_targets')
    op.drop_column('student_profiles', 'bio')
