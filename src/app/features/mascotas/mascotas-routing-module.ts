import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListaMascotasComponent } from './lista-mascotas/lista-mascotas';
import { RegistroMascotaComponent } from './registro-mascota/registro-mascota';
import { DetalleMascotaComponent } from './detalle-mascota/detalle-mascota';

const routes: Routes = [
  { path: '', component: ListaMascotasComponent },
  { path: 'registro', component: RegistroMascotaComponent },
  { path: 'detalle/:id', component: DetalleMascotaComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MascotasRoutingModule { }