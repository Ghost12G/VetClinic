import { Injectable } from '@angular/core';
import { Animal, Perro, Gato, Ave } from '../models/animal';

@Injectable({
  providedIn: 'root'
})
export class AnimalService {

  // Polimorfismo - diferentes tipos bajo la misma clase base
  private animales: Animal[] = [
    new Perro('1', 'Max', 5, 32, 'macho', 'Golden Retriever'),
    new Gato('2', 'Bella', 3, 4, 'hembra', true),
    new Perro('3', 'Luna', 3, 28, 'hembra', 'Golden Retriever'),
    new Ave('4', 'Charlie', 2, 0.5, 'macho', true)
  ];

  // Encapsulamiento - acceso controlado a los datos
  getAnimales(): Animal[] { return this.animales; }
  getPerros(): Perro[] { return this.animales.filter(a => a instanceof Perro) as Perro[]; }
  getGatos(): Gato[] { return this.animales.filter(a => a instanceof Gato) as Gato[]; }
  getAves(): Ave[] { return this.animales.filter(a => a instanceof Ave) as Ave[]; }

  // Polimorfismo en acción
  getDescripcion(animal: Animal): string { return animal.getDescripcion(); }
  getSonido(animal: Animal): string { return animal.getSonido(); }
  getIcono(animal: Animal): string { return animal.getIcono(); }

  // CREATE
  agregarAnimal(animal: Animal): void { this.animales.push(animal); }

  // DELETE
  eliminarAnimal(id: string): void {
    this.animales = this.animales.filter(a => a.id !== id);
  }

  // READ
  buscarAnimal(id: string): Animal | undefined {
    return this.animales.find(a => a.id === id);
  }
}