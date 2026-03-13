import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'estadoCita'
})
export class EstadoCitaPipe implements PipeTransform {
  transform(estado: string): string {
    switch (estado) {
      case 'confirmada': return '✅ Confirmada';
      case 'pendiente':  return '⏳ Pendiente';
      case 'cancelada':  return '❌ Cancelada';
      default: return estado;
    }
  }
}