import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Mascota } from '../../../core/models/mascota';
import { Historial } from '../../../core/models/historial';
import { MascotaService } from '../../../core/services/mascota.service';
import { HistorialService } from '../../../core/services/historial.service';

@Component({
  standalone: false,
  selector: 'app-historial-mascota',
  templateUrl: './historial-mascota.html',
  styleUrls: ['./historial-mascota.css']
})
export class HistorialMascotaComponent implements OnInit {

  mascota: Mascota | undefined;
  historiales: Historial[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private mascotaService: MascotaService,
    private historialService: HistorialService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.mascota = this.mascotaService.getMascotaById(id);
      this.historiales = this.historialService.getHistorialByMascota(id);
    }
  }

  verDetalle(id: string): void {
    this.router.navigate(['/historial/detalle', id]);
  }

  volver(): void {
    this.router.navigate(['/mascotas']);
  }

  eliminarHistorial(id: string): void {
    if (confirm('¿Eliminar este registro?')) {
      this.historialService.eliminarHistorial(id);
      this.historiales = this.historialService.getHistorialByMascota(
        this.mascota?.id || ''
      );
    }
  }

  getEspecieIcon(especie: string): string {
    switch (especie) {
      case 'perro': return '🐕';
      case 'gato': return '🐈';
      case 'ave': return '🦜';
      default: return '🐾';
    }
  }

  getBadgeEstado(estado: string): string {
    return estado === 'completado' ? 'badge bg-success' : 'badge bg-secondary';
  }

  getIconoHistorial(titulo: string): string {
    if (titulo.toLowerCase().includes('dental')) return 'bi-tooth';
    if (titulo.toLowerCase().includes('vacu') || titulo.toLowerCase().includes('control')) return 'bi-shield-plus';
    if (titulo.toLowerCase().includes('cojera') || titulo.toLowerCase().includes('lesion')) return 'bi-bandaid';
    return 'bi-clipboard2-pulse';
  }
}