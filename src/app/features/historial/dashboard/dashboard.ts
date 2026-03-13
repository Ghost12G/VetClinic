import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Cita } from '../../../core/models/cita';
import { CitaService } from '../../../core/services/cita.service';
import { MascotaService } from '../../../core/services/mascota.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  standalone: false,
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {

  citasHoy: number = 0;
  mascotasRegistradas: number = 0;
  citasPendientes: number = 0;
  citasRecientes: Cita[] = [];
  nombreUsuario: string = '';

  constructor(
    private citaService: CitaService,
    private mascotaService: MascotaService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.citasHoy = this.citaService.getCitasHoy();
    this.mascotasRegistradas = this.mascotaService.getMascotas().length;
    this.citasPendientes = this.citaService.getCitasPendientes();
    this.citasRecientes = this.citaService.getCitas().slice(0, 5);
    const usuario = this.authService.getUsuarioActual();
    this.nombreUsuario = usuario ? usuario.nombre : 'Usuario';
  }

  cerrarSesion(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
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