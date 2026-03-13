import { Directive, Input, OnChanges, ElementRef } from '@angular/core';

@Directive({
  selector: '[appResaltarCita]'
})
export class ResaltarCitaDirective implements OnChanges {

  @Input('appResaltarCita') estado: string = '';

  constructor(private el: ElementRef) {}

  ngOnChanges(): void {
    switch (this.estado) {
      case 'confirmada':
        this.el.nativeElement.style.borderLeft = '4px solid #198754';
        this.el.nativeElement.style.backgroundColor = '#f0fff4';
        break;
      case 'pendiente':
        this.el.nativeElement.style.borderLeft = '4px solid #ffc107';
        this.el.nativeElement.style.backgroundColor = '#fffdf0';
        break;
      case 'cancelada':
        this.el.nativeElement.style.borderLeft = '4px solid #dc3545';
        this.el.nativeElement.style.backgroundColor = '#fff5f5';
        break;
    }
  }
}