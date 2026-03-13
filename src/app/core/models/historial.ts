export interface Medicamento {
  nombre: string;
  dosis: string;
  tipo: string;
}

export interface Historial {
  id: string;
  mascotaId: string;
  fecha: Date;
  titulo: string;
  diagnostico: string;
  tratamiento: string;
  observaciones: string;
  veterinario: string;
  estado: 'completado' | 'archivado';
  medicamentos?: Medicamento[];
}