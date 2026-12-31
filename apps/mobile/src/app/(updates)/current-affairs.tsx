import { router } from 'expo-router';
import { useState } from 'react';
import { listAffairs } from '../../api/affairs';
import { addDays, dayLabel, todayKey } from '../../api/planner';
import { Input, Note, Page, Row } from '../../ui/form';
import { Chips } from '../../ui/choices';
import { ListRow } from '../../ui/list';
import { Icon } from '../../ui/menu';
import { useTheme } from '../../theme';
import { Press } from '../../ui/primitives';
import { useLoad } from '../../ui/planner';
import { Notice } from '../../ui/state';

export default function CurrentAffairsScreen() {
  const { data, error, reload } = useLoad(listAffairs);
  const [filter, setFilter] = useState('all');
  const [shown, setShown] = useState(30);
  const [query, setQuery] = useState<string | null>(null);
  const { colors: c } = useTheme();
  const topics = [...new Set(data?.map((a) => a.topic).filter((t): t is string => !!t))];
  const today = todayKey();
  const list = (data ?? []).filter((a) =>
    (filter === 'all' ? true : filter === 'today' ? a.date === today : filter === 'week' ? a.date > addDays(today, -7) : a.topic === filter) &&
    (!query || a.title.toLowerCase().includes(query.trim().toLowerCase())),
  );

  return (
    <Page
      title="Current affairs"
      from="more"
      right={
        <Press style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }} onPress={() => setQuery(query === null ? '' : null)} accessibilityLabel="Search articles">
          <Icon name="search" color={c.ink} size={22} />
        </Press>
      }>
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          {query !== null ? <Input label="Search articles" value={query} onChangeText={setQuery} autoFocus /> : null}
          <Chips items={[{ label: 'All', value: 'all' }, { label: 'Today', value: 'today' }, { label: 'This week', value: 'week' }, ...topics.map((t) => ({ label: t, value: t }))]} selected={[filter]} onPress={setFilter} />
          {list.slice(0, shown).map((a) => (
            <ListRow key={a.id} tag={a.topic} title={a.title} meta={dayLabel(a.date)} onPress={() => router.push({ pathname: '/ca-article', params: { id: a.id } })} />
          ))}
          {!list.length ? <Note>{data.length ? 'Nothing here yet.' : 'No articles have been published yet.'}</Note> : null}
          {list.length > shown ? <Row title="Show more" onPress={() => setShown(shown + 30)} /> : null}
        </>
      )}
    </Page>
  );
}
