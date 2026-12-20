import { useCallback } from 'react';
import { Linking } from 'react-native';
import { fetchMe } from '../../api/auth';
import { listPlans, Plan, SUPPORT_EMAIL } from '../../api/pro';
import { makeStyles } from '../../theme';
import { Button, Heading, Note, Page } from '../../ui/form';
import { useLoad } from '../../ui/planner';
import { T, V } from '../../ui/primitives';
import { Notice } from '../../ui/state';

// Only what this app and the server really do today
const COMPARE = [
  ['Questions a day', '20', 'All'],
  ['Test score and solutions', '✓', '✓'],
  ['Full test analysis (web)', '—', '✓'],
  ['Mistake notebook', '—', '✓'],
  ['Study plans over 7 days', '—', '✓'],
  ['Weak topics first', '—', '✓'],
  ['7-day revision plan', '—', '✓'],
  ['Challenges you create', '5', 'All'],
];

const price = (p: Plan) => `${p.currency === 'INR' ? '₹' : `${p.currency} `}${(p.price_cents / 100).toLocaleString('en-IN')}`;
const PERIOD: Record<string, string> = { MONTHLY: 'per month', QUARTERLY: 'per quarter', ANNUAL: 'per year', YEARLY: 'per year' };

export default function PlansScreen() {
  const s = useStyles();
  const load = useCallback(async () => {
    const [plans, me] = await Promise.all([listPlans(), fetchMe()]);
    return { plans: plans.filter((p) => p.price_cents > 0), pro: me.subscription_tier === 'PREMIUM' };
  }, []);
  const { data, error, reload } = useLoad(load);

  return (
    <Page title="Go further with Pro" from="more">
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          <Note>Same questions. More help using them.</Note>
          {data.pro ? <Note tone="ok">You’re on Pro.</Note> : null}
          {data.plans.map((p) => (
            <V key={p.id} style={s.card}>
              <T style={s.name}>{p.name}</T>
              <T style={s.price}>{price(p)}</T>
              <Note>{PERIOD[p.billing_interval.toUpperCase()] ?? p.billing_interval.toLowerCase()}</Note>
            </V>
          ))}
          <Heading>Compare</Heading>
          {[['', 'Free', 'Pro'], ...COMPARE].map(([label, free, pro], i) => (
            <V key={label} style={s.line}>
              <T style={[s.label, !i && s.head]}>{label}</T>
              <T style={[s.cell, !i && s.head]}>{free}</T>
              <T style={[s.cell, !i && s.head]}>{pro}</T>
            </V>
          ))}
          {!data.pro ? (
            <>
              <Note>Online payment isn’t available yet. Write to us and we’ll set Pro up for you.</Note>
              <Button label={`Email ${SUPPORT_EMAIL}`} onPress={() => Linking.openURL(`mailto:${SUPPORT_EMAIL}?subject=Uttirna%20Pro`).catch(() => {})} />
            </>
          ) : null}
        </>
      )}
    </Page>
  );
}

const useStyles = makeStyles((c) => ({
  card: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, padding: 16, gap: 2 },
  name: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink2 },
  price: { fontFamily: 'Manrope_800ExtraBold', fontSize: 26, color: c.ink },
  line: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: c.ln },
  label: { flex: 1, fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink },
  cell: { width: 44, textAlign: 'center', fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.ink },
  head: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.mut },
}));
