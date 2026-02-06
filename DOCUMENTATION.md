# 📚 Documentación Técnica - Formulario de Registro

## Índice

- [Componentes](#componentes)
- [Composables](#composables)
- [Validadores](#validadores)
- [Servicios](#servicios)
- [Flujo de Datos](#flujo-de-datos)
- [Patrones de Diseño](#patrones-de-diseño)

## Componentes

### FormStepper.vue

**Ruta**: `src/components/form/FormStepper.vue`

**Responsabilidad**: Componente principal que orquesta el flujo del formulario multi-paso.

```vue
<FormStepper @submit-success="handleSubmitSuccess" />
```

**Props**: Ninguna

**Eventos**:

- `submit-success`: Emitido cuando el formulario se envía exitosamente

**Estado Local**:

- `currentStep`: Paso actual (1, 2 o 3)
- `completedSteps`: Array de pasos completados
- `formData`: Datos del formulario (desde composable)

**Métodos Principales**:

- `handleNext()`: Valida el paso actual y avanza
- `handlePrev()`: Retrocede al paso anterior
- `handleSubmit()`: Valida paso 3 y envía el formulario
- `handleGoToStep(stepId)`: Navega a un paso específico (solo si está completado)

### Step1Personal.vue

**Ruta**: `src/components/form/steps/Step1Personal.vue`

**Responsabilidad**: Primer paso del formulario con información personal.

**Props**:

```typescript
interface Props {
  modelValue: PersonalData
  errors: Record<string, string>
}
```

**Campos**:

- Nombre, Segundo Nombre (opcional), Apellidos
- Fecha de Nacimiento, Género
- País, Ciudad (dependiente de país)
- Tipo de Documento, Número de Documento
- Documento Frontal y Posterior (upload)

**Validación en Tiempo Real**:
Cada campo tiene un computed que valida mientras el usuario escribe:

```typescript
const isFirstNameValid = computed(() => {
  if (!props.modelValue.firstName) return false
  return !validateName(props.modelValue.firstName, 'El nombre')
})
```

### Step2Contact.vue

**Ruta**: `src/components/form/steps/Step2Contact.vue`

**Responsabilidad**: Segundo paso con datos de contacto y seguridad.

**Campos**:

- Email
- Código de País (auto-completado y deshabilitado)
- Teléfono Móvil, Teléfono Fijo (opcional)
- Contraseña y Confirmación

**Características Especiales**:

- Watch que actualiza el código de país automáticamente:

```typescript
watch(
  countryPhoneCode,
  (newCode) => {
    if (newCode && newCode !== props.modelValue.countryCode) {
      updateField('countryCode', newCode)
    }
  },
  { immediate: true },
)
```

### Step3Address.vue

**Ruta**: `src/components/form/steps/Step3Address.vue`

**Responsabilidad**: Tercer paso con dirección y términos.

**Campos**:

- Dirección Completa
- Código Postal
- Términos y Condiciones (checkbox)

### BaseInput.vue

**Ruta**: `src/components/ui/BaseInput.vue`

**Componente Reutilizable**: Input con validación visual.

**Props**:

```typescript
interface Props {
  modelValue: string
  label: string
  type?: 'text' | 'email' | 'tel' | 'date' | 'number'
  placeholder?: string
  error?: string
  required?: boolean
  disabled?: boolean
  isValid?: boolean
  showValidation?: boolean
  // ... más props
}
```

**Características**:

- Bordes de colores según estado (rojo=error, verde=válido, azul=focus)
- Icono de validación posicionado dinámicamente
- Soporte para type="date" con espaciado para calendario

### BaseSelect.vue

**Ruta**: `src/components/ui/BaseSelect.vue`

**Componente Reutilizable**: Select con validación visual.

**Props**:

```typescript
interface Props {
  modelValue: string
  label: string
  options: Array<{ value: string; label: string }>
  error?: string
  required?: boolean
  disabled?: boolean
  isValid?: boolean
  showValidation?: boolean
}
```

### ValidationIcon.vue

**Ruta**: `src/components/ui/ValidationIcon.vue`

**Componente Simple**: Muestra check (✓) o X (✗) según validación.

```vue
<ValidationIcon :is-valid="isValid" :show="showValidation" />
```

**Animaciones**: Transiciones de entrada/salida con scale y opacity.

### DocumentUpload.vue

**Ruta**: `src/components/form/partials/DocumentUpload.vue`

**Responsabilidad**: Upload de archivos con drag & drop.

**Características**:

- Drag and drop funcional
- Preview del archivo con nombre truncado
- Validación de tipo y tamaño
- Botón de eliminación
- Estados visuales (normal, dragging, error)

### PasswordFields.vue

**Ruta**: `src/components/form/partials/PasswordFields.vue`

**Responsabilidad**: Campos de contraseña con indicador de fortaleza.

**Características**:

- Indicador de fortaleza (5 niveles)
- Barra de progreso visual
- Lista de requisitos con checks
- Toggle para mostrar/ocultar contraseña
- Validación de coincidencia

**Niveles de Fortaleza**:

```typescript
{ level: 0, label: 'Sin contraseña', color: 'bg-gray-200' }
{ level: 1, label: 'Muy débil', color: 'bg-red-500' }
{ level: 2, label: 'Débil', color: 'bg-orange-500' }
{ level: 3, label: 'Media', color: 'bg-yellow-500' }
{ level: 4, label: 'Fuerte', color: 'bg-green-500' }
{ level: 5, label: 'Muy fuerte', color: 'bg-green-600' }
```

### SuccessModal.vue

**Ruta**: `src/components/ui/SuccessModal.vue`

**Responsabilidad**: Modal de confirmación tras envío exitoso.

**Características**:

- Animación de entrada/salida
- Resumen de datos ingresados
- Botones de acción (Cerrar, Nuevo Registro)
- Formato de fechas en español

## Composables

### useFormData

**Ruta**: `src/composables/useFormData.composable.ts`

**Responsabilidad**: Gestión del estado global del formulario.

```typescript
export const useFormData = () => {
  const resetForm = () => {
    /* ... */
  }
  const getFormData = () => formData
  const updatePersonalData = (data: Partial<FormData['personal']>) => {
    /* ... */
  }
  const updateContactData = (data: Partial<FormData['contact']>) => {
    /* ... */
  }
  const updateAddressData = (data: Partial<FormData['address']>) => {
    /* ... */
  }

  return {
    formData,
    resetForm,
    getFormData,
    updatePersonalData,
    updateContactData,
    updateAddressData,
  }
}
```

**Estado Reactivo**:

```typescript
const formData = reactive<FormData>({
  personal: {
    /* ... */
  },
  contact: {
    /* ... */
  },
  address: {
    /* ... */
  },
})
```

### useFormStepper

**Ruta**: `src/composables/useFormStepper.composable.ts`

**Responsabilidad**: Control de navegación entre pasos.

```typescript
export const useFormStepper = () => {
  const currentStep = ref(1)
  const completedSteps = ref<number[]>([])

  const nextStep = () => {
    /* ... */
  }
  const prevStep = () => {
    /* ... */
  }
  const goToStep = (stepId: number) => {
    /* ... */
  }
  const markStepAsValid = (stepId: number, isValid: boolean) => {
    /* ... */
  }
  const resetStepper = () => {
    /* ... */
  }

  return {
    currentStep,
    steps,
    completedSteps,
    canGoPrev,
    isLastStep,
    nextStep,
    prevStep,
    goToStep,
    markStepAsValid,
    resetStepper,
  }
}
```

### useFormValidation

**Ruta**: `src/composables/useFormValidation.composable.ts`

**Responsabilidad**: Validación centralizada por pasos.

```typescript
export const useFormValidation = (formData: FormData) => {
  const validations = reactive({
    step1: {} as Record<string, string>,
    step2: {} as Record<string, string>,
    step3: {} as Record<string, string>,
  })

  const validateStep1 = (): boolean => {
    /* ... */
  }
  const validateStep2 = (): boolean => {
    /* ... */
  }
  const validateStep3 = (): boolean => {
    /* ... */
  }

  return {
    validations,
    validateStep1,
    validateStep2,
    validateStep3,
  }
}
```

### useCountries

**Ruta**: `src/composables/useCountries.composable.ts`

**Responsabilidad**: Carga de países y ciudades desde API.

```typescript
export const useCountries = () => {
  const countries = ref<Country[]>([])
  const cities = ref<City[]>([])
  const loading = ref(false)
  const isLoadingCities = ref(false)

  const loadCountries = async () => {
    /* ... */
  }
  const loadCities = async (countryCode: string) => {
    /* ... */
  }

  return {
    countries,
    cities,
    loading,
    isLoadingCities,
    loadCountries,
    loadCities,
  }
}
```

## Validadores

Todos los validadores siguen el patrón:

```typescript
export const validateX = (value: string): string | null => {
  // Retorna mensaje de error o null si es válido
}
```

### validateRequired

Valida que un campo no esté vacío.

### validateName

Valida nombres con regex: solo letras y espacios, 2-50 caracteres.

### validateAge

Valida que el usuario tenga al menos 18 años.

### validateEmail

Valida formato de email con regex.

### validatePhone

Valida que el teléfono tenga exactamente 10 dígitos.

### validatePassword

Valida requisitos de complejidad:

- Mínimo 8 caracteres
- 1 mayúscula, 1 minúscula, 1 número, 1 carácter especial

### validatePasswordMatch

Valida que las contraseñas coincidan.

### validateDocument

Valida archivos de documentos (tipo y tamaño).

### validateDocumentNumber

Valida número de documento según tipo (CC/CE/PP).

### validatePostalCode

Valida formato de código postal.

## Servicios

### CountriesService

**Ruta**: `src/services/countries.service.ts`

**API Externa**: `https://restcountries.com/v3.1/all`

```typescript
export const getCountries = async (): Promise<Country[]> => {
  const response = await fetch('https://restcountries.com/v3.1/all')
  const data = await response.json()

  return data
    .map((country: any) => ({
      code: country.cca2,
      name: country.name.common,
      phoneCode: country.idd.root + (country.idd.suffixes?.[0] || ''),
    }))
    .sort((a, b) => a.name.localeCompare(b.name))
}
```

**Mock de Ciudades**: Retorna ciudades predefinidas por país.

## Flujo de Datos

```
┌─────────────────┐
│   RegisterView  │
└────────┬────────┘
         │
    ┌────▼────────┐
    │ FormStepper │◄─────── useFormStepper (navegación)
    └────┬────────┘
         │         ◄─────── useFormData (estado)
         │         ◄─────── useFormValidation (validación)
    ┌────▼────────┐
    │   Steps     │
    │  1│2│3      │
    └─────────────┘
         │
    ┌────▼────────┐
    │ Components  │
    │ (Base*)     │
    └─────────────┘
```

## Patrones de Diseño

### 1. Composition API

Uso de composables para encapsular lógica reutilizable.

### 2. Prop Drilling Controlado

Los pasos reciben props del FormStepper, emiten eventos hacia arriba.

### 3. Single Responsibility

Cada componente tiene una responsabilidad clara.

### 4. DRY (Don't Repeat Yourself)

Componentes reutilizables (BaseInput, BaseSelect, etc.)

### 5. Type Safety

TypeScript con interfaces bien definidas.

### 6. Reactive State Management

Estado reactivo con `reactive()` y `ref()`.

### 7. Validator Pattern

Validadores puros sin efectos secundarios.

### 8. Observer Pattern

Watchers para reaccionar a cambios (ej: código de país).

## Mejores Prácticas

1. **Validación en Tiempo Real**: Feedback inmediato al usuario
2. **Accesibilidad**: Labels, required, autocomplete
3. **UX Optimizada**: Mensajes claros, estados visuales
4. **Performance**: Lazy loading, computed properties
5. **Mantenibilidad**: Código modular y documentado
6. **Type Safety**: TypeScript estricto
7. **Responsive Design**: Mobile-first approach
8. **Error Handling**: Manejo de errores en APIs

---

**Última actualización**: Febrero 2026
