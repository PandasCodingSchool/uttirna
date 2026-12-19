import {
  MARITIME_CHOKEPOINTS,
  type MaritimeChokepoint,
} from '../../../data/maps/maritime-chokepoints';

export interface QuizQuestion {
  id: string;
  slug: string;
  kind: 'connects-to-name' | 'name-to-connects' | 'bordering' | 'order-ns' | 'order-ew';
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

function normPair(pair: [string, string]): string {
  return [...pair].map((s) => s.trim().toLowerCase()).sort().join('||');
}

function pickDistractors(
  target: MaritimeChokepoint,
  all: MaritimeChokepoint[],
  count: number,
  excludeFn: (candidate: MaritimeChokepoint) => boolean
): MaritimeChokepoint[] {
  const sameRegion = all.filter(
    (c) => c.slug !== target.slug && c.region === target.region && !excludeFn(c)
  );
  const otherRegion = all.filter(
    (c) => c.slug !== target.slug && c.region !== target.region && !excludeFn(c)
  );
  return [...sameRegion, ...otherRegion].slice(0, count);
}

function rotateDeterministic<T>(arr: T[], shift: number): T[] {
  const n = arr.length;
  if (n <= 1) return arr;
  const s = ((shift % n) + n) % n;
  return [...arr.slice(s), ...arr.slice(0, s)];
}

export function generateChokepointsQuiz(
  entries: MaritimeChokepoint[] = MARITIME_CHOKEPOINTS
): QuizQuestion[] {
  const qs: QuizQuestion[] = [];

  // 4 "Which strait/canal connects X and Y?" questions
  for (let i = 0; i < Math.min(4, entries.length); i++) {
    const target = entries[i];
    const targetKey = normPair(target.connects);
    const dist = pickDistractors(
      target,
      entries,
      3,
      (c) => normPair(c.connects) === targetKey
    );
    const raw = [target.name, ...dist.map((d) => d.name)];
    const options = rotateDeterministic(raw, i + 1);
    qs.push({
      id: `q-c2n-${target.slug}`,
      slug: target.slug,
      kind: 'connects-to-name',
      prompt: `Which strait or canal connects ${target.connects[0]} and ${target.connects[1]}?`,
      options,
      correctIndex: options.indexOf(target.name),
      explanation: `${target.name} links ${target.connects[0]} and ${target.connects[1]} (bordering ${target.borderingCountries.join(', ')}).`,
    });
  }

  // 2 "Which water bodies does <strait> connect?" questions
  for (let i = 4; i < Math.min(6, entries.length); i++) {
    const target = entries[i];
    const correctLabel = `${target.connects[0]} ↔ ${target.connects[1]}`;
    const dist = pickDistractors(
      target,
      entries,
      3,
      (c) => normPair(c.connects) === normPair(target.connects)
    );
    const raw = [correctLabel, ...dist.map((d) => `${d.connects[0]} ↔ ${d.connects[1]}`)];
    const options = rotateDeterministic(raw, i);
    qs.push({
      id: `q-n2c-${target.slug}`,
      slug: target.slug,
      kind: 'name-to-connects',
      prompt: `Which two water bodies does ${target.name} connect?`,
      options,
      correctIndex: options.indexOf(correctLabel),
      explanation: `${target.name} connects ${target.connects[0]} with ${target.connects[1]}.`,
    });
  }

  // 2 "Bordering countries" questions
  const borderTargets = entries.filter((e) => e.borderingCountries.length >= 2).slice(0, 2);
  borderTargets.forEach((target, idx) => {
    const correctLabel = target.borderingCountries.join(', ');
    const dist = pickDistractors(
      target,
      entries,
      3,
      (c) => c.borderingCountries.join(', ') === correctLabel
    );
    const raw = [correctLabel, ...dist.map((d) => d.borderingCountries.join(', '))];
    const options = rotateDeterministic(raw, idx + 2);
    qs.push({
      id: `q-brd-${target.slug}`,
      slug: target.slug,
      kind: 'bordering',
      prompt: `Which set of countries borders ${target.name}?`,
      options,
      correctIndex: options.indexOf(correctLabel),
      explanation: `${target.name} is bordered by ${correctLabel}.`,
    });
  });

  // 1 North-to-South ordering question (by descending latitude)
  const nsPool = entries.slice(0, 4);
  const nsSorted = [...nsPool].sort((a, b) => b.latLon[0] - a.latLon[0]);
  const nsCorrect = nsSorted.map((e) => e.name.replace(' (Turkish Straits)', '')).join(' → ');
  const nsOptions = [
    nsCorrect,
    [...nsSorted].reverse().map((e) => e.name.replace(' (Turkish Straits)', '')).join(' → '),
    [nsSorted[1], nsSorted[0], nsSorted[2], nsSorted[3]]
      .map((e) => e.name.replace(' (Turkish Straits)', ''))
      .join(' → '),
    [nsSorted[0], nsSorted[2], nsSorted[1], nsSorted[3]]
      .map((e) => e.name.replace(' (Turkish Straits)', ''))
      .join(' → '),
  ];
  qs.push({
    id: 'q-order-ns',
    slug: nsSorted[0].slug,
    kind: 'order-ns',
    prompt: 'Arrange these chokepoints from North to South:',
    options: rotateDeterministic(nsOptions, 1),
    correctIndex: rotateDeterministic(nsOptions, 1).indexOf(nsCorrect),
    explanation: `Descending latitude: ${nsSorted.map((e) => `${e.name} (${e.latLon[0]}°N)`).join(', ')}.`,
  });

  // 1 West-to-East ordering question (by ascending longitude)
  const ewPool = [entries[4], entries[5], entries[0], entries[1]];
  const ewSorted = [...ewPool].sort((a, b) => a.latLon[1] - b.latLon[1]);
  const ewCorrect = ewSorted.map((e) => e.name.replace(' (Turkish Straits)', '')).join(' → ');
  const ewOptions = [
    ewCorrect,
    [...ewSorted].reverse().map((e) => e.name.replace(' (Turkish Straits)', '')).join(' → '),
    [ewSorted[1], ewSorted[0], ewSorted[2], ewSorted[3]]
      .map((e) => e.name.replace(' (Turkish Straits)', ''))
      .join(' → '),
    [ewSorted[0], ewSorted[2], ewSorted[1], ewSorted[3]]
      .map((e) => e.name.replace(' (Turkish Straits)', ''))
      .join(' → '),
  ];
  qs.push({
    id: 'q-order-ew',
    slug: ewSorted[0].slug,
    kind: 'order-ew',
    prompt: 'Arrange these chokepoints from West to East:',
    options: rotateDeterministic(ewOptions, 2),
    correctIndex: rotateDeterministic(ewOptions, 2).indexOf(ewCorrect),
    explanation: `Ascending longitude: ${ewSorted.map((e) => `${e.name} (${e.latLon[1]}°)`).join(', ')}.`,
  });

  return qs.slice(0, 10);
}
