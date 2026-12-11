import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { guardedFetch } from '../../utils/apiGuard';
import { countBy, practiceUrl, useQuestionBank } from './data';

export function SubjectsTab() {
  const { questions, failed } = useQuestionBank('');
  const [attempted, setAttempted] = useState<Record<string, number>>({});

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    guardedFetch('/api/v1/analytics/subject-performance', { headers: token ? { Authorization: `Bearer ${token}` } : {} })
      .then((r) => (r.ok ? r.json() : []))
      .then((list: any[]) => setAttempted(Object.fromEntries(list.map((s) => [s.subject, s.total_attempted || 0]))))
      .catch(() => undefined);
  }, []);

  if (failed) return <div className="u-error" role="alert">Couldn’t load subjects. Reload the page to try again.</div>;
  if (!questions) return <div className="u-skel" style={{ height: 220 }} />;
  if (!questions.length) return <div className="u-card u-empty">No questions have been published yet.</div>;

  return (
    <div className="pr-cards">
      {countBy(questions, (q) => q.subject).map(([subject, total]) => {
        const percent = Math.min(100, Math.round(((attempted[subject] || 0) / total) * 100));
        const topics = countBy(questions.filter((q) => q.subject === subject), (q) => q.topic).slice(0, 3);
        return (
          <section key={subject} className="u-card pr-subject">
            <div className="pr-head">
              <h2>{subject}</h2>
              <span className="u-muted">{total} PYQs</span>
            </div>
            <div className="u-bar"><span style={{ width: `${percent}%` }} /></div>
            <div className="u-muted" style={{ fontSize: 12 }}>{percent}% practised</div>
            <ul>
              {topics.map(([topic, n]) => (
                <li key={topic}>
                  <Link to={practiceUrl({ subject, topic })}>{topic}</Link>
                  <span className="u-muted">{n} PYQs</span>
                </li>
              ))}
            </ul>
            <Link className="u-btn u-btn-block" to={practiceUrl({ subject })}>Practise</Link>
          </section>
        );
      })}
    </div>
  );
}
