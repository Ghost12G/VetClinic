import { Injectable } from '@angular/core';
import { Mascota } from '../models/mascota';

@Injectable({
  providedIn: 'root'
})
export class MascotaService {

  private mascotas: Mascota[] = [
    {
      id: '1', nombre: 'Max', especie: 'perro', raza: 'Golden Retriever',
      edad: 5, peso: 32, sexo: 'macho', microchip: '981020000123456',
      alergias: 'Pollo, Penicilina',
      dueno: { id: '1', nombre: 'Juan Pérez', telefono: '555-1234', email: 'juan@email.com' }
    },
    {
      id: '2', nombre: 'Bella', especie: 'gato', raza: 'Siamés',
      edad: 3, peso: 4, sexo: 'hembra',
      dueno: { id: '2', nombre: 'María García', telefono: '555-5678', email: 'maria@email.com' }
    },
    {
      id: '3', nombre: 'Luna', especie: 'perro', raza: 'Golden Retriever',
      edad: 3, peso: 28, sexo: 'hembra',
      dueno: { id: '3', nombre: 'Carlos López', telefono: '555-9012', email: 'carlos@email.com' }
    },
    {
      id: '4', nombre: 'Charlie', especie: 'ave', raza: 'Periquito',
      edad: 2, peso: 0.5, sexo: 'macho',
      dueno: { id: '4', nombre: 'Ana Martínez', telefono: '555-3456', email: 'ana@email.com' }
    }
  ];

  // READ
  getMascotas(): Mascota[] {
    return this.mascotas;
  }

  getMascotaById(id: string): Mascota | undefined {
    return this.mascotas.find(m => m.id === id);
  }

  buscarMascotas(termino: string): Mascota[] {
    const t = termino.toLowerCase();
    return this.mascotas.filter(m =>
      m.nombre.toLowerCase().includes(t) ||
      m.raza.toLowerCase().includes(t) ||
      m.dueno.nombre.toLowerCase().includes(t)
    );
  }

  // CREATE
  agregarMascota(mascota: Mascota): void {
    mascota.id = Date.now().toString();
    mascota.dueno.id = Date.now().toString();
    this.mascotas.push(mascota);
  }

  // UPDATE
  actualizarMascota(mascotaActualizada: Mascota): void {
    const index = this.mascotas.findIndex(m => m.id === mascotaActualizada.id);
    if (index !== -1) {
      this.mascotas[index] = { ...mascotaActualizada };
    }
  }

  // DELETE
  eliminarMascota(id: string): void {
    this.mascotas = this.mascotas.filter(m => m.id !== id);
  }
}