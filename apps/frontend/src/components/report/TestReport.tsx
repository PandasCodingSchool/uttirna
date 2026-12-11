import { useMemo, useState } from 'react';
import type { PsychometricReport } from '../../types/exam';
import { PsychometricReportView } from '../student/PsychometricReportView';
import { cleanExamTitle } from '../../utils/formatEnum';
import { Breadcrumb } from './bits';
import { SummaryTab } from './SummaryTab';
import { QuestionsTab, type QuestionFilter } from './QuestionsTab';
import { TopicsTab } from './TopicsTab';
import { StudyPlanTab } from './StudyPlanTab';
import { readQuestions, readTasks, duration } from './reportData';

type Tab = 'summary' | 'questions' | 'topics' | 'plan' | 'full';

/** One submitted test. Free-plan reports carry only the score and the answer review. */
export function TestReport({ report, attemptId, onBack }: { report: PsychometricReport; attemptId: string; onBack: () => void }) {
  const [tab, setTab] = useState<Tab>('summary');
  const [filter, setFilter] = useState<QuestionFilter>('all');
  const questions = useMemo(() => readQuestions(report), [report]);
  const tasks = useMemo(() => readTasks(report), [report]);
  const locked = Boolean(report.analysis_locked);

  const attempt: any = report.metadata?.exam_attempt || {};
  const examName = cleanExamTitle(attempt.exam_name || 'Test report');
  const taken = attempt.attempt_date || report.metadata?.generated_at;
  const sub = [
    attempt.mode === 'PRACTICE' ? 'Practice' : 'Test',
    taken && new Date(taken).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
    attempt.time_spent_seconds ? duration(attempt.time_spent_seconds) : null,
  ]
    .filter(Boolean)
    .join(' · ');

  const showQuestions = (f: QuestionFilter) => {
    setFilter(f);
    setTab('questions');
  };

  const tabs: [Tab, string][] = locked
    ? [['summary', 'Summary'], ['questions', 'Questions']]
    : [['summary', 'Summary'], ['questions', 'Questions'], ['topics', 'Topics'], ['plan', 'Study plan'], ['full', 'Full analysis']];

  return (
    <div className="rp">
      <header>
        <Breadcrumb items={[{ label: 'Progress', onClick: onBack }, { label: 'Tests' }]} />
        <h2 className="u-page-title">{examName}</h2>
        <p className="u-page-sub">{sub}</p>
      </header>

      <div className="u-tabs" role="tablist" aria-label="Report sections">
        {tabs.map(([key, label]) => (
          <button key={key} type="button" role="tab" aria-selected={tab === key} onClick={() => (key === 'questions' ? showQuestions('all') : setTab(key))}>
            {label}
          </button>
        ))}
      </div>

      {tab === 'summary' && (
        <SummaryTab
          report={report}
          questions={questions}
          examName={examName}
          locked={locked}
          onReviewMistakes={() => showQuestions('wrong')}
          onSeeAll={() => showQuestions('all')}
          onTopics={() => setTab('topics')}
          onPlan={() => setTab('plan')}
        />
      )}
      {tab === 'questions' && <QuestionsTab questions={questions} initialFilter={filter} />}
      {tab === 'topics' && <TopicsTab questions={questions} />}
      {tab === 'plan' && <StudyPlanTab attemptId={attemptId} tasks={tasks} />}
      {tab === 'full' && <PsychometricReportView report={report} />}
    </div>
  );
}
