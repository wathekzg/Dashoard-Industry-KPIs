# Dashboard TRS & KPI Maintenance

## Prérequis
- Node.js >= 18
- npm >= 8

## Installation & Lancement

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer en mode développement
npm run dev

# 3. Ouvrir dans le navigateur
# http://localhost:5173
```

## Structure
```
trs-dashboard/
├── public/
│   ├── TRS_Data.xlsx           ← Données TRS journalières (3 ateliers)
│   └── KPI_Maintenance.xlsx    ← KPI mensuels (3 ateliers)
├── src/
│   ├── utils/
│   │   └── parseExcel.js       ← Lecture & parsing des fichiers Excel
│   ├── components/
│   │   ├── KPICard.jsx         ← Cartes KPI avec barre de progression
│   │   ├── TRSLineChart.jsx    ← Courbe TRS (journalier + multi-ateliers)
│   │   ├── ComponentsChart.jsx ← Courbes TD / TP / TQ
│   │   ├── PertesChart.jsx     ← Barres horizontales des pertes
│   │   ├── RadarKPI.jsx        ← Radar comparatif ateliers
│   │   └── MonthlyTable.jsx    ← Tableau KPI mensuel
│   ├── App.jsx                 ← Composant principal + filtres
│   └── App.css                 ← Design sombre industriel
└── package.json
```

## Fonctionnalités
- Filtre par atelier : Découpe / Usinage / Peinture
- Filtre par mois : Tous ou Mois 1 à 10
- 7 cartes KPI : TRS, TD, TP, TQ, Quantité, Rejets, Pannes
- 5 graphiques interactifs (recharts)
- Tableau mensuel avec badges colorés (vert/jaune/rouge)

## Mettre à jour les données
Remplacez simplement les fichiers Excel dans le dossier `public/` :
- `public/TRS_Data.xlsx`
- `public/KPI_Maintenance.xlsx`
