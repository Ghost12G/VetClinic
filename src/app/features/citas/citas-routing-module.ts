import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CalendarioCitasComponent } from './calendario-citas/calendario-citas';
import { AgendarCitaComponent } from './agendar-cita/agendar-cita';
import { ListaCitasComponent } from './lista-citas/lista-citas';

const routes: Routes = [
  { path: '', component: CalendarioCitasComponent },
  { path: 'agendar', component: AgendarCitaComponent },
  { path: 'lista', component: ListaCitasComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CitasRoutingModule { }