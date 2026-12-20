'use client';

import { Upload } from 'lucide-react';
import Papa from 'papaparse';
import { EstadoTransaccion, Transaccion } from '../lib/mockData';

interface CsvUploaderProps {
  onUpload: (rows: Transaccion[]) => void;
}

export function CsvUploader({ onUpload }: CsvUploaderProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const parsedRows: Transaccion[] = (
          results.data as Record<string, string>[]
        ).map((row, idx) => ({
          id: `csv-${Date.now()}-${idx}`,
          fecha: row.fecha || new Date().toISOString().slice(0, 10),
          categoria: row.categoria || 'General',
          cliente: row.cliente || 'Sin nombre',
          estado: (['Completado', 'Pendiente', 'Cancelado'].includes(
            row.estado
          )
            ? row.estado
            : 'Completado') as EstadoTransaccion,
          monto: Number(row.monto) || 0,
        }));
        onUpload(parsedRows);
        e.target.value = '';
      },
    });
  };

  return (
    <label className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 cursor-pointer transition-colors">
      <Upload className="w-4 h-4" />
      Importar CSV
      <input
        type="file"
        accept=".csv"
        onChange={handleFileChange}
        className="hidden"
      />
    </label>
  );
}