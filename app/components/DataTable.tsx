import { Transaccion } from '../lib/mockData';

interface DataTableProps {
  data: Transaccion[];
}

const badgeStyles: Record<Transaccion['estado'], string> = {
  Completado: 'bg-emerald-100 text-emerald-700',
  Pendiente: 'bg-amber-100 text-amber-700',
  Cancelado: 'bg-rose-100 text-rose-700',
};

export function DataTable({ data }: DataTableProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-5 border-b border-slate-200">
        <h2 className="text-base font-semibold text-slate-800">
          Registro de Transacciones ({data.length})
        </h2>
      </div>
      <div className="overflow-x-auto">
        <table   className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-600 font-medium border-b border-slate-200">
            <tr>
              <th className="px-5 py-3">Fecha</th>
              <th className="px-5 py-3">Cliente</th>
              <th className="px-5 py-3">Categoría</th>
              <th className="px-5 py-3">Estado</th>
              <th className="px-5 py-3 text-right">Monto</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50">
                <td className="px-5 py-3 text-slate-600">{row.fecha}</td>
                <td className="px-5 py-3 font-medium text-slate-900">
                  {row.cliente}
                </td>
                <td className="px-5 py-3 text-slate-600">{row.categoria}</td>
                <td className="px-5 py-3">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${badgeStyles[row.estado]}`}
                  >
                    {row.estado}
                  </span>
                </td>
                <td className="px-5 py-3 text-right font-semibold text-slate-900">
                  ${row.monto.toLocaleString()}
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-5 py-8 text-center text-slate-400"
                >
                  No hay registros que coincidan con los filtros.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}