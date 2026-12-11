import { useEffect, useState } from 'react';
import { guardedFetch } from '../utils/apiGuard';

export interface DailyUsage {
  used: number;
  /** null when the plan has no daily cap */
  limit: number | null;
}

/** Questions answered today against the free plan's daily limit. */
export function useDailyUsage(user: any): DailyUsage | null {
  const [usage, setUsage] = useState<DailyUsage | null>(null);
  const isFree = user?.subscription_tier !== 'PREMIUM';

  useEffect(() => {
    if (!isFree) return;
    const token = localStorage.getItem('access_token');
    guardedFetch('/api/v1/users/me/daily-usage', { headers: token ? { Authorization: `Bearer ${token}` } : {} })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setUsage({ used: d.used ?? 0, limit: d.limit }))
      .catch(() => setUsage(null));
  }, [isFree]);

  return usage;
}
