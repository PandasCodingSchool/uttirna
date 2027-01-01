import { createContext, ReactNode, useContext, useMemo, useState } from 'react';

/** Answers collected across the four onboarding steps, sent together on the last one. */
export type Draft = { exam: string; year: string; yearUnsure: boolean; hours: string; language: string; /** Study days, 0 = Monday. */ days: number[] };
const EMPTY: Draft = { exam: "", year: "", yearUnsure: false, hours: "", language: "en", days: [0, 1, 2, 3, 4, 5] };

const Ctx = createContext<{ draft: Draft; patch: (p: Partial<Draft>) => void } | null>(null);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const value = useMemo(() => ({ draft, patch: (p: Partial<Draft>) => setDraft((d) => ({ ...d, ...p })) }), [draft]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useOnboarding() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useOnboarding must be used inside OnboardingProvider');
  return v;
}
