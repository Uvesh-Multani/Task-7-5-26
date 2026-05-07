import { parse } from 'csv-parse/browser/esm/sync';

export interface SalesRecord {
  date: string;
  code: string;
  qty: number;
  rate: number;
}

export interface Mapping {
  [code: string]: string;
}

export async function getSalesData(): Promise<SalesRecord[]> {
  const response = await fetch('/sales_data.csv');
  const text = await response.text();
  const records = parse(text, {
    columns: true,
    skip_empty_lines: true,
    cast: true,
  });
  return records as SalesRecord[];
}

export async function getMapping(): Promise<Mapping> {
  const response = await fetch('/mapping.json');
  return await response.json();
}

export function predictDemand(code: string, records: SalesRecord[]): number {
  // Find historical sales for this specific code
  const codeRecords = records.filter(r => r.code === code);
  
  if (codeRecords.length === 0) {
    // If no history, return a baseline
    return Math.round(50 + Math.random() * 50);
  }

  const avgQty = codeRecords.reduce((acc, r) => acc + r.qty, 0) / codeRecords.length;
  
  // Add some variance to simulate AI prediction
  return Math.round(avgQty * (0.9 + Math.random() * 0.3));
}
