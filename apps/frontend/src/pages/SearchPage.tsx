import { useEffect, useState, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { StudentLayout } from '../components/student/StudentLayout';
import { useBreakpoint } from '../hooks/useBreakpoint';

type Item = { id: string; title: string; type: string; url: string };
type Results = { questions: Item[]; pyqs: Item[]; mocks: Item[]; topics: Item[] };
const KINDS: { key: keyof Results; label: string }[] = [
  { key: 'questions', label: 'Questions' },
  { key: 'pyqs', label: 'Previous year papers' },
  { key: 'mocks', label: 'Practice tests' },
  { key: 'topics', label: 'Syllabus & topics' },
];

function highlight(text: string, q: string): ReactNode {
  const terms = q.split(/\s+/).filter((t) => t.length > 1).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!terms.length) return text;
  return text.split(new RegExp(`(${terms.join('|')})`, 'gi')).map((part, i) =>
    i % 2 === 1 ? <mark key={i} style={{ background: '#FDF1D8', color: 'inherit', borderRadius: 3, padding: '0 2px' }}>{part}</mark> : part,
  );
}

export function SearchPage() {
  const [params, setParams] = useSearchParams();
  const { isMobile } = useBreakpoint();
  const q = params.get('q') || '';
  const [input, setInput] = useState(q);
  const [results, setResults] = useState<Results | null>(null);
  const [loading, setLoading] = useState(false);
  const [kinds, setKinds] = useState<Set<keyof Results>>(new Set(KINDS.map((k) => k.key)));

  useEffect(() => setInput(q), [q]);

  useEffect(() => {
    if (!q.trim()) { setResults(null); return; }
    const controller = new AbortController();
    setLoading(true);
    fetch(`/api/v1/search?q=${encodeURIComponent(q)}`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setResults({ questions: d?.questions || [], pyqs: d?.pyqs || [], mocks: d?.mocks || [], topics: d?.topics || [] }))
      .catch((e) => { if (e?.name !== 'AbortError') setResults({ questions: [], pyqs: [], mocks: [], topics: [] }); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [q]);

  const toggle = (k: keyof Results) =>
    setKinds((prev) => { const n = new Set(prev); n.has(k) ? n.delete(k) : n.add(k); return n; });
  const flat = results ? KINDS.filter((k) => kinds.has(k.key)).flatMap((k) => results[k.key].map((i) => ({ ...i, kind: k.label }))) : [];

  return (
    <StudentLayout pageTitle="Search">
      <div style={{ maxWidth: 1100, margin: '0 auto', width: '100%', paddingBottom: 48 }}>
        <div style={{ marginBottom: 16 }}>
          <h1 className="u-page-title" style={{ margin: 0 }}>Search</h1>
          <p className="u-page-sub" style={{ margin: '4px 0 0' }}>Questions, papers, tests and syllabus topics</p>
        </div>
        <form
          onSubmit={(e) => { e.preventDefault(); if (input.trim()) setParams({ q: input.trim() }); }}
          style={{ position: 'relative', marginBottom: 20 }}
        >
          <Search size={18} style={{ position: 'absolute', left: 16, top: 16, color: 'var(--text-muted)' }} />
          <input
            aria-label="Search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search in English, हिंदी or मराठी"
            style={{ width: '100%', height: 50, borderRadius: 999, border: '1px solid #C5D2DA', padding: '0 20px 0 46px', fontSize: 16, background: 'var(--bg-card)', boxSizing: 'border-box' }}
          />
        </form>

        {!q.trim() ? (
          <div className="u-empty">Type a word or phrase to search.</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '220px minmax(0,1fr)', gap: 24, alignItems: 'start' }}>
            <div className="u-card" style={{ padding: 18 }}>
              <div className="u-label" style={{ marginBottom: 8 }}>Show</div>
              {KINDS.map((k) => (
                <label key={k.key} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0', fontSize: 14, cursor: 'pointer' }}>
                  <input type="checkbox" checked={kinds.has(k.key)} onChange={() => toggle(k.key)} />
                  <span style={{ flex: 1 }}>{k.label}</span>
                  <span className="u-muted" style={{ fontSize: 12.5 }}>{results ? results[k.key].length : ''}</span>
                </label>
              ))}
            </div>
            <div>
              <div className="u-muted" style={{ marginBottom: 12, fontSize: 14 }}>
                {loading ? 'Searching…' : `${flat.length} ${flat.length === 1 ? 'result' : 'results'} for “${q}”`}
              </div>
              {!loading && flat.length === 0 ? (
                <div className="u-empty">Nothing matched. Try a shorter or different word.</div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {flat.map((i) => (
                    <Link key={`${i.kind}-${i.id}`} to={i.url} data-testid="search-result" className="u-card" style={{ padding: 16, textDecoration: 'none', color: 'inherit', display: 'block' }}>
                      <div style={{ fontWeight: 600, lineHeight: 1.5, marginBottom: 6 }}>{highlight(i.title, q)}</div>
                      <div className="u-muted" style={{ fontSize: 12.5 }}>{[i.kind, i.type].filter(Boolean).join(' · ')}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </StudentLayout>
  );
}
