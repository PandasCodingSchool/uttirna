import { useSearchParams } from 'react-router-dom';
import { StudentLayout } from '../components/student/StudentLayout';
import { PapersTab } from '../components/practice/PapersTab';
import { SubjectsTab } from '../components/practice/SubjectsTab';
import { CustomTab } from '../components/practice/CustomTab';
import { FrequencyTab } from '../components/practice/FrequencyTab';
import './practice.css';

const TABS = [
  { id: 'papers', label: 'Year-wise papers', view: PapersTab },
  { id: 'subjects', label: 'By subject', view: SubjectsTab },
  { id: 'custom', label: 'Custom test', view: CustomTab },
  { id: 'frequency', label: 'Frequency analysis', view: FrequencyTab },
];

export function PracticeHubPage() {
  const [params, setParams] = useSearchParams();
  const current = TABS.find((t) => t.id === params.get('tab')) ?? TABS[0];
  const View = current.view;

  return (
    <StudentLayout pageTitle="Practice">
      <div className="u-tabs" role="tablist">
        {TABS.map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={t.id === current.id} onClick={() => setParams({ tab: t.id }, { replace: true })}>
            {t.label}
          </button>
        ))}
      </div>
      <View />
    </StudentLayout>
  );
}
