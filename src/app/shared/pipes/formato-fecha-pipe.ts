import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatoFecha'
})
export class FormatoFechaPipe implements PipeTransform {
  transform(fecha: Date | string, formato: string = 'corto'): string {
    const f = new Date(fecha);
    const opciones: Intl.DateTimeFormatOptions =
      formato === 'completo'
        ? { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
        : formato === 'mes-dia'
        ? { month: 'short', day: 'numeric' }
        : { year: 'numeric', month: 'short', day: 'numeric' };
    return f.toLocaleDateString('es-PE', opciones);
  }
}