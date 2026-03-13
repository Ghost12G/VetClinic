import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'auth/login', pathMatch: 'full' },
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth-module').then(m => m.AuthModule)
  },
  {
    path: 'dashboard',
    loadChildren: () => import('./features/historial/historial-module').then(m => m.HistorialModule)
  },
  {
    path: 'mascotas',
    loadChildren: () => import('./features/mascotas/mascotas-module').then(m => m.MascotasModule)
  },
  {
    path: 'citas',
    loadChildren: () => import('./features/citas/citas-module').then(m => m.CitasModule)
  },
  {
    path: 'historial',
    loadChildren: () => import('./features/historial/historial-module').then(m => m.HistorialModule)
  },
  { path: '**', redirectTo: 'auth/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }