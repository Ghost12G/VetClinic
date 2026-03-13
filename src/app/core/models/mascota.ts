export interface Dueno {
  id: string;
  nombre: string;
  telefono: string;
  email: string;
}

export interface Mascota {
  id: string;
  nombre: string;
  especie: 'perro' | 'gato' | 'ave' | 'roedor' | 'reptil' | 'otro';
  raza: string;
  edad: number;
  peso: number;
  sexo: 'macho' | 'hembra';
  foto?: string;
  alergias?: string;
  microchip?: string;
  dueno: Dueno;
}