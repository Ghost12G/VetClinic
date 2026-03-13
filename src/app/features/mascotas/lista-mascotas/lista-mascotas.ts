import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Mascota } from '../../../core/models/mascota';
import { MascotaService } from '../../../core/services/mascota.service';

@Component({
  standalone: false,
  selector: 'app-lista-mascotas',
  templateUrl: './lista-mascotas.html',
  styleUrls: ['./lista-mascotas.css']
})
export class ListaMascotasComponent implements OnInit {

  mascotas: Mascota[] = [];
  mascotasFiltradas: Mascota[] = [];

  constructor(
    private mascotaService: MascotaService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarMascotas();
  }

  cargarMascotas(): void {
    this.mascotas = this.mascotaService.getMascotas();
    this.mascotasFiltradas = this.mascotas;
  }

  buscar(evento: Event): void {
    const termino = (evento.target as HTMLInputElement).value.toLowerCase();
    this.mascotasFiltradas = this.mascotas.filter(m =>
      m.nombre.toLowerCase().includes(termino) ||
      m.raza.toLowerCase().includes(termino) ||
      m.dueno.nombre.toLowerCase().includes(termino)
    );
  }

  verDetalle(id: string): void {
    this.router.navigate(['/mascotas/detalle', id]);
  }

  eliminar(id: string): void {
    if (confirm('¿Estás seguro de eliminar esta mascota?')) {
      this.mascotaService.eliminarMascota(id);
      this.cargarMascotas();
    }
  }

  registrar(): void {
    this.router.navigate(['/mascotas/registro']);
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
}