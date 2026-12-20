import { fetchMe } from '../../api/auth';
import { SUPPORT_EMAIL } from '../../api/pro';
import { Button, Note, Page, Row } from '../../ui/form';
import { go } from '../../ui/nav';
import { useLoad } from '../../ui/planner';
import { Notice } from '../../ui/state';

const date = (iso: string) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export default function SubscriptionScreen() {
  const { data, error, reload } = useLoad(fetchMe);
  const pro = data?.subscription_tier === 'PREMIUM';

  return (
    <Page title="Plan and billing" from="settings">
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          <Row
            title={pro ? 'Pro' : 'Free plan'}
            detail={
              pro
                ? data.subscription_ends_at
                  ? `Until ${date(data.subscription_ends_at)} · ${data.subscription_days_remaining ?? 0} days left`
                  : 'Active'
                : '20 questions a day'
            }
          />
          <Note>{`For receipts or changes to your plan, write to ${SUPPORT_EMAIL}.`}</Note>
          <Button label={pro ? 'Compare plans' : 'See Pro plans'} onPress={go('plans')} />
        </>
      )}
    </Page>
  );
}
