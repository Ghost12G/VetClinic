import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  standalone: false,
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  loginForm: FormGroup;
  errorMensaje: string = '';
  mostrarPassword: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  get email() { return this.loginForm.get('email'); }
  get password() { return this.loginForm.get('password'); }

  onSubmit(): void {
    if (this.loginForm.valid) {
      const usuario = this.authService.login(
        this.loginForm.value.email,
        this.loginForm.value.password
      );
      if (usuario) {
        this.router.navigate(['/dashboard']);
      } else {
        this.errorMensaje = 'Correo o contraseña incorrectos';
      }
    } else {
      this.loginForm.markAllAsTouched();
    }
  }

  togglePassword(): void {
    this.mostrarPassword = !this.mostrarPassword;
  }
}