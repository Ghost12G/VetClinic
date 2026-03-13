import { Injectable } from '@angular/core';
import { Cita, EstadoProceso } from '../models/cita';

@Injectable({
  providedIn: 'root'
})
export class CitaService {

  private citas: Cita[] = [
    {
      id: '1', mascotaId: '1', mascotaNombre: 'Max', duenNombre: 'Juan Pérez',
      veterinario: 'Dr. Smith', fecha: new Date(), hora: '09:00 AM',
      motivo: 'Control anual', estado: 'confirmada',
      servicio: 'Consulta General', costo: 50,
      pagoRealizado: true, estadoProceso: 'en_espera'
    },
    {
      id: '2', mascotaId: '2', mascotaNombre: 'Bella', duenNombre: 'María García',
      veterinario: 'Dr. Adams', fecha: new Date(), hora: '10:00 AM',
      motivo: 'Vacunación anual', estado: 'pendiente',
      servicio: 'Vacunación', costo: 80,
      pagoRealizado: false, estadoProceso: 'en_espera'
    },
    {
      id: '3', mascotaId: '3', mascotaNombre: 'Luna', duenNombre: 'Carlos López',
      veterinario: 'Dr. Smith', fecha: new Date(), hora: '11:00 AM',
      motivo: 'Limpieza dental', estado: 'confirmada',
      servicio: 'Limpieza Dental', costo: 120,
      pagoRealizado: true, estadoProceso: 'en_atencion'
    },
    {
      id: '4', mascotaId: '4', mascotaNombre: 'Charlie', duenNombre: 'Ana Martínez',
      veterinario: 'Dr. Rodriguez', fecha: new Date(), hora: '02:00 PM',
      motivo: 'Desparasitación', estado: 'cancelada',
      servicio: 'Desparasitación', costo: 40,
      pagoRealizado: false, estadoProceso: 'en_espera'
    }
  ];

  // READ
  getCitas(): Cita[] { return this.citas; }

  getCitaById(id: string): Cita | undefined {
    return this.citas.find(c => c.id === id);
  }

  getCitasByMascota(mascotaId: string): Cita[] {
    return this.citas.filter(c => c.mascotaId === mascotaId);
  }

  getCitasByFecha(fecha: Date): Cita[] {
    return this.citas.filter(c =>
      new Date(c.fecha).toDateString() === fecha.toDateString()
    );
  }

  getCitasHoy(): number {
    return this.getCitasByFecha(new Date()).length;
  }

  getCitasPendientes(): number {
    return this.citas.filter(c => c.estado === 'pendiente').length;
  }

  // CREATE
  agregarCita(cita: Cita): void {
    cita.id = Date.now().toString();
    cita.estadoProceso = 'en_espera';
    this.citas.push(cita);
  }

  // UPDATE
  actualizarCita(citaActualizada: Cita): void {
    const index = this.citas.findIndex(c => c.id === citaActualizada.id);
    if (index !== -1) {
      this.citas[index] = { ...citaActualizada };
    }
  }

  cancelarCita(id: string): void {
    const cita = this.citas.find(c => c.id === id);
    if (cita) cita.estado = 'cancelada';
  }

  avanzarEstadoProceso(id: string): void {
    const cita = this.citas.find(c => c.id === id);
    if (!cita) return;
    const pasos: EstadoProceso[] = ['en_espera', 'en_atencion', 'en_revision', 'completada'];
    const index = pasos.indexOf(cita.estadoProceso || 'en_espera');
    if (index < pasos.length - 1) {
      cita.estadoProceso = pasos[index + 1];
      if (cita.estadoProceso === 'completada') cita.estado = 'confirmada';
    }
  }

  // DELETE
  eliminarCita(id: string): void {
    this.citas = this.citas.filter(c => c.id !== id);
  }

  verificarConflicto(fecha: Date, hora: string, veterinario: string, excludeId?: string): boolean {
    return this.citas.some(c =>
      c.id !== excludeId &&
      new Date(c.fecha).toDateString() === new Date(fecha).toDateString() &&
      c.hora === hora &&
      c.veterinario === veterinario &&
      c.estado !== 'cancelada'
    );
  }
}