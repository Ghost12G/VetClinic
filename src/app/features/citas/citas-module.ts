import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CitasRoutingModule } from './citas-routing-module';
import { CalendarioCitasComponent } from './calendario-citas/calendario-citas';
import { AgendarCitaComponent } from './agendar-cita/agendar-cita';
import { ListaCitasComponent } from './lista-citas/lista-citas';
import { SharedModule } from '../../shared/shared-module';

@NgModule({
  declarations: [
    CalendarioCitasComponent,
    AgendarCitaComponent,
    ListaCitasComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    CitasRoutingModule,
    SharedModule
  ]
})
export class CitasModule { }