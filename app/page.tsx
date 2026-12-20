'use client';

import { useMemo, useState } from 'react';
import {
  DollarSign,
  ShoppingCart,
  TrendingUp,
  CheckCircle,
  Download,
  Search,
} from 'lucide-react';
import { mockData, Transaccion } from './lib/mockData';
import { KpiCard } from './components/KpiCard';
import { SalesChart } from './components/SalesChart';
import { CategoryPie } from './components/CategoryPie';
import { DataTable } from './components/DataTable';
import { CsvUploader } from './components/CsvUploader';

export default function Home() {
  const [data, setData] = useState<Transaccion[]>(mockData);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Todos');

  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const matchesSearch = item.cliente
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === 'Todos' || item.estado === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [data, search, statusFilter]);

  const kpis = useMemo(() => {
    const completadas = filteredData.filter((i) => i.estado === 'Completado');
    const ingresos = completadas.reduce((sum, i) => sum + i.monto, 0);
    const totalPedidos = filteredData.length;
    const ticketPromedio =
      completadas.length > 0 ? ingresos / completadas.length : 0;
    const tasaExito =
      totalPedidos > 0 ? (completadas.length / totalPedidos) * 100 : 0;

    return { ingresos, totalPedidos, ticketPromedio, tasaExito };
  }, [filteredData]);

  const handleCsvUpload = (newRows: Transaccion[]) => {
    setData((prev) => [...newRows, ...prev]);
  };

  const handleExportCsv = () => {
    const header = 'fecha,categoria,cliente,estado,monto\n';
    const rows = filteredData
      .map(
        (r) => `${r.fecha},${r.categoria},${r.cliente},${r.estado},${r.monto}`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'reporte_indicadores.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Encabezado */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Dashboard de Indicadores
            </h1>
            <p className="text-sm text-slate-500">
              Resumen de transacciones, métricas clave y análisis por categoría
            </p>
          </div>
          <div className="flex items-center gap-3">
            <CsvUploader onUpload={handleCsvUpload} />
            <button
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Exportar CSV
            </button>
          </div>
        </div>

        {/* Filtros */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar por cliente..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="Todos">Todos los estados</option>
            <option value="Completado">Completado</option>
            <option value="Pendiente">Pendiente</option>
            <option value="Cancelado">Cancelado</option>
          </select>
        </div>

        {/* Tarjetas KPI */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard
            title="Ingresos Totales"
            value={`$${kpis.ingresos.toLocaleString()}`}
            subtitle="Solo estado Completado"
            icon={DollarSign}
          />
          <KpiCard
            title="Total Registros"
            value={String(kpis.totalPedidos)}
            subtitle="Según filtros actuales"
            icon={ShoppingCart}
          />
          <KpiCard
            title="Ticket Promedio"
            value={`$${Math.round(kpis.ticketPromedio).toLocaleString()}`}
            subtitle="Por venta completada"
            icon={TrendingUp}
          />
          <KpiCard
            title="Tasa de Éxito"
            value={`${kpis.tasaExito.toFixed(1)}%`}
            subtitle="Porcentaje completado"
            icon={CheckCircle}
          />
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SalesChart data={filteredData} />
          <CategoryPie data={filteredData} />
        </div>

        {/* Tabla */}
        <DataTable data={filteredData} />
      </div>
    </main>
  );
}