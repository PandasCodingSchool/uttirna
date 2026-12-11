import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, LogIn, Lock } from 'lucide-react';
import { PublicLayout } from '../components/common/PublicLayout';
import { getPublicChallengePreview, ChallengePublicPreview, formatChallengeExpiry } from '../services/challengeService';

export function PublicChallengePage() {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();
  const [preview, setPreview] = useState<ChallengePublicPreview | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!token) return;
    getPublicChallengePreview(token)
      .then(setPreview)
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [token]);

  const isLoggedIn = !!localStorage.getItem('access_token');

  const handleStart = () => {
    if (!token) return;
    if (isLoggedIn) {
      navigate(`/challenges/attempt/${token}`);
    } else {
      navigate(`/signin?redirect=${encodeURIComponent(`/challenge/${token}`)}`);
    }
  };

  return (
    <PublicLayout>
      <section
        className="landing-section-padding"
        style={{ background: 'var(--bg-body)', paddingTop: 'clamp(96px, 11vw, 128px)', textAlign: 'center' }}
      >
        <div className="landing-container" style={{ maxWidth: 960, margin: '0 auto' }}>
          {loading ? (
            <p style={{ color: 'var(--text-muted)' }}>Loading challenge…</p>
          ) : notFound || !preview ? (
            <>
              <h1 className="section-heading" style={{ fontWeight: 800, color: 'var(--text-main)' }}>
                Challenge Not Found
              </h1>
              <p style={{ color: 'var(--text-muted)' }}>This challenge link is invalid or no longer available.</p>
            </>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 28, alignItems: 'flex-start', textAlign: 'left' }}>
              <div style={{ flex: '1 1 320px', minWidth: 0 }}>
                <span className="u-badge teal">{preview.creator_name ? `${preview.creator_name} challenged you` : 'You are challenged'}</span>
                <h1 style={{ fontSize: 'clamp(30px, 5vw, 44px)', fontWeight: 800, color: 'var(--text-main)', margin: '14px 0 10px', lineHeight: 1.1, overflowWrap: 'anywhere' }}>{preview.title}</h1>
                {preview.description && <p className="u-muted" style={{ fontSize: 16, margin: '0 0 12px' }}>{preview.description}</p>}
                {preview.visibility === 'INVITE_ONLY' && !preview.is_expired && (
                  <div
                    data-testid="invite-only-note"
                    style={{ display: 'flex', alignItems: 'flex-start', gap: 8, margin: '0 0 20px', padding: '12px 14px', borderRadius: 12, backgroundColor: '#EEF3F5', color: '#3E5260', fontSize: 13.5, lineHeight: 1.5 }}
                  >
                    <Lock size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>
                      This challenge is <strong>invite only</strong>: only people {preview.creator_name || 'the creator'} invited can take it.
                      If that's you, sign in with the email they invited.
                    </span>
                  </div>
                )}
                {preview.is_expired ? (
                  <div className="u-error">This challenge has closed and is no longer accepting new attempts.</div>
                ) : (
                  <button onClick={handleStart} className="u-btn u-btn-primary" style={{ minHeight: 48, padding: '0 28px', fontSize: 15 }}>
                    {isLoggedIn ? (<>Take the challenge <ArrowRight size={16} /></>) : (<>Sign in to take the challenge <LogIn size={16} /></>)}
                  </button>
                )}
              </div>
              <div className="u-card" style={{ flex: '0 1 300px', width: '100%' }}>
                <div className="u-label" style={{ marginBottom: 10 }}>Challenge details</div>
                {[
                  ['Questions', String(preview.question_count)],
                  ['Time limit', `${preview.time_limit_minutes} min`],
                  ...(preview.expires_at ? [[preview.is_expired ? 'Closed' : 'Closes', formatChallengeExpiry(preview.expires_at)]] : []),
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, padding: '9px 0', borderTop: '1px solid var(--border-color)', fontSize: 14 }}>
                    <span className="u-muted">{k}</span>
                    <strong style={{ textAlign: 'right' }}>{v}</strong>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}
