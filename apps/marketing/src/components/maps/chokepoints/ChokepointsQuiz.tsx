import React, { useMemo, useState } from 'react';
import { generateChokepointsQuiz, type QuizQuestion } from './quizGenerator';

export const ChokepointsQuiz: React.FC = () => {
  const fullQuiz = useMemo(() => generateChokepointsQuiz(), []);
  const [questions, setQuestions] = useState<QuizQuestion[]>(fullQuiz);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [wrongList, setWrongList] = useState<QuizQuestion[]>([]);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);

  const current = questions[idx];

  const handlePick = (optIdx: number) => {
    if (picked !== null) return;
    setPicked(optIdx);
    if (optIdx === current.correctIndex) {
      setScore((s) => s + 1);
    } else {
      setWrongList((prev) => [...prev, current]);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= questions.length) {
      setDone(true);
    } else {
      setIdx((i) => i + 1);
      setPicked(null);
    }
  };

  const handleRestart = (subset?: QuizQuestion[]) => {
    setQuestions(subset && subset.length > 0 ? subset : fullQuiz);
    setIdx(0);
    setPicked(null);
    setWrongList([]);
    setScore(0);
    setDone(false);
    setCopied(false);
  };

  const handleShare = async () => {
    const text = `I scored ${score}/${questions.length} on the Uttirna UPSC Maritime Chokepoints Quiz!`;
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
    }
    setCopied(true);
  };

  if (done) {
    return (
      <div
        style={{
          background: '#FFFFFF',
          border: '1px solid #DCE5EA',
          borderRadius: 14,
          padding: 28,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 12, fontWeight: 700, color: '#1F7F77', textTransform: 'uppercase' }}>
          Quiz Complete
        </div>
        <div style={{ fontSize: 36, fontWeight: 800, color: '#10222C', fontFamily: "'DM Mono', monospace" }}>
          {score} / {questions.length}
        </div>
        <p style={{ margin: 0, fontSize: 14, color: '#5B6E7B' }}>
          {score === questions.length
            ? 'Perfect score! Every strait and canal mastered.'
            : `You missed ${wrongList.length} question${wrongList.length === 1 ? '' : 's'}. Review and retry below.`}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
          {wrongList.length > 0 && (
            <button
              type="button"
              onClick={() => handleRestart(wrongList)}
              style={{
                minHeight: 44,
                padding: '10px 18px',
                borderRadius: 8,
                border: 'none',
                background: '#1F7F77',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              Retry Wrong Questions ({wrongList.length})
            </button>
          )}
          <button
            type="button"
            onClick={() => handleRestart(fullQuiz)}
            style={{
              minHeight: 44,
              padding: '10px 18px',
              borderRadius: 8,
              border: '1px solid #DCE5EA',
              background: '#FFFFFF',
              color: '#10222C',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            Play Full Quiz Again
          </button>
          <button
            type="button"
            onClick={handleShare}
            style={{
              minHeight: 44,
              padding: '10px 18px',
              borderRadius: 8,
              border: '1px solid #1F7F77',
              background: '#E6F3F2',
              color: '#1F7F77',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {copied ? 'Copied Score!' : 'Share Score'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        background: '#FFFFFF',
        border: '1px solid #DCE5EA',
        borderRadius: 14,
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, color: '#5B6E7B' }}>
        <span style={{ fontWeight: 700 }}>
          Question {idx + 1} of {questions.length}
        </span>
        <span style={{ fontFamily: "'DM Mono', monospace", fontWeight: 700, color: '#1F7F77' }}>
          Score: {score}
        </span>
      </div>

      <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: '#10222C', lineHeight: 1.4 }}>
        {current.prompt}
      </h2>

      <div style={{ display: 'grid', gap: 10 }}>
        {current.options.map((opt, optIdx) => {
          const isPicked = picked === optIdx;
          const isCorrect = optIdx === current.correctIndex;
          let bg = '#F6F9FA';
          let border = '#DCE5EA';
          let color = '#10222C';
          if (picked !== null) {
            if (isCorrect) {
              bg = '#E8F5EE';
              border = '#1E7A4C';
              color = '#1E7A4C';
            } else if (isPicked) {
              bg = '#FEF2F2';
              border = '#DC2626';
              color = '#DC2626';
            }
          }
          return (
            <button
              key={optIdx}
              type="button"
              onClick={() => handlePick(optIdx)}
              disabled={picked !== null}
              style={{
                minHeight: 44,
                textAlign: 'left',
                padding: '12px 14px',
                borderRadius: 10,
                border: `1.5px solid ${border}`,
                background: bg,
                color,
                fontSize: 13.5,
                fontWeight: 600,
                cursor: picked === null ? 'pointer' : 'default',
              }}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div
          style={{
            background: picked === current.correctIndex ? '#E8F5EE' : '#FEF7E8',
            borderRadius: 10,
            padding: '12px 14px',
            fontSize: 13,
            color: '#10222C',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div>
            <strong>{picked === current.correctIndex ? 'Correct!' : 'Not quite.'}</strong>{' '}
            {current.explanation}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
            <a
              href={`/maps/maritime-chokepoints/${current.slug}`}
              style={{ color: '#1F7F77', fontWeight: 700, textDecoration: 'none', fontSize: 12 }}
            >
              Read full notes &rarr;
            </a>
            <button
              type="button"
              onClick={handleNext}
              style={{
                minHeight: 40,
                padding: '8px 18px',
                borderRadius: 8,
                border: 'none',
                background: '#1F7F77',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              {idx + 1 >= questions.length ? 'See Final Score' : 'Next Question →'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChokepointsQuiz;
