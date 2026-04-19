import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  PolarRadiusAxis, Legend, ResponsiveContainer, Tooltip
} from 'recharts';

export default function RadarKPI({ kpiData, colors }) {
  const depts = Object.keys(kpiData);
  const axes = ['TD','TP','TQ','TRS'];
  const axisLabels = { TD: 'Disponibilité', TP: 'Performance', TQ: 'Qualité', TRS: 'TRS (OEE)' };

  const chartData = axes.map(ax => {
    const row = { subject: axisLabels[ax] };
    depts.forEach(d => {
      const rows = kpiData[d];
      // Use month 1 (first month)
      const m1 = rows.find(r => r.Mois === 1);
      row[d] = m1 ? Math.round((m1[ax] || 0) * 1000) / 10 : 0;
    });
    return row;
  });

  return (
    <ResponsiveContainer width="100%" height={280}>
      <RadarChart data={chartData} margin={{ top: 10, right: 20, left: 20, bottom: 10 }}>
        <PolarGrid stroke="rgba(255,255,255,0.15)" />
        <PolarAngleAxis dataKey="subject" tick={{ fill: '#ccc', fontSize: 12 }} />
        <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#888', fontSize: 10 }} tickCount={4} />
        <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #333', borderRadius: 8 }} formatter={v => [`${v}%`]} />
        <Legend wrapperStyle={{ color: '#ccc', fontSize: 13 }} />
        {depts.map(d => (
          <Radar key={d} name={d} dataKey={d} stroke={colors[d]} fill={colors[d]} fillOpacity={0.18} strokeWidth={2} />
        ))}
      </RadarChart>
    </ResponsiveContainer>
  );
}
