import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard';
import { HistorialMascotaComponent } from './historial-mascota/historial-mascota';
import { DetalleAtencionComponent } from './detalle-atencion/detalle-atencion';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'mascota/:id', component: HistorialMascotaComponent },
  { path: 'detalle/:id', component: DetalleAtencionComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HistorialRoutingModule { }