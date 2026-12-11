import { useNavigate } from 'react-router-dom';

export type RevisionTab = 'mistakes' | 'bookmarks' | 'session';

const TABS: { id: RevisionTab; label: string; path: string }[] = [
  { id: 'mistakes', label: 'Mistake notebook', path: '/mistakes' },
  { id: 'bookmarks', label: 'Bookmarks', path: '/bookmarks' },
  { id: 'session', label: 'Revision session', path: '/practice-exam?source=revision' },
];

export function RevisionTabs({ active }: { active: RevisionTab }) {
  const navigate = useNavigate();
  return (
    <div className="u-tabs" role="tablist" aria-label="Revision">
      {TABS.map((t) => (
        <button key={t.id} type="button" role="tab" aria-selected={active === t.id} onClick={() => navigate(t.path)}>
          {t.label}
        </button>
      ))}
    </div>
  );
}
