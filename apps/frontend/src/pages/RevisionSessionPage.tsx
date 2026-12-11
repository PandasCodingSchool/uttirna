import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { StudentLayout } from '../components/student/StudentLayout';
import { RevisionTabs } from '../components/student/RevisionTabs';
import { guardedFetch } from '../utils/apiGuard';
import { useBreakpoint } from '../hooks/useBreakpoint';

type Summary = { due_today: number; topics: { subtopic: string; questions: number }[]; next_due_at: string | null };

export function RevisionSessionPage() {
  const navigate = useNavigate();
  const { isMobile } = useBreakpoint();
  const [data, setData] = useState<Summary | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    guardedFetch('/api/v1/users/me/revision', { headers: token ? { Authorization: `Bearer ${token}` } : {} })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setData)
      .catch(() => setFailed(true));
  }, []);

  const due = data?.due_today ?? 0;
  const next = data?.next_due_at ? new Date(data.next_due_at).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' }) : null;

  return (
    <StudentLayout pageTitle="Revision">
      <div style={{ maxWidth: 1100, margin: '0 auto', width: '100%', paddingBottom: 48 }}>
        <div style={{ marginBottom: 16 }}>
          <div className="u-muted" style={{ fontSize: 13, marginBottom: 4 }}>Revision</div>
          <h1 className="u-page-title" style={{ margin: 0 }}>Revision session</h1>
          <p className="u-page-sub" style={{ margin: '4px 0 0' }}>
            {data ? `${due} ${due === 1 ? 'question' : 'questions'} due today` : 'Questions come back just before you would forget them'}
          </p>
        </div>
        <RevisionTabs active="session" />
        {failed ? (
          <div className="u-error">Could not load your revision queue. Please try again.</div>
        ) : !data ? (
          <div className="u-muted">Loading…</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'minmax(0,7fr) minmax(0,5fr)', gap: 20, alignItems: 'start' }}>
            <div className="u-card">
              {due > 0 ? (
                <>
                  <div style={{ fontSize: 40, fontWeight: 800, lineHeight: 1 }}>{due}</div>
                  <p style={{ margin: '6px 0 4px', fontSize: 16, fontWeight: 700 }}>{due === 1 ? 'question is' : 'questions are'} due for revision</p>
                  <p className="u-muted" style={{ margin: '0 0 18px', fontSize: 14 }}>About {Math.max(1, Math.round(due * 0.7))} min. Answer each one, and the ones you get right come back later.</p>
                  <button type="button" className="u-btn u-btn-primary" onClick={() => navigate('/practice-exam?source=revision')} style={{ width: isMobile ? '100%' : undefined }}>
                    Start session
                  </button>
                </>
              ) : (
                <>
                  <p style={{ margin: '0 0 6px', fontSize: 18, fontWeight: 800 }}>You are all caught up</p>
                  <p className="u-muted" style={{ margin: 0, fontSize: 14 }}>
                    {next ? `Your next question is due on ${next}.` : 'Answer questions in practice or tests and the ones you miss will be scheduled here.'}
                  </p>
                </>
              )}
            </div>
            <div className="u-card">
              <div className="u-label" style={{ marginBottom: 10 }}>Due by topic</div>
              {data.topics.length === 0 ? (
                <p className="u-muted" style={{ margin: 0, fontSize: 14 }}>Nothing due.</p>
              ) : (
                data.topics.map((t) => (
                  <div key={t.subtopic} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, padding: '9px 0', borderTop: '1px solid var(--border-color)', fontSize: 14 }}>
                    <span>{t.subtopic}</span>
                    <strong>{t.questions}</strong>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </StudentLayout>
  );
}
