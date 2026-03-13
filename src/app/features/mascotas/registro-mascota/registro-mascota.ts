import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MascotaService } from '../../../core/services/mascota.service';
import { Mascota } from '../../../core/models/mascota';

@Component({
  standalone: false,
  selector: 'app-registro-mascota',
  templateUrl: './registro-mascota.html',
  styleUrls: ['./registro-mascota.css']
})
export class RegistroMascotaComponent {

  registroForm: FormGroup;
  guardado: boolean = false;

  constructor(
    private fb: FormBuilder,
    private mascotaService: MascotaService,
    private router: Router
  ) {
    this.registroForm = this.fb.group({
      duenNombre: ['', [Validators.required]],
      duenTelefono: ['', [Validators.required]],
      duenEmail: ['', [Validators.required, Validators.email]],
      nombre: ['', [Validators.required]],
      especie: ['', [Validators.required]],
      raza: [''],
      edad: ['', [Validators.required, Validators.min(0)]],
      peso: ['', [Validators.required, Validators.min(0)]],
      sexo: ['', [Validators.required]],
      alergias: [''],
      microchip: ['']
    });
  }

  get duenNombre() { return this.registroForm.get('duenNombre'); }
  get duenTelefono() { return this.registroForm.get('duenTelefono'); }
  get duenEmail() { return this.registroForm.get('duenEmail'); }
  get nombre() { return this.registroForm.get('nombre'); }
  get especie() { return this.registroForm.get('especie'); }
  get edad() { return this.registroForm.get('edad'); }
  get peso() { return this.registroForm.get('peso'); }
  get sexo() { return this.registroForm.get('sexo'); }

  onSubmit(): void {
    if (this.registroForm.valid) {
      const nuevaMascota: Mascota = {
        id: '',
        nombre: this.registroForm.value.nombre,
        especie: this.registroForm.value.especie,
        raza: this.registroForm.value.raza,
        edad: this.registroForm.value.edad,
        peso: this.registroForm.value.peso,
        sexo: this.registroForm.value.sexo,
        alergias: this.registroForm.value.alergias,
        microchip: this.registroForm.value.microchip,
        dueno: {
          id: '',
          nombre: this.registroForm.value.duenNombre,
          telefono: this.registroForm.value.duenTelefono,
          email: this.registroForm.value.duenEmail
        }
      };
      this.mascotaService.agregarMascota(nuevaMascota);
      this.guardado = true;
      setTimeout(() => this.router.navigate(['/mascotas']), 1500);
    } else {
      this.registroForm.markAllAsTouched();
    }
  }

  cancelar(): void {
    this.router.navigate(['/mascotas']);
  }
}