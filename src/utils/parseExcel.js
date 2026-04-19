import * as XLSX from 'xlsx';

export async function loadAllData() {
  const [trsFile, kpiFile] = await Promise.all([
    fetch('/TRS_Data.xlsx').then(r => r.arrayBuffer()),
    fetch('/KPI_Maintenance.xlsx').then(r => r.arrayBuffer()),
  ]);

  const trsWb = XLSX.read(trsFile, { type: 'array' });
  const kpiWb = XLSX.read(kpiFile, { type: 'array' });

  const departments = ['Découpe', 'Usinage', 'Peinture'];
  const dailyData = {};
  const kpiData = {};

  for (const dept of departments) {
    dailyData[dept] = parseTRSSheet(trsWb, dept);
    kpiData[dept] = parseKPISheet(kpiWb, dept);
  }

  return { dailyData, kpiData };
}

function parseTRSSheet(wb, sheetName) {
  const ws = wb.Sheets[sheetName];
  const raw = XLSX.utils.sheet_to_json(ws, { header: 1, defval: null });

  // Row 0 is the header labels row, row 1 is sub-headers, data starts at row 2
  const rows = [];
  for (let i = 2; i < raw.length; i++) {
    const r = raw[i];
    const jour = parseFloat(r[0]);
    if (isNaN(jour) || r[0] === null) continue;

    const row = {
      Journee: jour,
      Produit: r[1] || '',
      Quantite: toNum(r[2]),
      Rejet_Demarrage: toNum(r[3]),
      Rejet_Qualite: toNum(r[4]),
      Panne: toNum(r[5]),
      Arrets_Mineurs: toNum(r[6]),
      Nettoyage: toNum(r[7]),
      Reglage: toNum(r[8]),
      Inspection: toNum(r[9]),
      Changement_Outil: toNum(r[10]),
      Deplacement: toNum(r[11]),
      Remplacement_Prev: toNum(r[12]),
      Lubrification: toNum(r[13]),
      Pause: toNum(r[14]),
      TO: toNum(r[15]),
      TR: toNum(r[16]),
      TFB: toNum(r[17]),
      TN: toNum(r[18]),
      TU: toNum(r[19]),
      TD: toNum(r[20]),
      TQ: toNum(r[21]),
      TP: toNum(r[22]),
      TRS: toNum(r[23]),
      Mois: Math.floor((jour - 1) / 25) + 1,
    };
    rows.push(row);
  }
  return rows;
}

function parseKPISheet(wb, sheetName) {
  const ws = wb.Sheets[sheetName];
  const raw = XLSX.utils.sheet_to_json(ws, { header: 1, defval: null });

  const rows = [];
  for (let i = 1; i < raw.length; i++) {
    const r = raw[i];
    const mois = parseInt(r[0]);
    if (isNaN(mois)) continue;
    rows.push({
      Mois: mois,
      TD: parsePct(r[1]),
      TP: parsePct(r[2]),
      TQ: parsePct(r[3]),
      TRS: parsePct(r[4]),
      Tendance: r[5] || '',
    });
  }
  return rows;
}

function toNum(v) {
  const n = parseFloat(v);
  return isNaN(n) ? 0 : n;
}

function parsePct(v) {
  if (v === null || v === undefined) return null;
  if (typeof v === 'number') return v > 1 ? v / 100 : v;
  const s = String(v).replace('%', '').trim();
  const n = parseFloat(s);
  return isNaN(n) ? null : n / 100;
}
