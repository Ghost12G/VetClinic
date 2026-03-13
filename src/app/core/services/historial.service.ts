import { Injectable } from '@angular/core';
import { Historial } from '../models/historial';

@Injectable({
  providedIn: 'root'
})
export class HistorialService {

  private historiales: Historial[] = [
    {
      id: '1', mascotaId: '1', fecha: new Date('2024-01-15'),
      titulo: 'Control Anual y Vacunación',
      diagnostico: 'Mascota en buen estado general. Peso estable.',
      tratamiento: 'Vacuna antirrábica y desparasitación interna.',
      observaciones: 'Próxima vacuna en 12 meses.',
      veterinario: 'Dr. Smith', estado: 'completado',
      medicamentos: [
        { nombre: 'Ivermectina', dosis: '1 comprimido mensual', tipo: 'Antiparasitario' }
      ]
    },
    {
      id: '2', mascotaId: '1', fecha: new Date('2024-04-10'),
      titulo: 'Cojera en pata delantera',
      diagnostico: 'Esguince leve en carpo derecho.',
      tratamiento: 'Reposo por 5 días y antiinflamatorio.',
      observaciones: 'Revisión en 7 días.',
      veterinario: 'Dr. Adams', estado: 'completado',
      medicamentos: [
        { nombre: 'Meloxicam', dosis: '0.5mg/kg cada 24h', tipo: 'Antiinflamatorio' }
      ]
    },
    {
      id: '3', mascotaId: '2', fecha: new Date('2024-03-20'),
      titulo: 'Limpieza Dental',
      diagnostico: 'Acumulación leve de sarro.',
      tratamiento: 'Profilaxis dental bajo anestesia.',
      observaciones: 'Se recomienda cepillado semanal.',
      veterinario: 'Dr. Smith', estado: 'completado',
      medicamentos: []
    },
    {
      id: '4', mascotaId: '3', fecha: new Date('2024-02-05'),
      titulo: 'Consulta General',
      diagnostico: 'Mascota saludable sin observaciones.',
      tratamiento: 'Sin tratamiento requerido.',
      observaciones: 'Control en 6 meses.',
      veterinario: 'Dr. Rodriguez', estado: 'completado',
      medicamentos: []
    }
  ];

  // READ
  getHistoriales(): Historial[] { return this.historiales; }

  getHistorialById(id: string): Historial | undefined {
    return this.historiales.find(h => h.id === id);
  }

  getHistorialByMascota(mascotaId: string): Historial[] {
    return this.historiales.filter(h => h.mascotaId === mascotaId);
  }

  // CREATE
  agregarHistorial(historial: Historial): void {
    historial.id = Date.now().toString();
    this.historiales.push(historial);
  }

  // UPDATE
  actualizarHistorial(historialActualizado: Historial): void {
    const index = this.historiales.findIndex(h => h.id === historialActualizado.id);
    if (index !== -1) {
      this.historiales[index] = { ...historialActualizado };
    }
  }

  // DELETE
  eliminarHistorial(id: string): void {
    this.historiales = this.historiales.filter(h => h.id !== id);
  }
}