# 🐾 VetClinic — Sistema de Gestión Veterinaria

> Proyecto grupal desarrollado con **Angular 21** + **Bootstrap 5** para la gestión integral de una clínica veterinaria.

---

## 📋 Descripción

VetClinic es una aplicación web Single Page Application (SPA) que permite gestionar mascotas, citas médicas e historiales clínicos de una clínica veterinaria. Fue construida aplicando los principios de la Programación Orientada a Objetos (POO) y la arquitectura modular de Angular.

---


## 🚀 Tecnologías utilizadas

| Tecnología | Versión | Uso |
|------------|---------|-----|
| Angular | 21 | Framework principal |
| TypeScript | 5.x | Lenguaje de programación |
| Bootstrap | 5.x | Estilos y componentes UI |
| Bootstrap Icons | 1.x | Iconografía |
| RxJS | 7.x | Programación reactiva |

---

## 🏗️ Arquitectura del proyecto

El proyecto sigue una arquitectura **modular por features** con lazy loading:

```
src/app/
├── core/
│   ├── models/          # Interfaces y clases TypeScript
│   └── services/        # Servicios con lógica de negocio
├── shared/
│   ├── pipes/           # Pipes personalizados
│   ├── directives/      # Directivas personalizadas
│   └── shared-module.ts
└── features/
    ├── auth/            # Login y autenticación
    ├── mascotas/        # Gestión de mascotas
    ├── citas/           # Gestión de citas
    └── historial/       # Dashboard e historial clínico
```

---

## 🧩 Principios de POO aplicados

### 1. Abstracción
La clase abstracta `Animal` define la estructura base sin implementación concreta:
```typescript
abstract class Animal {
  abstract getTipoAnimal(): string;
  abstract getSonido(): string;
  abstract getIcono(): string;
}
```

### 2. Herencia
Las clases `Perro`, `Gato` y `Ave` extienden de `Animal`:
```typescript
class Perro extends Animal {
  raza: string;
  getTipoAnimal() { return 'Perro'; }
}
```

### 3. Polimorfismo
El `AnimalService` maneja un array de tipo `Animal[]` y llama métodos polimórficos:
```typescript
getDescripcion(animal: Animal): string {
  return `${animal.getTipoAnimal()} - ${animal.getSonido()}`;
}
```

### 4. Encapsulamiento
Los servicios encapsulan los datos con arrays privados y métodos públicos de acceso CRUD.

---

## 🔧 Módulos y componentes

### AuthModule
- `LoginComponent` — Formulario reactivo de autenticación

### MascotasModule
- `ListaMascotasComponent` — Tabla con búsqueda y acciones CRUD
- `RegistroMascotaComponent` — Formulario de registro con validaciones
- `DetalleMascotaComponent` — Perfil completo de la mascota

### CitasModule
- `CalendarioCitasComponent` — Vista mensual de citas
- `AgendarCitaComponent` — Formulario con validación de conflictos de horario
- `ListaCitasComponent` — Lista con stepper de estados del proceso

### HistorialModule
- `DashboardComponent` — Panel principal con KPIs
- `HistorialMascotaComponent` — Timeline de visitas médicas
- `DetalleAtencionComponent` — Diagnóstico, tratamiento y medicamentos

---

## 🎨 Pipes personalizados

| Pipe | Selector | Función |
|------|----------|---------|
| `EstadoCitaPipe` | `estadoCita` | Transforma estados en texto con emoji |
| `FormatoFechaPipe` | `formatoFecha` | Formatea fechas en español (es-PE) |

### Uso en templates:
```html
{{ cita.estado | estadoCita }}
{{ cita.fecha | formatoFecha:'completo' }}
```

---

## 🎯 Directiva personalizada

| Directiva | Selector | Función |
|-----------|----------|---------|
| `ResaltarCitaDirective` | `appResaltarCita` | Aplica color de fondo según el estado de la cita |

### Uso en templates:
```html
<tr [appResaltarCita]="cita.estado">...</tr>
```

---

## 📝 Formularios reactivos

Se usó `ReactiveFormsModule` en todos los formularios con validaciones:

```typescript
this.form = this.fb.group({
  email: ['', [Validators.required, Validators.email]],
  password: ['', [Validators.required, Validators.minLength(6)]]
});
```

---

## ▶️ Instalación y ejecución

```bash
# 1. Clonar el repositorio
git clone https://github.com/usuario/vetclinic.git
cd vetclinic

# 2. Instalar dependencias
npm install

# 3. Ejecutar en modo desarrollo
ng serve

# 4. Abrir en el navegador
# http://localhost:4200
```

---

## 🔐 Credenciales de prueba

| Usuario | Contraseña | Rol |
|---------|-----------|-----|
| admin@vetclinic.com | 123456 | Administrador |
| smith@vetclinic.com | 123456 | Veterinario |


---

## 📄 Licencia

Proyecto académico — IDAT, Cuarto Ciclo, Desarrollo de Interfaces 3 — 2026