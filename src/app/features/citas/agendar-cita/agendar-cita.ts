import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CitaService } from '../../../core/services/cita.service';
import { MascotaService } from '../../../core/services/mascota.service';
import { Mascota } from '../../../core/models/mascota';
import { Cita } from '../../../core/models/cita';

@Component({
  standalone: false,
  selector: 'app-agendar-cita',
  templateUrl: './agendar-cita.html',
  styleUrls: ['./agendar-cita.css']
})
export class AgendarCitaComponent implements OnInit {

  agendarForm: FormGroup;
  mascotas: Mascota[] = [];
  conflictoHorario: boolean = false;
  guardado: boolean = false;

  servicios: { nombre: string, costo: number }[] = [
    { nombre: 'Consulta General', costo: 50 },
    { nombre: 'Vacunación', costo: 80 },
    { nombre: 'Baño y Peluquería', costo: 60 },
    { nombre: 'Cirugía', costo: 300 },
    { nombre: 'Limpieza Dental', costo: 120 },
    { nombre: 'Desparasitación', costo: 40 }
  ];

  veterinarios: string[] = [
    'Dr. Smith', 'Dr. Davis', 'Dr. Rodriguez', 'Dr. Adams'
  ];

  horasDisponibles: string[] = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  costoServicio: number = 0;

  constructor(
    private fb: FormBuilder,
    private citaService: CitaService,
    private mascotaService: MascotaService,
    private router: Router
  ) {
    this.agendarForm = this.fb.group({
      mascotaId: ['', [Validators.required]],
      veterinario: ['', [Validators.required]],
      fecha: ['', [Validators.required]],
      hora: ['', [Validators.required]],
      servicio: ['', [Validators.required]],
      motivo: [''],
      pagoRealizado: [false]
    });
  }

  ngOnInit(): void {
    this.mascotas = this.mascotaService.getMascotas();

    this.agendarForm.get('servicio')?.valueChanges.subscribe(nombre => {
      const s = this.servicios.find(s => s.nombre === nombre);
      this.costoServicio = s ? s.costo : 0;
    });

    this.agendarForm.get('fecha')?.valueChanges.subscribe(() => this.verificarConflicto());
    this.agendarForm.get('hora')?.valueChanges.subscribe(() => this.verificarConflicto());
    this.agendarForm.get('veterinario')?.valueChanges.subscribe(() => this.verificarConflicto());
  }

  verificarConflicto(): void {
    const { fecha, hora, veterinario } = this.agendarForm.value;
    if (!fecha || !hora || !veterinario) return;
    this.conflictoHorario = this.citaService.verificarConflicto(
      new Date(fecha), hora, veterinario
    );
  }

  get mascotaId() { return this.agendarForm.get('mascotaId'); }
  get veterinario() { return this.agendarForm.get('veterinario'); }
  get fecha() { return this.agendarForm.get('fecha'); }
  get hora() { return this.agendarForm.get('hora'); }
  get servicio() { return this.agendarForm.get('servicio'); }

  onSubmit(): void {
    if (this.agendarForm.valid && !this.conflictoHorario) {
      const mascota = this.mascotaService.getMascotaById(this.agendarForm.value.mascotaId);
      const nuevaCita: Cita = {
        id: '',
        mascotaId: this.agendarForm.value.mascotaId,
        mascotaNombre: mascota?.nombre || '',
        duenNombre: mascota?.dueno.nombre || '',
        veterinario: this.agendarForm.value.veterinario,
        fecha: new Date(this.agendarForm.value.fecha),
        hora: this.agendarForm.value.hora,
        motivo: this.agendarForm.value.motivo || this.agendarForm.value.servicio,
        estado: 'pendiente',
        servicio: this.agendarForm.value.servicio,
        costo: this.costoServicio,
        pagoRealizado: this.agendarForm.value.pagoRealizado,
        estadoProceso: 'en_espera'
      };
      this.citaService.agregarCita(nuevaCita);
      this.guardado = true;
      setTimeout(() => this.router.navigate(['/citas/lista']), 1500);
    } else {
      this.agendarForm.markAllAsTouched();
    }
  }

  cancelar(): void {
    this.router.navigate(['/citas']);
  }
}