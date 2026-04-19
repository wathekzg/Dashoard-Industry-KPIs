import { useState, useEffect, useMemo } from 'react';
import { loadAllData } from './utils/parseExcel';
import KPICard from './components/KPICard';
import TRSLineChart from './components/TRSLineChart';
import ComponentsChart from './components/ComponentsChart';
import PertesChart from './components/PertesChart';
import RadarKPI from './components/RadarKPI';
import MonthlyTable from './components/MonthlyTable';
import './App.css';

const DEPTS = ['Découpe', 'Usinage', 'Peinture'];
const DEPT_COLORS = { 'Découpe': '#00d4ff', 'Usinage': '#ff6b35', 'Peinture': '#a855f7' };

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDept, setSelectedDept] = useState('Découpe');
  const [selectedMois, setSelectedMois] = useState('Tous');

  useEffect(() => {
    loadAllData()
      .then(d => { setData(d); setLoading(false); })
      .catch(e => { setError(e.message); setLoading(false); });
  }, []);

  const moisOptions = useMemo(() => {
    if (!data) return [];
    const set = new Set(data.dailyData[selectedDept].map(r => r.Mois));
    return Array.from(set).sort((a, b) => a - b);
  }, [data, selectedDept]);

  const filteredDaily = useMemo(() => {
    if (!data) return [];
    const rows = data.dailyData[selectedDept];
    if (selectedMois === 'Tous') return rows;
    return rows.filter(r => r.Mois === parseInt(selectedMois));
  }, [data, selectedDept, selectedMois]);

  const filteredKPI = useMemo(() => {
    if (!data) return [];
    const rows = data.kpiData[selectedDept];
    if (selectedMois === 'Tous') return rows;
    return rows.filter(r => r.Mois === parseInt(selectedMois));
  }, [data, selectedDept, selectedMois]);

  const summary = useMemo(() => {
    if (!filteredDaily.length) return {};
    const valid = filteredDaily.filter(r => r.TRS > 0);
    const avg = arr => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;
    return {
      trs: avg(valid.map(r => r.TRS)),
      td: avg(valid.map(r => r.TD)),
      tq: avg(valid.map(r => r.TQ)),
      tp: avg(valid.map(r => r.TP)),
      quantite: filteredDaily.reduce((a, r) => a + (r.Quantite || 0), 0),
      rejetTotal: filteredDaily.reduce((a, r) => a + (r.Rejet_Demarrage || 0) + (r.Rejet_Qualite || 0), 0),
      pannes: filteredDaily.reduce((a, r) => a + (r.Panne || 0), 0),
    };
  }, [filteredDaily]);

  if (loading) return (
    <div className="loading-screen">
      <div className="loader"></div>
      <p>Chargement des données Excel...</p>
    </div>
  );

  if (error) return (
    <div className="error-screen">
      <h2>Erreur de chargement</h2>
      <p>{error}</p>
    </div>
  );

  return (
    <div className="app">
      <header className="header">
        <div className="header-left">
          <div className="logo">⚙</div>
          <div>
            <h1>Dashboard TRS & KPI Maintenance</h1>
            <p className="subtitle">Suivi de performance industrielle par atelier</p>
          </div>
        </div>
        <div className="header-right">
          <div className="badge">10 mois · 3 ateliers · 250 jours/atelier</div>
        </div>
      </header>

      <div className="filters">
        <div className="filter-group">
          <label>Atelier</label>
          <div className="btn-group">
            {DEPTS.map(d => (
              <button
                key={d}
                className={`btn-filter ${selectedDept === d ? 'active' : ''}`}
                style={selectedDept === d ? { background: DEPT_COLORS[d], borderColor: DEPT_COLORS[d] } : {}}
                onClick={() => { setSelectedDept(d); setSelectedMois('Tous'); }}
              >{d}</button>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <label>Mois</label>
          <div className="btn-group">
            <button
              className={`btn-filter ${selectedMois === 'Tous' ? 'active' : ''}`}
              style={selectedMois === 'Tous' ? { background: DEPT_COLORS[selectedDept], borderColor: DEPT_COLORS[selectedDept] } : {}}
              onClick={() => setSelectedMois('Tous')}
            >Tous</button>
            {moisOptions.map(m => (
              <button
                key={m}
                className={`btn-filter ${selectedMois === String(m) ? 'active' : ''}`}
                style={selectedMois === String(m) ? { background: DEPT_COLORS[selectedDept], borderColor: DEPT_COLORS[selectedDept] } : {}}
                onClick={() => setSelectedMois(String(m))}
              >M{m}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="kpi-grid">
        <KPICard label="TRS (OEE)" value={summary.trs} format="pct" color={DEPT_COLORS[selectedDept]} icon="📊" />
        <KPICard label="Disponibilité (TD)" value={summary.td} format="pct" color="#22c55e" icon="🟢" />
        <KPICard label="Performance (TP)" value={summary.tp} format="pct" color="#f59e0b" icon="⚡" />
        <KPICard label="Qualité (TQ)" value={summary.tq} format="pct" color="#06b6d4" icon="✅" />
        <KPICard label="Quantité Produite" value={summary.quantite} format="num" color="#8b5cf6" icon="📦" />
        <KPICard label="Total Rejets" value={summary.rejetTotal} format="num" color="#ef4444" icon="🔴" />
        <KPICard label="Temps Pannes (min)" value={summary.pannes} format="num" color="#f97316" icon="🔧" />
      </div>

      <div className="charts-grid">
        <div className="chart-card wide">
          <div className="chart-header">
            <h2>Évolution TRS quotidienne — {selectedDept}</h2>
            <span className="chart-tag">{selectedMois === 'Tous' ? '10 mois · 250 jours' : `Mois ${selectedMois}`}</span>
          </div>
          <TRSLineChart data={filteredDaily} color={DEPT_COLORS[selectedDept]} />
        </div>

        <div className="chart-card wide">
          <div className="chart-header">
            <h2>Composantes TRS — TD · TP · TQ</h2>
            <span className="chart-tag">Disponibilité · Performance · Qualité</span>
          </div>
          <ComponentsChart data={filteredDaily} color={DEPT_COLORS[selectedDept]} />
        </div>

        <div className="chart-card wide">
          <div className="chart-header">
            <h2>TRS mensuel — Comparaison des 3 ateliers</h2>
            <span className="chart-tag">Source : KPI Maintenance · OEE</span>
          </div>
          <TRSLineChart multiData={data.kpiData} colors={DEPT_COLORS} mode="multi" />
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h2>Répartition des pertes</h2>
            <span className="chart-tag">Temps perdus (minutes)</span>
          </div>
          <PertesChart data={filteredDaily} color={DEPT_COLORS[selectedDept]} />
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h2>Radar KPI — Ateliers M1 vs M10</h2>
            <span className="chart-tag">TD · TP · TQ · TRS</span>
          </div>
          <RadarKPI kpiData={data.kpiData} colors={DEPT_COLORS} />
        </div>
      </div>

      <div className="table-card">
        <div className="chart-header">
          <h2>Tableau KPI mensuel — {selectedDept}</h2>
          <span className="chart-tag">TD · TP · TQ · TRS · Tendance</span>
        </div>
        <MonthlyTable
          data={filteredKPI.length ? filteredKPI : data.kpiData[selectedDept]}
          color={DEPT_COLORS[selectedDept]}
        />
      </div>
    </div>
  );
}
