import { Injectable } from '@angular/core';
import { Usuario } from '../models/usuario';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private usuarios: Usuario[] = [
    { id: '1', nombre: 'Dr. Admin', email: 'admin@vetclinic.com', password: '123456', rol: 'admin' },
    { id: '2', nombre: 'Dr. Smith', email: 'smith@vetclinic.com', password: '123456', rol: 'veterinario' }
  ];

  login(email: string, password: string): Usuario | null {
    const usuario = this.usuarios.find(u => u.email === email && u.password === password);
    if (usuario) {
      localStorage.setItem('usuario', JSON.stringify(usuario));
      return usuario;
    }
    return null;
  }

  logout(): void {
    localStorage.removeItem('usuario');
  }

  getUsuarioActual(): Usuario | null {
    const data = localStorage.getItem('usuario');
    return data ? JSON.parse(data) : null;
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('usuario');
  }
}