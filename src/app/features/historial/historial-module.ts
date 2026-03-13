import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { HistorialRoutingModule } from './historial-routing-module';
import { DashboardComponent } from './dashboard/dashboard';
import { HistorialMascotaComponent } from './historial-mascota/historial-mascota';
import { DetalleAtencionComponent } from './detalle-atencion/detalle-atencion';
import { SharedModule } from '../../shared/shared-module';

@NgModule({
  declarations: [
    DashboardComponent,
    HistorialMascotaComponent,
    DetalleAtencionComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    HistorialRoutingModule,
    SharedModule
  ]
})
export class HistorialModule { }