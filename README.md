# 📝 Formulario de Registro Multi-Paso

![Vue.js](https://img.shields.io/badge/Vue.js-3.5.27-4FC08D?style=for-the-badge&logo=vue.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.18-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.3.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)

Aplicación web de formulario de registro multi-paso desarrollada con **Vue 3**, **TypeScript** y **Tailwind CSS**. Implementa validación en tiempo real, carga dinámica de datos, y una experiencia de usuario optimizada tanto en desktop como en dispositivos móviles.

## 🌐 Demo en Vivo

🔗 **[https://registration-form-gilt-ten.vercel.app](https://registration-form-gilt-ten.vercel.app)**

Desplegado en **Vercel** de manera manual por ahora.

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Tecnologías](#-tecnologías)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Instalación](#-instalación)
- [Scripts Disponibles](#-scripts-disponibles)
- [Validaciones Implementadas](#-validaciones-implementadas)
- [Arquitectura](#-arquitectura)
- [Diseño Responsive](#-diseño-responsive)
- [Testing](#-testing)

## ✨ Características

### 🎯 Funcionalidades Principales

- ✅ **Formulario Multi-Paso (3 pasos)**
  - Paso 1: Información Personal
  - Paso 2: Contacto y Seguridad
  - Paso 3: Dirección y Términos

- ✅ **Validación en Tiempo Real**
  - Iconos visuales (✓ verde / ✗ rojo) para cada campo
  - Mensajes de error descriptivos
  - Validación mientras el usuario escribe

- ✅ **Carga Dinámica de Datos**
  - Países desde API externa (REST Countries)
  - Ciudades dependientes del país seleccionado
  - Auto-completado de código telefónico por país

- ✅ **Upload de Documentos**
  - Drag & drop para carga de archivos
  - Preview de archivos con nombre truncado
  - Validación de formato (JPG/JPEG) y tamaño (2MB por archivo)
  - Límite de tamaño total (10MB)

- ✅ **Indicador de Fortaleza de Contraseña**
  - 5 niveles de seguridad
  - Visualización con barra de progreso
  - Lista de requisitos con checks visuales
  - Toggle para mostrar/ocultar contraseña

- ✅ **Navegación Inteligente**
  - Prevención de saltos a pasos futuros sin validar
  - Navegación hacia atrás permitida
  - Barra de progreso visual con estados (completado/actual/pendiente)

- ✅ **UX Optimizada**
  - Diseño responsive (mobile-first)
  - Transiciones y animaciones suaves
  - Modal de éxito tras el envío
  - Reseteo completo del formulario
  - Scroll automático al inicio

## 🛠 Tecnologías

### Core

- **Vue 3.5.27** - Framework progresivo con Composition API
- **TypeScript 5.9.3** - Superset de JavaScript con tipado estático
- **Vite 7.3.1** - Build tool de nueva generación

### Estilos

- **Tailwind CSS 4.1.18** - Framework CSS utility-first
- **PostCSS 8.5.6** - Procesador de CSS
- **Autoprefixer 10.4.24** - Autoprefixer para CSS

### Estado y Routing

- **Pinia 3.0.4** - Store management oficial de Vue
- **Vue Router 5.0.1** - Router oficial de Vue

### Testing

- **Vitest** - Framework de testing unitario
- **Playwright 1.58.1** - Testing end-to-end
- **@vue/test-utils 2.4.6** - Utilidades de testing para Vue

### Calidad de Código

- **ESLint 9.39.2** - Linter de JavaScript/TypeScript
- **Prettier 3.8.1** - Formateador de código
- **Oxlint 1.42.0** - Linter rápido

### Iconos

- **Lucide Vue Next 0.563.0** - Biblioteca de iconos

## 📁 Estructura del Proyecto

```
registration-form/
├── public/                      # Archivos estáticos
├── src/
│   ├── assets/                  # Recursos (CSS global)
│   │   └── main.css
│   ├── components/              # Componentes Vue
│   │   ├── form/
│   │   │   ├── FormProgress.vue        # Barra de progreso
│   │   │   ├── FormStepper.vue         # Componente principal del formulario
│   │   │   ├── partials/
│   │   │   │   ├── DocumentUpload.vue  # Upload de documentos
│   │   │   │   └── PasswordFields.vue  # Campos de contraseña
│   │   │   └── steps/
│   │   │       ├── Step1Personal.vue    # Paso 1: Info Personal
│   │   │       ├── Step2Contact.vue     # Paso 2: Contacto
│   │   │       └── Step3Address.vue     # Paso 3: Dirección
│   │   └── ui/
│   │       ├── BaseButton.vue           # Botón reutilizable
│   │       ├── BaseInput.vue            # Input reutilizable
│   │       ├── BaseSelect.vue           # Select reutilizable
│   │       ├── SuccessModal.vue         # Modal de éxito
│   │       └── ValidationIcon.vue       # Icono de validación
│   ├── composables/             # Lógica reutilizable (Composition API)
│   │   ├── index.ts
│   │   ├── useCountries.composable.ts   # Carga de países/ciudades
│   │   ├── useFormData.composable.ts    # Estado del formulario
│   │   ├── useFormStepper.composable.ts # Navegación entre pasos
│   │   └── useFormValidation.composable.ts # Validación por pasos
│   ├── router/                  # Configuración de Vue Router
│   │   └── index.ts
│   ├── services/                # Servicios de API
│   │   ├── countries.service.ts         # API de países/ciudades
│   │   └── index.ts
│   ├── stores/                  # Stores de Pinia
│   │   └── counter.ts
│   ├── types/                   # Definiciones de TypeScript
│   │   ├── index.ts
│   │   └── interfaces/
│   │       ├── addressData.interface.ts
│   │       ├── city.interface.ts
│   │       ├── contactData.interface.ts
│   │       ├── country.interface.ts
│   │       ├── fieldValidation.interface.ts
│   │       ├── formData.interface.ts
│   │       ├── formStep.interface.ts
│   │       ├── personalData.interface.ts
│   │       ├── validationError.interface.ts
│   │       └── validationResult.interface.ts
│   ├── utils/                   # Utilidades y helpers
│   │   ├── index.ts
│   │   ├── constants/
│   │   │   ├── documentsTypes.constants.ts
│   │   │   ├── formSteps-constants.ts
│   │   │   ├── genderOprtion.constants.ts
│   │   │   └── regex.constants.ts
│   │   ├── helpers/
│   │   │   ├── calculateAge.helper.ts
│   │   │   ├── fileToBase64.helper.ts
│   │   │   ├── formatBytes.helper.ts
│   │   │   ├── formatDate.helper.ts
│   │   │   ├── formatFileSize.helper.ts
│   │   │   ├── getCountryPhoneCode.helper.ts
│   │   │   └── getMaxDate.helper.ts
│   │   └── validators/
│   │       ├── validateAge.validators.ts
│   │       ├── validateDocument.validator.ts
│   │       ├── validateDocumentNumber.validator.ts
│   │       ├── validateDocuments.validator.ts
│   │       ├── validateEmail.validator.ts
│   │       ├── validateName.validator.ts
│   │       ├── validatePassword.validator.ts
│   │       ├── validatePasswordMatch.validator.ts
│   │       ├── validatePhone.validator.ts
│   │       ├── validatePostalCode.validator.ts
│   │       ├── validateRequired.validator.ts
│   │       └── validateTotalDocumentSize.validator.ts
│   ├── views/                   # Vistas principales
│   │   └── RegisterView.vue
│   ├── App.vue
│   └── main.ts
├── e2e/                         # Tests end-to-end
├── .gitignore
├── eslint.config.ts
├── index.html
├── package.json
├── playwright.config.ts
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

## 🚀 Instalación

### Prerrequisitos

- **Node.js** >= 18.x
- **npm** >= 9.x (o yarn/pnpm)

### Pasos

1. **Clonar el repositorio**

   ```bash
   git clone https://github.com/LozanoAndersonTheStain/registration-form.git
   cd registration-form
   ```

2. **Instalar dependencias**

   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**

   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:5173
   ```

## 📜 Scripts Disponibles

| Comando              | Descripción                                     |
| -------------------- | ----------------------------------------------- |
| `npm run dev`        | Inicia el servidor de desarrollo con hot-reload |
| `npm run build`      | Compila y minifica para producción              |
| `npm run preview`    | Preview de la build de producción               |
| `npm run type-check` | Verifica tipos con TypeScript                   |
| `npm run lint`       | Ejecuta linters (oxlint + eslint)               |
| `npm run format`     | Formatea el código con Prettier                 |
| `npm run test:unit`  | Ejecuta tests unitarios                         |
| `npm run test:e2e`   | Ejecuta tests end-to-end                        |

## ✅ Validaciones Implementadas

### Paso 1: Información Personal

| Campo                   | Validaciones                                                                                                   |
| ----------------------- | -------------------------------------------------------------------------------------------------------------- |
| **Nombre**              | Requerido, solo letras y espacios, 2-50 caracteres                                                             |
| **Segundo Nombre**      | Opcional, solo letras y espacios, 2-50 caracteres                                                              |
| **Apellidos**           | Requerido, solo letras y espacios, 2-50 caracteres                                                             |
| **Fecha de Nacimiento** | Requerido, edad mínima 18 años                                                                                 |
| **Género**              | Requerido                                                                                                      |
| **País**                | Requerido                                                                                                      |
| **Ciudad**              | Requerido, dependiente del país                                                                                |
| **Tipo de Documento**   | Requerido (CC/CE/PP)                                                                                           |
| **Número de Documento** | Requerido, validación según tipo:<br>• CC: 7-10 dígitos<br>• CE: 7-15 alfanuméricos<br>• PP: 6-9 alfanuméricos |
| **Documento Frontal**   | Requerido, JPG/JPEG, máx 2MB                                                                                   |
| **Documento Posterior** | Requerido, JPG/JPEG, máx 2MB                                                                                   |

### Paso 2: Contacto y Seguridad

| Campo                    | Validaciones                                                                                                             |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| **Email**                | Requerido, formato válido                                                                                                |
| **Código de País**       | Auto-completado, deshabilitado                                                                                           |
| **Teléfono Móvil**       | Requerido, exactamente 10 dígitos                                                                                        |
| **Teléfono Fijo**        | Opcional, 10 dígitos si se ingresa                                                                                       |
| **Contraseña**           | Requerido, requisitos:<br>• Mínimo 8 caracteres<br>• 1 mayúscula<br>• 1 minúscula<br>• 1 número<br>• 1 carácter especial |
| **Confirmar Contraseña** | Requerido, debe coincidir                                                                                                |

### Paso 3: Dirección

| Campo                      | Validaciones              |
| -------------------------- | ------------------------- |
| **Dirección Completa**     | Requerido                 |
| **Código Postal**          | Requerido, formato válido |
| **Términos y Condiciones** | Requerido (checkbox)      |

## 🏗 Arquitectura

### Composables (Composition API)

El proyecto utiliza el patrón **Composables** para encapsular lógica reutilizable:

- **`useFormData`**: Gestión del estado global del formulario
- **`useFormStepper`**: Control de navegación entre pasos
- **`useFormValidation`**: Validación centralizada por pasos
- **`useCountries`**: Carga de países y ciudades desde API

### Componentes Reutilizables

- **BaseInput**: Input con validación y estados visuales
- **BaseSelect**: Select con validación y opciones dinámicas
- **BaseButton**: Botón con variantes y tamaños
- **ValidationIcon**: Icono de check/X con transiciones

### Separación de Responsabilidades

- **Components**: Vista y presentación
- **Composables**: Lógica de negocio
- **Services**: Comunicación con APIs
- **Validators**: Reglas de validación puras
- **Helpers**: Funciones utilitarias
- **Types**: Interfaces y tipos de TypeScript

## 📱 Diseño Responsive

El proyecto implementa un diseño **mobile-first** con los siguientes breakpoints:

| Breakpoint | Ancho    | Aplicación                   |
| ---------- | -------- | ---------------------------- |
| **Base**   | < 640px  | Móviles                      |
| **sm:**    | ≥ 640px  | Tablets pequeñas             |
| **md:**    | ≥ 768px  | Tablets y pantallas medianas |
| **lg:**    | ≥ 1024px | Laptops y desktops           |

### Adaptaciones Principales

- ✅ Grids de 1 columna en mobile, 2-3 columnas en desktop
- ✅ Botones de ancho completo en mobile, auto en desktop
- ✅ Padding y espaciado adaptables
- ✅ Navegación optimizada para touch
- ✅ Modal y componentes adaptados a pantalla

## 🧪 Testing

El proyecto cuenta con una **suite completa de tests automáticos** con más de **350+ casos de prueba** que cubren:

- ✅ **25+ archivos de tests unitarios** (Vitest + Vue Test Utils)
- ✅ **Tests E2E completos** (Playwright)
- ✅ **Validadores** (11 archivos)
- ✅ **Helpers** (6 archivos)
- ✅ **Composables** (3 archivos)
- ✅ **Componentes UI** (3 archivos)
- ✅ **Servicios** (1 archivo)

### 📚 Documentación de Testing

- **[TESTING-GUIDE.md](TESTING-GUIDE.md)** - Guía completa de testing automático
  - Estructura de tests
  - Comandos y configuración
  - Mejores prácticas implementadas
  - Troubleshooting de errores comunes
- **[TESTING.md](TESTING.md)** - Casos de prueba manuales
  - Validaciones por paso
  - Casos de uso detallados

### Tests Unitarios (Vitest)

```bash
# Ejecutar todos los tests
npm run test:unit

# Modo watch (desarrollo)
npm run test:unit -- --watch

# Ver coverage
npm run test:unit -- --coverage

# UI interactiva
npm run test:unit -- --ui
```

### Tests E2E (Playwright)

```bash
# Instalar navegadores (primera vez)
npx playwright install

# Ejecutar tests
npm run test:e2e

# Modo debug con Playwright Inspector
npm run test:e2e -- --debug

# Solo Chrome
npm run test:e2e -- --project=chromium
```

## 🚢 Despliegue

El proyecto está desplegado en **Vercel** con las siguientes configuraciones:

- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`
- **Framework**: Vite

### Deploy Manual

```bash
npm run build
# Los archivos compilados estarán en /dist
```

## 👨‍💻 Desarrollo

### Requerimientos IDE

- **[VS Code](https://code.visualstudio.com/)** (recomendado)
- **[Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar)** (Vue Language Features)
- Deshabilitar Vetur si está instalado

### Vue DevTools

- [Chrome/Edge](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
- [Firefox](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)

## 📄 Licencia

Este proyecto es privado y fue desarrollado como prueba técnica.

---

**Desarrollado con** ❤️ **usando Vue 3 + TypeScript + Tailwind CSS**
