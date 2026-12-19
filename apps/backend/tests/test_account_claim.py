"""A verified Google sign-in must take over an unverified email+password account, not share it."""
import pytest

from app.core import deps
from app.db.models.user import User, UserRole


class _Session:
    def __init__(self):
        self.commits = 0

    def add(self, _):
        pass

    async def commit(self):
        self.commits += 1

    async def refresh(self, _):
        pass


@pytest.fixture
def revoked(monkeypatch):
    calls = []

    async def fake(self, user_id):
        calls.append(user_id)

    monkeypatch.setattr(deps.UserRepository, "revoke_user_refresh_tokens", fake)
    return calls


def _user(**kw):
    base = dict(id=7, email="a@example.com", full_name="A", password_hash="hash", role=UserRole.STUDENT,
                is_verified=False, must_change_password=True)
    return User(**{**base, **kw})


@pytest.mark.anyio
async def test_unverified_password_and_sessions_are_removed(revoked):
    user = _user()
    await deps.claim_unverified_account(_Session(), user, "A@Example.com")
    assert user.password_hash is None and user.is_verified and not user.must_change_password
    assert revoked == [7]


@pytest.mark.anyio
@pytest.mark.parametrize("kw,email", [
    (dict(is_verified=True), "a@example.com"),          # owner already proven
    (dict(), "someone@else.com"),                       # Google address differs from the account's
    (dict(), None),
    (dict(role=UserRole.ADMIN), "a@example.com"),       # staff accounts are never touched
])
async def test_other_accounts_keep_their_password(revoked, kw, email):
    user = _user(**kw)
    await deps.claim_unverified_account(_Session(), user, email)
    assert user.password_hash == "hash" and revoked == []
