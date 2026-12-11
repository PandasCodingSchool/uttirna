import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { StudentLayout } from '../components/student/StudentLayout';
import { Spinner } from '../components/common/Spinner';
import { useBreakpoint } from '../hooks/useBreakpoint';

type Affair = { id: number | string; title: string; topic?: string; subtopic?: string; date?: string; published_at?: string; created_at?: string; content?: string };

const dateOf = (a: Affair) => new Date(a.published_at || a.created_at || a.date || '');
const fmt = (d: Date) => (Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }));
const readMin = (text?: string) => Math.max(1, Math.round((text || '').split(/\s+/).length / 200));

export function UpdatesTabs({ active }: { active: 'affairs' | 'announcements' }) {
  const navigate = useNavigate();
  return (
    <div className="u-tabs" role="tablist" aria-label="Updates">
      <button type="button" role="tab" aria-selected={active === 'affairs'} onClick={() => navigate('/learn/current-affairs')}>Current affairs</button>
      <button type="button" role="tab" aria-selected={active === 'announcements'} onClick={() => navigate('/notifications')}>Announcements</button>
    </div>
  );
}

export function CurrentAffairsPage() {
  const [affairs, setAffairs] = useState<Affair[]>([]);
  const [loading, setLoading] = useState(true);
  const [range, setRange] = useState<'all' | 'today' | 'week'>('all');
  const [topic, setTopic] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [article, setArticle] = useState<Affair | null>(null);
  const navigate = useNavigate();
  const { isMobile } = useBreakpoint();

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    fetch('/api/v1/current-affairs/', { headers: token ? { Authorization: `Bearer ${token}` } : {} })
      .then((r) => (r.ok ? r.json() : []))
      .then((d) => setAffairs(Array.isArray(d) ? d : []))
      .catch(() => setAffairs([]))
      .finally(() => setLoading(false));
  }, []);

  const topics = useMemo(() => [...new Set(affairs.map((a) => a.topic).filter(Boolean) as string[])].slice(0, 6), [affairs]);

  const shown = useMemo(() => {
    const now = Date.now();
    return affairs
      .filter((a) => !topic || a.topic === topic)
      .filter((a) => {
        const age = now - dateOf(a).getTime();
        return range === 'all' || (range === 'today' ? age < 86400000 * 1.5 : age < 86400000 * 7.5);
      })
      .sort((a, b) => dateOf(b).getTime() - dateOf(a).getTime());
  }, [affairs, topic, range]);

  useEffect(() => {
    if (!isMobile && !selectedId && shown.length > 0) setSelectedId(String(shown[0].id));
  }, [isMobile, shown, selectedId]);

  useEffect(() => {
    if (!selectedId) { setArticle(null); return; }
    let cancelled = false;
    const token = localStorage.getItem('access_token');
    fetch(`/api/v1/current-affairs/${selectedId}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => !cancelled && setArticle(d))
      .catch(() => !cancelled && setArticle(null));
    return () => { cancelled = true; };
  }, [selectedId]);

  const practise = (a: Affair) => {
    const params = new URLSearchParams();
    if (a.topic) params.append('subject', a.topic);
    if (a.subtopic) params.append('topic', a.subtopic);
    navigate(`/practice-exam?${params.toString()}`);
  };

  const open = (a: Affair) => (isMobile ? navigate(`/learn/current-affairs/${a.id}`) : setSelectedId(String(a.id)));

  return (
    <StudentLayout pageTitle="Updates">
      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', paddingBottom: 48 }}>
        <div style={{ marginBottom: 16 }}>
          <div className="u-muted" style={{ fontSize: 13, marginBottom: 4 }}>Updates</div>
          <h1 className="u-page-title" style={{ margin: 0 }}>Current affairs</h1>
          <p className="u-page-sub" style={{ margin: '4px 0 0' }}>Daily news that matters for your exam</p>
        </div>
        <UpdatesTabs active="affairs" />
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
          <button type="button" className="u-chip" aria-pressed={range === 'today'} onClick={() => setRange(range === 'today' ? 'all' : 'today')}>Today</button>
          <button type="button" className="u-chip" aria-pressed={range === 'week'} onClick={() => setRange(range === 'week' ? 'all' : 'week')}>This week</button>
          {topics.map((t) => (
            <button key={t} type="button" className="u-chip" aria-pressed={topic === t} onClick={() => setTopic(topic === t ? '' : t)}>{t}</button>
          ))}
        </div>

        {loading ? (
          <Spinner size={36} label="Loading articles…" />
        ) : shown.length === 0 ? (
          <div className="u-empty">No current affairs match. Try another filter.</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'minmax(0,5fr) minmax(0,7fr)', gap: 20, alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {shown.map((a) => {
                const sel = !isMobile && selectedId === String(a.id);
                return (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => open(a)}
                    style={{ textAlign: 'left', cursor: 'pointer', padding: 14, borderRadius: 14, background: sel ? 'var(--primary-red-bg)' : 'var(--bg-card)', border: `1px solid ${sel ? 'var(--primary-red)' : 'var(--border-color)'}`, color: 'inherit' }}
                  >
                    {a.topic && <span className="u-badge teal">{a.topic}</span>}
                    <div style={{ fontWeight: 800, fontSize: 15, margin: '8px 0 4px', lineHeight: 1.35, color: 'var(--text-main)' }}>{a.title}</div>
                    <div className="u-muted" style={{ fontSize: 12.5 }}>{fmt(dateOf(a))}{a.subtopic ? ` · ${a.subtopic}` : ''}</div>
                  </button>
                );
              })}
            </div>
            {!isMobile && (
              <div className="u-card" style={{ position: 'sticky', top: 16 }}>
                {article ? (
                  <>
                    <h2 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 8px', lineHeight: 1.3 }}>{article.title}</h2>
                    <div className="u-muted" style={{ fontSize: 13, marginBottom: 16 }}>
                      {fmt(dateOf(article))} · {readMin(article.content)} min read
                    </div>
                    <div className="markdown-content" style={{ fontSize: 15, lineHeight: 1.75, maxHeight: 520, overflowY: 'auto' }}>
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.content || ''}</ReactMarkdown>
                    </div>
                    <div style={{ marginTop: 18, padding: 16, borderRadius: 14, background: '#E1F1EF', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                      <span style={{ fontWeight: 700, color: '#155C56' }}>Test yourself on {article.subtopic || article.topic || 'this topic'}</span>
                      <button type="button" className="u-btn u-btn-primary" onClick={() => practise(article)}>Practise questions</button>
                    </div>
                  </>
                ) : (
                  <Spinner size={28} label="Loading article…" />
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </StudentLayout>
  );
}
