export type EstadoCita = 'confirmada' | 'pendiente' | 'cancelada';
export type EstadoProceso = 'en_espera' | 'en_atencion' | 'en_revision' | 'completada';

export interface Cita {
  id: string;
  mascotaId: string;
  mascotaNombre: string;
  duenNombre: string;
  veterinario: string;
  fecha: Date;
  hora: string;
  motivo: string;
  estado: EstadoCita;
  servicio?: string;
  costo?: number;
  pagoRealizado?: boolean;
  estadoProceso?: EstadoProceso;
}