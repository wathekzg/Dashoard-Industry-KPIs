import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer
} from 'recharts';

const fmt = v => `${(v * 100).toFixed(1)}%`;

export default function ComponentsChart({ data, color }) {
  const chartData = (data || []).map(r => ({
    name: `J${r.Journee}`,
    TD: r.TD,
    TP: r.TP,
    TQ: r.TQ,
  }));

  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.07)" />
        <XAxis dataKey="name" stroke="#888" tick={{ fill: '#aaa', fontSize: 10 }} interval={Math.floor(chartData.length / 15)} />
        <YAxis tickFormatter={fmt} stroke="#888" tick={{ fill: '#aaa', fontSize: 11 }} domain={[0.4, 1.05]} />
        <Tooltip formatter={(v) => fmt(v)} contentStyle={{ background: '#1a1a2e', border: '1px solid #333', borderRadius: 8 }} labelStyle={{ color: '#fff' }} />
        <Legend wrapperStyle={{ color: '#ccc', fontSize: 13 }} />
        <Line type="monotone" dataKey="TD" stroke="#22c55e" strokeWidth={2} dot={false} name="TD — Disponibilité" />
        <Line type="monotone" dataKey="TP" stroke="#f59e0b" strokeWidth={2} dot={false} name="TP — Performance" />
        <Line type="monotone" dataKey="TQ" stroke="#06b6d4" strokeWidth={2} dot={false} name="TQ — Qualité" />
      </LineChart>
    </ResponsiveContainer>
  );
}
