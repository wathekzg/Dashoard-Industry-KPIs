export default function MonthlyTable({ data, color }) {
  const fmt = v => v != null ? `${(v * 100).toFixed(1)}%` : '—';
  const status = v => {
    if (v == null) return '';
    const p = v * 100;
    if (p >= 65) return 'green';
    if (p >= 45) return 'yellow';
    return 'red';
  };

  return (
    <div className="table-wrap">
      <table className="kpi-table">
        <thead>
          <tr>
            <th>Mois</th>
            <th>TD — Disponibilité</th>
            <th>TP — Performance</th>
            <th>TQ — Qualité</th>
            <th>TRS (OEE)</th>
            <th>Tendance</th>
          </tr>
        </thead>
        <tbody>
          {data.map(row => (
            <tr key={row.Mois}>
              <td className="month-cell" style={{ color }}>Mois {row.Mois}</td>
              <td><span className={`badge badge-${status(row.TD)}`}>{fmt(row.TD)}</span></td>
              <td><span className={`badge badge-${status(row.TP)}`}>{fmt(row.TP)}</span></td>
              <td><span className={`badge badge-${status(row.TQ)}`}>{fmt(row.TQ)}</span></td>
              <td><span className={`badge badge-${status(row.TRS)}`} style={{ fontWeight: 700 }}>{fmt(row.TRS)}</span></td>
              <td className="tendance">{row.Tendance || '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
