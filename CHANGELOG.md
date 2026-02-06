# Changelog

Todos los cambios notables de este proyecto están documentados en este archivo.

## [1.0.0] - 2026-02-06

### 🎉 Lanzamiento Inicial

Primer release del Formulario de Registro Multi-Paso.

### ✨ Características Implementadas

#### Formulario Multi-Paso

- ✅ Implementación de 3 pasos (Personal, Contacto, Dirección)
- ✅ Barra de progreso visual con estados
- ✅ Navegación inteligente entre pasos
- ✅ Prevención de saltos a pasos no validados
- ✅ Botones de navegación contextuales

#### Paso 1: Información Personal

- ✅ Campos de nombre y apellidos
- ✅ Segundo nombre opcional
- ✅ Fecha de nacimiento con validación de edad (18+)
- ✅ Selector de género
- ✅ País con carga dinámica desde API
- ✅ Ciudad dependiente del país seleccionado
- ✅ Tipo de documento (CC/CE/PP)
- ✅ Número de documento con validación por tipo
- ✅ Upload de documento frontal y posterior
- ✅ Drag & drop para carga de archivos
- ✅ Validación de formato JPG/JPEG
- ✅ Validación de tamaño (2MB por archivo, 10MB total)

#### Paso 2: Contacto y Seguridad

- ✅ Email con validación de formato
- ✅ Código de país auto-completado
- ✅ Teléfono móvil (10 dígitos obligatorios)
- ✅ Teléfono fijo opcional
- ✅ Contraseña con requisitos de complejidad
- ✅ Indicador de fortaleza de contraseña (5 niveles)
- ✅ Lista de requisitos con checks visuales
- ✅ Toggle para mostrar/ocultar contraseña
- ✅ Confirmación de contraseña

#### Paso 3: Dirección

- ✅ Dirección completa
- ✅ Código postal
- ✅ Términos y condiciones (checkbox)

#### Validación en Tiempo Real

- ✅ Validación mientras el usuario escribe
- ✅ Iconos visuales (✓ verde / ✗ rojo)
- ✅ Mensajes de error descriptivos
- ✅ Bordes de colores según estado
- ✅ Validación de campos opcionales

#### UI/UX

- ✅ Diseño responsive (mobile-first)
- ✅ Transiciones y animaciones suaves
- ✅ Modal de éxito tras envío
- ✅ Reseteo completo del formulario
- ✅ Scroll automático al inicio
- ✅ Tooltips en nombres de archivo largos
- ✅ Preview de archivos cargados

#### Arquitectura

- ✅ Vue 3 con Composition API
- ✅ TypeScript con tipado estricto
- ✅ Composables para lógica reutilizable
- ✅ Componentes UI reutilizables
- ✅ Validadores modulares
- ✅ Servicios separados para APIs
- ✅ Helpers y utilidades organizadas

#### Integración con APIs

- ✅ REST Countries API para países
- ✅ Mock de ciudades por país
- ✅ Códigos telefónicos automáticos

### 🐛 Correcciones

#### TypeScript

- ✅ Corregidos errores de compilación en PasswordFields.vue
- ✅ Corregidos errores con valores undefined en Step1Personal.vue
- ✅ Corregidas validaciones de tipos en SuccessModal.vue
- ✅ Agregadas aserciones no-nulas donde corresponde

#### Validaciones

- ✅ Campo de código de país siempre deshabilitado
- ✅ Teléfono requiere exactamente 10 dígitos
- ✅ Segundo nombre opcional correctamente validado
- ✅ Validación de tamaño total de documentos

#### UI/UX

- ✅ Icono de validación no overlapping con calendario en fecha
- ✅ Nombres de archivo largos con truncamiento y tooltip
- ✅ Recarga de ciudades al volver al Paso 1
- ✅ Paso 3 marcado como completado al enviar

### 📦 Dependencias

#### Core

- vue: 3.5.27
- typescript: 5.9.3
- vite: 7.3.1

#### UI

- tailwindcss: 4.1.18
- lucide-vue-next: 0.563.0

#### Router & State

- vue-router: 5.0.1
- pinia: 3.0.4

#### Testing

- vitest: latest
- @playwright/test: 1.58.1
- @vue/test-utils: 2.4.6

#### Dev Tools

- eslint: 9.39.2
- prettier: 3.8.1
- oxlint: 1.42.0

### 🚀 Deploy

- ✅ Desplegado en Vercel
- ✅ URL: https://registration-form-gilt-ten.vercel.app
- ✅ CI/CD automático configurado

### 📚 Documentación

- ✅ README.md completo
- ✅ DOCUMENTATION.md técnica
- ✅ CHANGELOG.md
- ✅ .env.example
- ✅ Comentarios en código

### 🧪 Testing

- ✅ Configuración de Vitest
- ✅ Configuración de Playwright
- ✅ Tests unitarios base
- ✅ Tests E2E base

### ⚡ Performance

- ✅ Build optimizado para producción
- ✅ Code splitting
- ✅ Lazy loading de componentes
- ✅ Computed properties para validaciones
- ✅ Assets minificados

---

## Formato del Changelog

Este changelog sigue el formato de [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/),
y este proyecto adhiere a [Semantic Versioning](https://semver.org/lang/es/).

### Tipos de Cambios

- `✨ Características` - Nuevas funcionalidades
- `🐛 Correcciones` - Corrección de bugs
- `📝 Documentación` - Cambios en documentación
- `♻️ Refactorización` - Cambios de código sin afectar funcionalidad
- `⚡ Performance` - Mejoras de rendimiento
- `🧪 Testing` - Adición o corrección de tests
- `🚀 Deploy` - Cambios relacionados con despliegue
- `➕ Dependencias` - Actualización de dependencias
- `🔧 Configuración` - Cambios en archivos de configuración
