# LedgerIQ — PaySim Fraud Analytics Dashboard

A premium fintech analytics dashboard for large mobile-money transaction
datasets (PaySim-style: `step, type, amount, nameOrig, oldbalanceOrg,
newbalanceOrig, nameDest, oldbalanceDest, newbalanceDest, isFraud,
isFlaggedFraud`).

## Stack
React 18 · Vite · Tailwind CSS · Recharts · Framer Motion · react-window ·
lucide-react · PapaParse (CSV) · SheetJS/xlsx (Excel)

## Getting started
```bash
npm install
npm run dev
```
Open the printed local URL (usually http://localhost:5173).

## Using your own dataset
Two ways to load your real data — no server, no build step, everything
parses in the browser:

1. **Upload button** — top bar → the dataset menu (📄 icon) → "Upload
   .xlsx / .csv" → pick your file. It replaces the active dataset
   immediately and every KPI/chart/table updates.
2. **Auto-load on start** — drop a file named `transactions.csv`,
   `transactions.xlsx`, `dataset.csv`, or `dataset.xlsx` into
   `public/data/`, then reload. See `public/data/README.txt`.

Header matching is case/spacing-insensitive and tolerates a few common
aliases (e.g. `Sender`, `SenderID` → `nameOrig`). If more than 3 of the 11
required columns can't be matched, you'll see an inline error instead of a
silently-wrong dashboard.

If no file is found and nothing is uploaded, the app falls back to a
seeded ~9,000-row synthetic PaySim-style sample so the dashboard is never
empty on first run.

## Folder structure
```
src/
  components/
    layout/      Sidebar, Topbar, BottomNav, dataset upload menu
    cards/       KPI cards, badges, skeletons, empty states
    charts/      One file per chart type (line, area, bar, donut, scatter,
                 histogram, heatmap, stacked bar, balance trend, fraud trend)
    filters/     FiltersPanel (step range, type, fraud/flag status, amount, search)
    table/       Virtualized transaction table (react-window)
  pages/         Overview, Analytics, FraudRisk, Transactions
  hooks/         useDataset (load/parse/replace dataset), useFilteredData
  utils/         format.js, aggregations.js, fileLoader.js, dataGenerator.js
  data/          types.js — shared TYPES / TYPE_COLORS / TYPE_ICONS / REQUIRED_COLUMNS
  App.jsx        Wires filters → aggregations → pages
  main.jsx       React root
  index.css      Design tokens (CSS vars) + Tailwind layers
public/data/     Drop transactions.csv / .xlsx here for auto-load
```

## Performance notes for large files
- The table never renders more than the visible rows — `react-window`
  mounts only what's on screen.
- All charts/KPIs are built from `useMemo`'d aggregation passes over the
  filtered array (see `src/utils/aggregations.js`), not per-row rendering.
- For truly huge files (500K+ rows), consider pre-aggregating in Python/
  pandas and loading a smaller summarized CSV, or moving the aggregation
  calls into a Web Worker — the aggregation functions are pure and worker-
  ready as-is.

## Design tokens
```
Background  #F8FAFC / #FFFFFF     Primary   #2563EB
Secondary   #7C3AED               Success   #16A34A
Warning     #F59E0B               Danger    #DC2626
Text        #0F172A / #475569 / #94A3B8
```
Dark mode overrides live in `src/index.css` under `.dark`.
