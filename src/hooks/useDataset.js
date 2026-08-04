import { useState, useCallback, useEffect } from 'react';
import { parseDatasetFile, tryAutoLoadFromPublic } from '../utils/fileLoader.js';
import { generateDemoDataset } from '../utils/dataGenerator.js';

// Owns the raw dataset: on mount, tries to auto-load a file from
// public/data/, then falls back to a synthetic demo dataset. Exposes
// loadFromFile() so the UI can let the user upload their own workbook
// at any time — it fully replaces the active dataset.
export function useDataset() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [source, setSource] = useState(null); // 'demo' | 'upload' | 'public'
  const [fileName, setFileName] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const autoRows = await tryAutoLoadFromPublic();
        if (cancelled) return;
        if (autoRows && autoRows.length) {
          setRows(autoRows);
          setSource('public');
          setFileName('public/data');
        } else {
          setRows(generateDemoDataset(9000));
          setSource('demo');
        }
      } catch {
        if (!cancelled) { setRows(generateDemoDataset(9000)); setSource('demo'); }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const loadFromFile = useCallback(async (file) => {
    setLoading(true);
    setError(null);
    try {
      const parsed = await parseDatasetFile(file);
      setRows(parsed);
      setSource('upload');
      setFileName(file.name);
    } catch (err) {
      setError(err.message || 'Could not read that file.');
    } finally {
      setLoading(false);
    }
  }, []);

  const resetToDemo = useCallback(() => {
    setRows(generateDemoDataset(9000));
    setSource('demo');
    setFileName(null);
    setError(null);
  }, []);

  return { rows, loading, error, source, fileName, loadFromFile, resetToDemo };
}
