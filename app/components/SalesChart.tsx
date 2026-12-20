'use client';

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Transaccion } from '../lib/mockData';

interface SalesChartProps {
  data: Transaccion[];
}

export function SalesChart({ data }: SalesChartProps) {
  // Agrupar ingresos completados por mes (YYYY-MM)
  const monthlyMap = data.reduce<Record<string, number>>((acc, item) => {
    if (item.estado === 'Completado') {
      const mes = item.fecha.slice(0, 7);
      acc[mes] = (acc[mes] || 0) + item.monto;
    }
    return acc;
  }, {});

  const chartData = Object.entries(monthlyMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([mes, total]) => ({ mes, total }));

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
      <h2 className="text-base font-semibold text-slate-800 mb-4">
        Ingresos Completados por Mes
      </h2>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="mes" stroke="#64748b" fontSize={12} />
            <YAxis stroke="#64748b" fontSize={12} />
            <Tooltip
              formatter={(value: number) => [`$${value.toLocaleString()}`, 'Total']}
            />
            <Bar dataKey="total" fill="#4f46e5" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}