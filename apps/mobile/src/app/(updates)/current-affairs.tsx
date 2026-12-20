import { router } from 'expo-router';
import { useState } from 'react';
import { listAffairs } from '../../api/affairs';
import { addDays, dayLabel, todayKey } from '../../api/planner';
import { Chips, Note, Page, Row } from '../../ui/form';
import { useLoad } from '../../ui/planner';
import { Notice } from '../../ui/state';

export default function CurrentAffairsScreen() {
  const { data, error, reload } = useLoad(listAffairs);
  const [filter, setFilter] = useState('all');
  const [shown, setShown] = useState(30);
  const topics = [...new Set(data?.map((a) => a.topic).filter((t): t is string => !!t))];
  const today = todayKey();
  const list = (data ?? []).filter((a) =>
    filter === 'all' ? true : filter === 'today' ? a.date === today : filter === 'week' ? a.date > addDays(today, -7) : a.topic === filter,
  );

  return (
    <Page title="Current affairs" from="more">
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          <Chips options={[['all', 'All'], ['today', 'Today'], ['week', 'This week'], ...topics.map((t) => [t, t] as const)]} value={filter} onChange={setFilter} />
          {list.slice(0, shown).map((a) => (
            <Row key={a.id} title={a.title} detail={[a.topic, dayLabel(a.date)].filter(Boolean).join(' · ')} onPress={() => router.push({ pathname: '/ca-article', params: { id: a.id } })} />
          ))}
          {!list.length ? <Note>{data.length ? 'Nothing here yet.' : 'No articles have been published yet.'}</Note> : null}
          {list.length > shown ? <Row title="Show more" onPress={() => setShown(shown + 30)} /> : null}
        </>
      )}
    </Page>
  );
}
