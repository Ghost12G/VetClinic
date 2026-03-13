import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Cita } from '../../../core/models/cita';
import { CitaService } from '../../../core/services/cita.service';

@Component({
  standalone: false,
  selector: 'app-lista-citas',
  templateUrl: './lista-citas.html',
  styleUrls: ['./lista-citas.css']
})
export class ListaCitasComponent implements OnInit {

  citas: Cita[] = [];
  citasFiltradas: Cita[] = [];
  fechaHoy: Date = new Date();

  pasosProceso = [
    { id: 'en_espera',   label: 'En Espera',   icono: 'bi-hourglass'        },
    { id: 'en_atencion', label: 'En Atención',  icono: 'bi-heart-pulse'      },
    { id: 'en_revision', label: 'En Revisión',  icono: 'bi-clipboard2-pulse' },
    { id: 'completada',  label: 'Completada',   icono: 'bi-check-circle'     }
  ];

  constructor(
    private citaService: CitaService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarCitas();
  }

  cargarCitas(): void {
    this.citas = this.citaService.getCitas();
    this.citasFiltradas = this.citas;
  }

  buscar(evento: Event): void {
    const termino = (evento.target as HTMLInputElement).value.toLowerCase();
    this.citasFiltradas = this.citas.filter(c =>
      c.mascotaNombre.toLowerCase().includes(termino) ||
      c.duenNombre.toLowerCase().includes(termino) ||
      c.veterinario.toLowerCase().includes(termino)
    );
  }

  avanzarProceso(id: string): void {
    this.citaService.avanzarEstadoProceso(id);
    this.cargarCitas();
  }

  cancelarCita(id: string): void {
    this.citaService.cancelarCita(id);
    this.cargarCitas();
  }

  eliminarCita(id: string): void {
    if (confirm('¿Eliminar esta cita?')) {
      this.citaService.eliminarCita(id);
      this.cargarCitas();
    }
  }

  nuevaCita(): void {
    this.router.navigate(['/citas/agendar']);
  }

  getEstadoClass(estado: string): string {
    switch (estado) {
      case 'confirmada': return 'badge bg-success';
      case 'pendiente':  return 'badge bg-warning text-dark';
      case 'cancelada':  return 'badge bg-danger';
      default: return 'badge bg-secondary';
    }
  }

  getPasoIndex(estadoProceso: string): number {
    return this.pasosProceso.findIndex(p => p.id === estadoProceso);
  }

  getSiguientePaso(cita: Cita): string {
    const index = this.getPasoIndex(cita.estadoProceso || 'en_espera');
    if (index < this.pasosProceso.length - 1) {
      return this.pasosProceso[index + 1].label;
    }
    return 'Completado';
  }

  esProcesoPendiente(cita: Cita): boolean {
    return cita.estadoProceso !== 'completada' && cita.estado !== 'cancelada';
  }
}