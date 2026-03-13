import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Cita } from '../../../core/models/cita';
import { CitaService } from '../../../core/services/cita.service';

@Component({
  standalone: false,
  selector: 'app-calendario-citas',
  templateUrl: './calendario-citas.html',
  styleUrls: ['./calendario-citas.css']
})
export class CalendarioCitasComponent implements OnInit {

  citas: Cita[] = [];
  fechaActual: Date = new Date();
  diasDelMes: (number | null)[] = [];

  nombresMeses: string[] = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  constructor(
    private citaService: CitaService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.citas = this.citaService.getCitas();
    this.generarCalendario();
  }

  generarCalendario(): void {
    const año = this.fechaActual.getFullYear();
    const mes = this.fechaActual.getMonth();
    const primerDia = new Date(año, mes, 1).getDay();
    const diasEnMes = new Date(año, mes + 1, 0).getDate();
    this.diasDelMes = [];
    for (let i = 0; i < primerDia; i++) this.diasDelMes.push(null);
    for (let i = 1; i <= diasEnMes; i++) this.diasDelMes.push(i);
  }

  mesAnterior(): void {
    this.fechaActual = new Date(
      this.fechaActual.getFullYear(),
      this.fechaActual.getMonth() - 1, 1
    );
    this.generarCalendario();
  }

  mesSiguiente(): void {
    this.fechaActual = new Date(
      this.fechaActual.getFullYear(),
      this.fechaActual.getMonth() + 1, 1
    );
    this.generarCalendario();
  }

  getCitasDelDia(dia: number | null): Cita[] {
    if (!dia) return [];
    return this.citas.filter(c => {
      const f = new Date(c.fecha);
      return f.getDate() === dia &&
        f.getMonth() === this.fechaActual.getMonth() &&
        f.getFullYear() === this.fechaActual.getFullYear();
    });
  }

  esHoy(dia: number | null): boolean {
    if (!dia) return false;
    const hoy = new Date();
    return dia === hoy.getDate() &&
      this.fechaActual.getMonth() === hoy.getMonth() &&
      this.fechaActual.getFullYear() === hoy.getFullYear();
  }

  getBadgeClass(estado: string): string {
    switch (estado) {
      case 'confirmada': return 'bg-success';
      case 'pendiente': return 'bg-warning text-dark';
      case 'cancelada': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }

  nuevaCita(): void {
    this.router.navigate(['/citas/agendar']);
  }

  verLista(): void {
    this.router.navigate(['/citas/lista']);
  }

  get nombreMesActual(): string {
    return this.nombresMeses[this.fechaActual.getMonth()];
  }
}