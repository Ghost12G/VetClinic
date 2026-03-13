import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetalleAtencion } from './detalle-atencion';

describe('DetalleAtencion', () => {
  let component: DetalleAtencion;
  let fixture: ComponentFixture<DetalleAtencion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DetalleAtencion],
    }).compileComponents();

    fixture = TestBed.createComponent(DetalleAtencion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
