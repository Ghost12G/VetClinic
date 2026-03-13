import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EstadoCitaPipe } from './pipes/estado-cita-pipe';
import { FormatoFechaPipe } from './pipes/formato-fecha-pipe';
import { ResaltarCitaDirective } from './directives/resaltar-cita';

@NgModule({
  imports: [
    CommonModule,
    EstadoCitaPipe,
    FormatoFechaPipe,
    ResaltarCitaDirective
  ],
  exports: [
    CommonModule,
    EstadoCitaPipe,
    FormatoFechaPipe,
    ResaltarCitaDirective
  ]
})
export class SharedModule { }