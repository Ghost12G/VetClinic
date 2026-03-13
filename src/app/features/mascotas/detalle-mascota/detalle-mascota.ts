import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Mascota } from '../../../core/models/mascota';
import { Cita } from '../../../core/models/cita';
import { MascotaService } from '../../../core/services/mascota.service';
import { CitaService } from '../../../core/services/cita.service';

@Component({
  standalone: false,
  selector: 'app-detalle-mascota',
  templateUrl: './detalle-mascota.html',
  styleUrls: ['./detalle-mascota.css']
})
export class DetalleMascotaComponent implements OnInit {

  mascota: Mascota | undefined;
  citas: Cita[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private mascotaService: MascotaService,
    private citaService: CitaService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.mascota = this.mascotaService.getMascotaById(id);
      this.citas = this.citaService.getCitasByMascota(id);
    }
  }

  verHistorial(): void {
    this.router.navigate(['/historial/mascota', this.mascota?.id]);
  }

  agendarCita(): void {
    this.router.navigate(['/citas/agendar']);
  }

  volver(): void {
    this.router.navigate(['/mascotas']);
  }

  getEspecieIcon(especie: string): string {
    switch (especie) {
      case 'perro': return '🐕';
      case 'gato': return '🐈';
      case 'ave': return '🦜';
      case 'roedor': return '🐹';
      case 'reptil': return '🦎';
      default: return '🐾';
    }
  }

  getEstadoClass(estado: string): string {
    switch (estado) {
      case 'confirmada': return 'badge bg-success';
      case 'pendiente': return 'badge bg-warning text-dark';
      case 'cancelada': return 'badge bg-danger';
      default: return 'badge bg-secondary';
    }
  }
}