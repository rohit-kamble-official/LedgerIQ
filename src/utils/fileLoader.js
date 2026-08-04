// Reads the user's own dataset (.xlsx, .xls, .csv) in the browser and
// normalizes it to the canonical PaySim row shape used everywhere else
// in the app. No file ever leaves the browser — parsing is 100% client-side.
import * as XLSX from 'xlsx';
import Papa from 'papaparse';
import { REQUIRED_COLUMNS, TYPES } from '../data/types.js';

const NUMERIC_FIELDS = ['step', 'amount', 'oldbalanceOrg', 'newbalanceOrig', 'oldbalanceDest', 'newbalanceDest', 'isFraud', 'isFlaggedFraud'];

// Accepts common header variants (case/spacing/underscore-insensitive) so a
// slightly differently-labeled export still maps onto the right column.
const HEADER_ALIASES = {
  step: ['step', 'timestep', 'hour'],
  type: ['type', 'transactiontype', 'txntype'],
  amount: ['amount', 'amt', 'value'],
  nameOrig: ['nameorig', 'senderid', 'origaccount', 'sender'],
  oldbalanceOrg: ['oldbalanceorg', 'oldbalanceorig', 'origbalancebefore', 'senderbalancebefore'],
  newbalanceOrig: ['newbalanceorig', 'origbalanceafter', 'senderbalanceafter'],
  nameDest: ['namedest', 'receiverid', 'destaccount', 'receiver'],
  oldbalanceDest: ['oldbalancedest', 'destbalancebefore', 'receiverbalancebefore'],
  newbalanceDest: ['newbalancedest', 'destbalanceafter', 'receiverbalanceafter'],
  isFraud: ['isfraud', 'fraud', 'isfraudulent'],
  isFlaggedFraud: ['isflaggedfraud', 'flagged', 'flaggedfraud'],
};

function normalizeKey(k) {
  return String(k).trim().toLowerCase().replace(/[\s_-]/g, '');
}

function buildHeaderMap(rawHeaders) {
  const map = {};
  const normalizedRaw = rawHeaders.map((h) => ({ original: h, norm: normalizeKey(h) }));
  for (const canonical of REQUIRED_COLUMNS) {
    const aliases = HEADER_ALIASES[canonical];
    const hit = normalizedRaw.find((h) => aliases.includes(h.norm));
    if (hit) map[canonical] = hit.original;
  }
  return map;
}

function coerceRow(raw, headerMap, index) {
  const row = { id: index };
  for (const key of REQUIRED_COLUMNS) {
    const sourceKey = headerMap[key];
    let val = sourceKey !== undefined ? raw[sourceKey] : undefined;
    if (NUMERIC_FIELDS.includes(key)) {
      val = typeof val === 'number' ? val : parseFloat(val);
      if (isNaN(val)) val = 0;
    } else if (key === 'type') {
      val = String(val || '').trim().toUpperCase();
      if (!TYPES.includes(val)) val = val || 'PAYMENT';
    } else {
      val = val === undefined || val === null ? '' : String(val).trim();
    }
    row[key] = val;
  }
  row.isFraud = row.isFraud ? 1 : 0;
  row.isFlaggedFraud = row.isFlaggedFraud ? 1 : 0;
  return row;
}

function finalize(rawRows) {
  if (!rawRows.length) throw new Error('The file has no data rows.');
  const headers = Object.keys(rawRows[0]);
  const headerMap = buildHeaderMap(headers);

  const missing = REQUIRED_COLUMNS.filter((c) => !headerMap[c]);
  if (missing.length > 3) {
    throw new Error(
      `This file doesn't look like a PaySim-style transaction dataset. Missing columns: ${missing.join(', ')}.`
    );
  }

  return rawRows.map((r, i) => coerceRow(r, headerMap, i));
}

function parseCSV(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: (result) => {
        try { resolve(finalize(result.data)); }
        catch (err) { reject(err); }
      },
      error: reject,
    });
  });
}

async function parseExcel(file) {
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: 'array' });
  const firstSheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[firstSheetName];
  const json = XLSX.utils.sheet_to_json(sheet, { defval: '' });
  return finalize(json);
}

// Main entry point used by the app.
export async function parseDatasetFile(file) {
  const ext = file.name.split('.').pop().toLowerCase();
  if (ext === 'csv' || ext === 'tsv') return parseCSV(file);
  if (ext === 'xlsx' || ext === 'xls') return parseExcel(file);
  throw new Error('Unsupported file type. Please upload a .csv, .xlsx, or .xls file.');
}

// Tries to auto-load a file the user has dropped into /public/data.
// Looked up in this order; the first one that resolves wins.
export async function tryAutoLoadFromPublic() {
  const candidates = ['/data/transactions.csv', '/data/transactions.xlsx', '/data/dataset.csv', '/data/dataset.xlsx'];
  for (const path of candidates) {
    try {
      const res = await fetch(path, { method: 'GET' });
      if (!res.ok) continue;
      const blob = await res.blob();
      const file = new File([blob], path.split('/').pop());
      return await parseDatasetFile(file);
    } catch {
      // try next candidate
    }
  }
  return null;
}
