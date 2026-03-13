import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Historial } from '../../../core/models/historial';
import { Mascota } from '../../../core/models/mascota';
import { HistorialService } from '../../../core/services/historial.service';
import { MascotaService } from '../../../core/services/mascota.service';

@Component({
  standalone: false,
  selector: 'app-detalle-atencion',
  templateUrl: './detalle-atencion.html',
  styleUrls: ['./detalle-atencion.css']
})
export class DetalleAtencionComponent implements OnInit {

  historial: Historial | undefined;
  mascota: Mascota | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private historialService: HistorialService,
    private mascotaService: MascotaService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.historial = this.historialService.getHistorialById(id);
      if (this.historial) {
        this.mascota = this.mascotaService.getMascotaById(this.historial.mascotaId);
      }
    }
  }

  volver(): void {
    if (this.historial) {
      this.router.navigate(['/historial/mascota', this.historial.mascotaId]);
    } else {
      this.router.navigate(['/dashboard']);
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

  getTipoMedicamentoBadge(tipo: string): string {
    switch (tipo) {
      case 'antibiótico': return 'badge bg-danger';
      case 'antiinflamatorio': return 'badge bg-warning text-dark';
      case 'vacuna': return 'badge bg-success';
      case 'suplemento': return 'badge bg-info text-dark';
      default: return 'badge bg-secondary';
    }
  }
}