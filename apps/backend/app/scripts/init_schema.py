"""Prepare the database before the API starts (run as the Railway pre-deploy command).

The Alembic history in this repo is not replayable on an empty database, so:
  - fresh database (no alembic_version table): create every table from the current models, then stamp head
  - existing database: apply pending migrations with `alembic upgrade head`

Run with: python -m app.scripts.init_schema
"""
import asyncio
import sys
from pathlib import Path

from alembic import command
from alembic.config import Config
from sqlalchemy import text
from sqlmodel import SQLModel

import app.db.models  # noqa: F401  (registers every table on SQLModel.metadata)
from app.db.session import engine

ALEMBIC_INI = Path(__file__).resolve().parents[2] / "alembic.ini"


def _config() -> Config:
    cfg = Config(str(ALEMBIC_INI))
    cfg.set_main_option("script_location", str(ALEMBIC_INI.parent / "alembic"))
    return cfg


async def main() -> int:
    async with engine.begin() as conn:
        has_version = (await conn.execute(text("SELECT to_regclass('public.alembic_version')"))).scalar() is not None
        if not has_version:
            print("Fresh database: creating tables from the current models", flush=True)
            await conn.run_sync(SQLModel.metadata.create_all)
    await engine.dispose()

    cfg = _config()
    if not has_version:
        await asyncio.to_thread(command.stamp, cfg, "head")
        print("Stamped alembic head", flush=True)
    else:
        print("Existing database: running alembic upgrade head", flush=True)
        await asyncio.to_thread(command.upgrade, cfg, "head")
    return 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
