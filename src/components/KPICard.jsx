export default function KPICard({ label, value, format, color, icon }) {
  const display = format === 'pct'
    ? `${((value || 0) * 100).toFixed(1)}%`
    : (value || 0).toLocaleString('fr-FR');

  const pct = format === 'pct' ? (value || 0) * 100 : null;
  const statusColor = pct !== null
    ? pct >= 65 ? '#22c55e' : pct >= 45 ? '#f59e0b' : '#ef4444'
    : color;

  return (
    <div className="kpi-card" style={{ borderTop: `3px solid ${color}` }}>
      <div className="kpi-icon">{icon}</div>
      <div className="kpi-value" style={{ color }}>{display}</div>
      <div className="kpi-label">{label}</div>
      {pct !== null && (
        <div className="kpi-bar-bg">
          <div className="kpi-bar" style={{ width: `${Math.min(pct, 100)}%`, background: statusColor }} />
        </div>
      )}
    </div>
  );
}
