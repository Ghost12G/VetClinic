import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MascotasRoutingModule } from './mascotas-routing-module';
import { ListaMascotasComponent } from './lista-mascotas/lista-mascotas';
import { RegistroMascotaComponent } from './registro-mascota/registro-mascota';
import { DetalleMascotaComponent } from './detalle-mascota/detalle-mascota';
import { SharedModule } from '../../shared/shared-module';

@NgModule({
  declarations: [
    ListaMascotasComponent,
    RegistroMascotaComponent,
    DetalleMascotaComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MascotasRoutingModule,
    SharedModule
  ]
})
export class MascotasModule { }