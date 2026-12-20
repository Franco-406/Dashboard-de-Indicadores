export type EstadoTransaccion = 'Completado' | 'Pendiente' | 'Cancelado';

export interface Transaccion {
  id: string;
  fecha: string;
  categoria: string;
  cliente: string;
  estado: EstadoTransaccion;
  monto: number;
}

export const mockData: Transaccion[] = [
  { id: '1', fecha: '2026-09-05', categoria: 'Desarrollo Web', cliente: 'Soluciones Antioquia', estado: 'Completado', monto: 4500 },
  { id: '2', fecha: '2026-09-12', categoria: 'Soporte TI', cliente: 'Logística Medellín', estado: 'Completado', monto: 1200 },
  { id: '3', fecha: '2026-09-18', categoria: 'Consultoría', cliente: 'Inversiones Sur', estado: 'Pendiente', monto: 2800 },
  { id: '4', fecha: '2026-10-02', categoria: 'Licencias', cliente: 'Grupo Envigado', estado: 'Completado', monto: 950 },
  { id: '5', fecha: '2026-10-10', categoria: 'Desarrollo Web', cliente: 'Tech Itagüí', estado: 'Completado', monto: 6200 },
  { id: '6', fecha: '2026-10-15', categoria: 'Soporte TI', cliente: 'Clínica Central', estado: 'Cancelado', monto: 800 },
  { id: '7', fecha: '2026-10-22', categoria: 'Consultoría', cliente: 'Constructora Norte', estado: 'Completado', monto: 3400 },
  { id: '8', fecha: '2026-11-04', categoria: 'Desarrollo Web', cliente: 'Retail Colombia', estado: 'Completado', monto: 5100 },
  { id: '9', fecha: '2026-11-11', categoria: 'Licencias', cliente: 'Educación S.A.', estado: 'Pendiente', monto: 1500 },
  { id: '10', fecha: '2026-11-19', categoria: 'Soporte TI', cliente: 'Alimentos del Valle', estado: 'Completado', monto: 1850 },
  { id: '11', fecha: '2026-12-01', categoria: 'Desarrollo Web', cliente: 'Finanzas App', estado: 'Completado', monto: 7300 },
  { id: '12', fecha: '2026-12-08', categoria: 'Consultoría', cliente: 'BPO Medellín', estado: 'Completado', monto: 2900 },
];