export function RecommendationSkeletonCard() {
  return (
    <div
      style={{
        backgroundColor: 'var(--bg-subtle)',
        border: '1px solid #DCE5EA',
        borderRadius: 6,
        padding: 12,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      <div className="shimmer-block" style={{ height: 10, width: '35%' }} />
      <div className="shimmer-block" style={{ height: 12, width: '92%' }} />
      <div className="shimmer-block" style={{ height: 12, width: '68%' }} />
    </div>
  );
}
