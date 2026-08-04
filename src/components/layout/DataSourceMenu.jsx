import { useRef, useState } from 'react';
import { Upload, ChevronDown, FileSpreadsheet, RotateCcw } from 'lucide-react';

export default function DataSourceMenu({ onLoadFile, onResetDemo, source, fileName, error }) {
  const inputRef = useRef(null);
  const [open, setOpen] = useState(false);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (file) onLoadFile(file);
    e.target.value = '';
    setOpen(false);
  };

  return (
    <div className="relative">
      <button className="btn-secondary" onClick={() => setOpen((v) => !v)}>
        <FileSpreadsheet size={14} />
        <span className="hidden sm:inline">{source === 'demo' ? 'Demo data' : source === 'upload' ? fileName : 'Loaded file'}</span>
        <ChevronDown size={13} />
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-64 bg-surface border border-app rounded-xl shadow-cardHover p-2 z-50">
          <button onClick={() => inputRef.current?.click()}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-heading hover:bg-subtle text-left">
            <Upload size={15} /> Upload .xlsx / .csv
          </button>
          <button onClick={() => { onResetDemo(); setOpen(false); }}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-heading hover:bg-subtle text-left">
            <RotateCcw size={15} /> Use demo dataset
          </button>
          <p className="text-[11px] text-muted px-3 pt-1.5 pb-1 leading-relaxed">
            Expects PaySim-style columns: step, type, amount, nameOrig, oldbalanceOrg,
            newbalanceOrig, nameDest, oldbalanceDest, newbalanceDest, isFraud, isFlaggedFraud.
          </p>
          {error && <p className="text-[11px] text-danger px-3 pb-1">{error}</p>}
        </div>
      )}
      <input ref={inputRef} type="file" accept=".csv,.xlsx,.xls,.tsv" className="hidden" onChange={handleFile} />
    </div>
  );
}
