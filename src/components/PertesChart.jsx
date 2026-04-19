import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  Cell, ResponsiveContainer
} from 'recharts';

const COLORS = ['#ef4444','#f97316','#eab308','#a855f7','#06b6d4','#22c55e','#64748b'];
const LABELS = ['Pannes','Arrêts mineurs','Nettoyage','Réglage','Inspection','Chgt outil','Déplacement'];

export default function PertesChart({ data }) {
  const totals = [0,0,0,0,0,0,0];
  (data || []).forEach(r => {
    totals[0] += r.Panne || 0;
    totals[1] += r.Arrets_Mineurs || 0;
    totals[2] += r.Nettoyage || 0;
    totals[3] += r.Reglage || 0;
    totals[4] += r.Inspection || 0;
    totals[5] += r.Changement_Outil || 0;
    totals[6] += r.Deplacement || 0;
  });

  const chartData = LABELS.map((name, i) => ({ name, value: Math.round(totals[i]) }));

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 95, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.07)" horizontal={false} />
        <XAxis type="number" stroke="#888" tick={{ fill: '#aaa', fontSize: 11 }} />
        <YAxis type="category" dataKey="name" stroke="#888" tick={{ fill: '#ccc', fontSize: 12 }} width={95} />
        <Tooltip
          contentStyle={{ background: '#1a1a2e', border: '1px solid #333', borderRadius: 8 }}
          formatter={v => [`${v.toLocaleString('fr-FR')} min`]}
        />
        <Bar dataKey="value" name="Durée (min)" radius={[0, 4, 4, 0]}>
          {chartData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
