// Clase abstracta - Abstracción
export abstract class Animal {
  constructor(
    public id: string,
    public nombre: string,
    public edad: number,
    public peso: number,
    public sexo: 'macho' | 'hembra'
  ) {}

  // Métodos abstractos - Polimorfismo
  abstract getTipoAnimal(): string;
  abstract getSonido(): string;
  abstract getIcono(): string;

  // Método concreto - Reutilización y Herencia
  getDescripcion(): string {
    return `${this.nombre} es un ${this.getTipoAnimal()} de ${this.edad} años y pesa ${this.peso}kg.`;
  }

  // Encapsulamiento
  getEdadHumana(): number {
    return this.edad * 7;
  }
}

// Herencia - clase hija Perro
export class Perro extends Animal {
  constructor(
    id: string, nombre: string, edad: number,
    peso: number, sexo: 'macho' | 'hembra',
    public raza: string
  ) {
    super(id, nombre, edad, peso, sexo);
  }
  getTipoAnimal(): string { return 'Perro'; }
  getSonido(): string { return 'Guau!'; }
  getIcono(): string { return '🐕'; }
  getInfoRaza(): string { return `${this.nombre} es un ${this.raza}`; }
}

// Herencia - clase hija Gato
export class Gato extends Animal {
  constructor(
    id: string, nombre: string, edad: number,
    peso: number, sexo: 'macho' | 'hembra',
    public esIndoor: boolean
  ) {
    super(id, nombre, edad, peso, sexo);
  }
  getTipoAnimal(): string { return 'Gato'; }
  getSonido(): string { return 'Miau!'; }
  getIcono(): string { return '🐈'; }
  getTipoVida(): string { return this.esIndoor ? 'Interior' : 'Exterior'; }
}

// Herencia - clase hija Ave
export class Ave extends Animal {
  constructor(
    id: string, nombre: string, edad: number,
    peso: number, sexo: 'macho' | 'hembra',
    public puedeVolar: boolean
  ) {
    super(id, nombre, edad, peso, sexo);
  }
  getTipoAnimal(): string { return 'Ave'; }
  getSonido(): string { return 'Pío!'; }
  getIcono(): string { return '🦜'; }
}