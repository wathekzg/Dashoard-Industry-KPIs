import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, ReferenceLine
} from 'recharts';

const fmt = v => `${(v * 100).toFixed(1)}%`;

export default function TRSLineChart({ data, color, multiData, colors, mode }) {
  if (mode === 'multi') {
    const depts = Object.keys(multiData);
    const months = multiData[depts[0]].map(r => r.Mois);
    const chartData = months.map(m => {
      const row = { name: `M${m}` };
      depts.forEach(d => {
        const found = multiData[d].find(r => r.Mois === m);
        row[d] = found ? found.TRS : null;
      });
      return row;
    });

    return (
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.07)" />
          <XAxis dataKey="name" stroke="#888" tick={{ fill: '#aaa', fontSize: 12 }} />
          <YAxis tickFormatter={fmt} stroke="#888" tick={{ fill: '#aaa', fontSize: 11 }} domain={[0.2, 0.7]} />
          <Tooltip formatter={(v) => fmt(v)} contentStyle={{ background: '#1a1a2e', border: '1px solid #333', borderRadius: 8 }} labelStyle={{ color: '#fff' }} />
          <Legend wrapperStyle={{ color: '#ccc', fontSize: 13 }} />
          <ReferenceLine y={0.65} stroke="#22c55e" strokeDasharray="4 4" label={{ value: '65% cible', fill: '#22c55e', fontSize: 11 }} />
          {depts.map(d => (
            <Line key={d} type="monotone" dataKey={d} stroke={colors[d]} strokeWidth={2.5} dot={{ r: 4, fill: colors[d] }} activeDot={{ r: 6 }} connectNulls />
          ))}
        </LineChart>
      </ResponsiveContainer>
    );
  }

  const chartData = (data || []).map(r => ({
    name: `J${r.Journee}`,
    TRS: r.TRS,
    Mois: r.Mois,
  }));

  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.07)" />
        <XAxis dataKey="name" stroke="#888" tick={{ fill: '#aaa', fontSize: 10 }} interval={Math.floor(chartData.length / 15)} />
        <YAxis tickFormatter={fmt} stroke="#888" tick={{ fill: '#aaa', fontSize: 11 }} domain={[0.2, 0.8]} />
        <Tooltip formatter={(v) => fmt(v)} contentStyle={{ background: '#1a1a2e', border: '1px solid #333', borderRadius: 8 }} labelStyle={{ color: '#fff' }} />
        <ReferenceLine y={0.65} stroke="#22c55e" strokeDasharray="4 4" label={{ value: '65%', fill: '#22c55e', fontSize: 10 }} />
        <Line type="monotone" dataKey="TRS" stroke={color} strokeWidth={2} dot={false} activeDot={{ r: 5 }} name="TRS" />
      </LineChart>
    </ResponsiveContainer>
  );
}
