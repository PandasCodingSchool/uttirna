import pytest

from app.config.settings import settings


@pytest.fixture(autouse=True)
def _super_admin_mfa_off_by_default(monkeypatch):
    """Most tests just need a Super Admin token. Tests of the MFA flow switch this back on explicitly."""
    monkeypatch.setattr(settings, "SUPERADMIN_MFA_REQUIRED", False)


@pytest.fixture(autouse=True)
def _free_plan_limits_on_by_default(monkeypatch):
    """The free plan's rules stay tested while they are switched off for users; tests of "off" say so explicitly."""
    monkeypatch.setattr(settings, "FREE_PLAN_LIMITS_ENABLED", True)
