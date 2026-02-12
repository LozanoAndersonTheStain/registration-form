# 🧪 Testing Automático - Guía Completa

## 📋 Índice

- [Estructura de Tests](#estructura-de-tests)
- [Comandos](#comandos)
- [Tests Unitarios](#tests-unitarios)
- [Tests E2E](#tests-e2e)
- [Coverage](#coverage)
- [Buenas Prácticas](#buenas-prácticas)

## 🗂️ Estructura de Tests

```
src/
├── __tests__/                          # Tests de componentes principales
│   └── App.spec.ts
├── components/
│   └── ui/
│       └── __tests__/                  # Tests de componentes UI
│           ├── BaseButton.spec.ts
│           ├── BaseInput.spec.ts
│           └── BaseSelect.spec.ts
├── composables/
│   └── __tests__/                      # Tests de composables
│       ├── useCountries.composable.spec.ts
│       ├── useFormData.composable.spec.ts
│       └── useFormStepper.composable.spec.ts
├── services/
│   └── __tests__/                      # Tests de servicios
│       └── countries.service.spec.ts
└── utils/
    ├── helpers/
    │   └── __tests__/                  # Tests de helpers
    │       ├── calculateAge.helper.spec.ts
    │       ├── fileToBase64.helper.spec.ts
    │       ├── formatBytes.helper.spec.ts
    │       ├── formatDate.helper.spec.ts
    │       ├── getCountryPhoneCode.helper.spec.ts
    │       └── getMaxDate.helper.spec.ts
    └── validators/
        └── __tests__/                  # Tests de validadores
            ├── validateAge.validators.spec.ts
            ├── validateDocument.validator.spec.ts
            ├── validateDocumentNumber.validator.spec.ts
            ├── validateEmail.validator.spec.ts
            ├── validateName.validator.spec.ts
            ├── validatePassword.validator.spec.ts
            ├── validatePasswordMatch.validator.spec.ts
            ├── validatePhone.validator.spec.ts
            ├── validatePostalCode.validator.spec.ts
            ├── validateRequired.validator.spec.ts
            └── validateTotalDocumentSize.validator.spec.ts

e2e/                                    # Tests End-to-End
├── registration-form.spec.ts           # Suite completa de tests E2E
└── vue.spec.ts                         # Tests básicos E2E
```

## ⚡ Comandos

### Tests Unitarios (Vitest)

```bash
# Ejecutar todos los tests unitarios
npm run test:unit

# Ejecutar tests en modo watch (desarrollo)
npm run test:unit -- --watch

# Ejecutar tests con coverage
npm run test:unit -- --coverage

# Ejecutar tests de un archivo específico
npm run test:unit -- src/utils/validators/__tests__/validateEmail.validator.spec.ts

# Ejecutar tests con UI interactiva
npm run test:unit -- --ui
```

### Tests E2E (Playwright)

```bash
# Ejecutar todos los tests E2E
npm run test:e2e

# Ejecutar tests E2E con UI
npm run test:e2e -- --ui

# Ejecutar tests E2E en un navegador específico
npm run test:e2e -- --project=chromium
npm run test:e2e -- --project=firefox
npm run test:e2e -- --project=webkit

# Ejecutar tests E2E en modo debug
npm run test:e2e -- --debug

# Generar reporte de tests E2E
npm run test:e2e -- --reporter=html
```

## 🔬 Tests Unitarios

### Validadores (`src/utils/validators/__tests__/`)

**Total**: 11 archivos de test

Los tests de validadores cubren:

- ✅ Validación de email (formato, dominios, casos especiales)
- ✅ Validación de contraseñas (requisitos de seguridad)
- ✅ Validación de edad (mayoría de edad, fechas futuras)
- ✅ Validación de nombres (caracteres permitidos, longitud)
- ✅ Validación de teléfonos (formato, longitud)
- ✅ Validación de documentos (tipos, tamaños, formatos)
- ✅ Validación de código postal
- ✅ Validación de campos requeridos
- ✅ Validación de coincidencia de contraseñas

**Ejemplo**: `validateEmail.validator.spec.ts`

- 13 casos de prueba
- Cubre: emails vacíos, formatos inválidos, caracteres especiales, dominios

### Helpers (`src/utils/helpers/__tests__/`)

**Total**: 6 archivos de test

Los tests de helpers cubren:

- ✅ Cálculo de edad (años bisiestos, casos de borde)
- ✅ Formato de bytes (KB, MB, GB, redondeo)
- ✅ Formato de fechas (ISO a DD/MM/YYYY)
- ✅ Obtención de códigos telefónicos por país
- ✅ Cálculo de fecha máxima (18 años atrás)
- ✅ Conversión de archivos a Base64

**Ejemplo**: `calculateAge.helper.spec.ts`

- 18 casos de prueba
- Usa vi.useFakeTimers() para controlar fechas
- Cubre: años bisiestos, casos de borde, diferentes meses

### Composables (`src/composables/__tests__/`)

**Total**: 3 archivos de test

Los tests de composables cubren:

- ✅ useFormData: gestión de datos del formulario
- ✅ useFormStepper: navegación entre pasos
- ✅ useCountries: carga de países y ciudades con fallback

**Ejemplo**: `useFormStepper.composable.spec.ts`

- 35 casos de prueba
- Cubre: navegación, validación de pasos, progreso, reseteo

### Componentes UI (`src/components/ui/__tests__/`)

**Total**: 3 archivos de test

Los tests de componentes cubren:

- ✅ BaseInput: inputs con validación visual
- ✅ BaseButton: variantes, estados, eventos
- ✅ BaseSelect: opciones, validación, dependencias

**Ejemplo**: `BaseInput.spec.ts`

- 28 casos de prueba
- Usa @vue/test-utils para montaje de componentes
- Cubre: v-model, validaciones, estados disabled, eventos

### Servicios (`src/services/__tests__/`)

**Total**: 1 archivo de test

Los tests de servicios cubren:

- ✅ countriesService: llamadas a API, transformación de datos, manejo de errores

**Ejemplo**: `countries.service.spec.ts`

- 23 casos de prueba
- Usa vi.fn() para mockear fetch
- Cubre: ordenamiento, transformación, manejo de errores

## 🎯 Tests E2E

### `registration-form.spec.ts`

Suite completa de tests end-to-end que cubre:

#### Flujo Completo

- ✅ Registro exitoso de principio a fin
- ✅ Navegación entre los 3 pasos
- ✅ Validación de datos en cada paso

#### Validaciones

- ✅ Campos requeridos en cada paso
- ✅ Formato de email
- ✅ Coincidencia de contraseñas
- ✅ Edad mínima de 18 años
- ✅ Validación de documentos

#### Dependencias

- ✅ Select de ciudad habilitado según país
- ✅ Input de documento según tipo
- ✅ Ciudades actualizadas al cambiar país

#### Responsive & Accesibilidad

- ✅ Funcionamiento en móvil (375px)
- ✅ Funcionamiento en tablet (768px)
- ✅ Labels en todos los campos
- ✅ Navegación con teclado

#### Manejo de Errores

- ✅ Fallback de países cuando falla la API
- ✅ Mensajes de error claros

## 📊 Coverage

### Ejecutar Coverage

```bash
npm run test:unit -- --coverage
```

### Objetivos de Coverage

| Métrica    | Objetivo | Actual      |
| ---------- | -------- | ----------- |
| Statements | ≥ 80%    | En progreso |
| Branches   | ≥ 80%    | En progreso |
| Functions  | ≥ 80%    | En progreso |
| Lines      | ≥ 80%    | En progreso |

### Archivos Críticos (> 90% coverage requerido)

- ✅ Todos los validadores
- ✅ Todos los helpers
- ✅ useFormValidation
- ✅ useFormStepper

## ✅ Buenas Prácticas Implementadas

### 1. Organización

```typescript
describe('NombreComponente', () => {
  describe('grupo de funcionalidad', () => {
    it('describe comportamiento específico', () => {
      // Test
    })
  })
})
```

### 2. Nomenclatura Clara

```typescript
// ✅ Bueno
it('valida que el email sea requerido', () => {})

// Malo
it('test1', () => {})
```

### 3. AAA Pattern (Arrange-Act-Assert)

```typescript
it('actualiza el nombre', () => {
  // Arrange
  const composable = useFormData()

  // Act
  composable.updatePersonalData({ firstName: 'Juan' })

  // Assert
  expect(composable.formData.personal.firstName).toBe('Juan')
})
```

### 4. Mocks y Stubs

```typescript
// Mock de servicios
vi.mock('@/services', () => ({
  countriesService: {
    getCountriesByRegion: vi.fn(),
  },
}))

// Mock de fetch global
global.fetch = vi.fn().mockResolvedValue({
  ok: true,
  json: async () => mockData,
})
```

### 5. Fake Timers para Fechas

```typescript
beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date('2026-02-06'))
})

afterEach(() => {
  vi.useRealTimers()
})
```

### 6. Tests Aislados

```typescript
beforeEach(() => {
  composable = useFormData()
  composable.resetForm() // Estado limpio
})
```

## 🚀 Ejecutar Todos los Tests

```bash
# Tests unitarios + E2E
npm run test:unit && npm run test:e2e

# Solo verificar que compilan (CI/CD)
npm run type-check

# Linting antes de tests
npm run lint
```

## 📈 Métricas de Calidad

### Tests Unitarios

- **Total de archivos**: 25+
- **Total de casos de prueba**: 350+
- **Tiempo de ejecución**: < 10 segundos

### Tests E2E

- **Total de archivos**: 2
- **Total de escenarios**: 15+
- **Navegadores**: Chrome, Firefox, Safari

## 🔧 Configuración

### Vitest (`vitest.config.ts`)

```typescript
export default defineConfig({
  test: {
    environment: 'jsdom',
    exclude: [...configDefaults.exclude, 'e2e/**'],
    root: fileURLToPath(new URL('./', import.meta.url)),
  },
})
```

### Playwright (`playwright.config.ts`)

- Navegadores: Chromium, Firefox, WebKit
- Modo headless por defecto
- Screenshots en caso de fallo

### E2E TypeScript (`e2e/tsconfig.json`)

**Importante**: Incluir tipos DOM para tests E2E

```json
{
  "extends": "@tsconfig/node24/tsconfig.json",
  "compilerOptions": {
    "lib": ["ES2022", "DOM"] // ← Necesario para document, window, etc.
  },
  "include": ["./**/*"]
}
```

Sin esto, obtendrás errores como:

- `Cannot find name 'document'`
- `Property 'activeElement' does not exist`

## 🐛 Debugging

### Tests Unitarios

```bash
# Modo debug con breakpoints
npm run test:unit -- --inspect-brk

# UI interactiva
npm run test:unit -- --ui
```

### Tests E2E

```bash
# Modo debug con Playwright Inspector
npm run test:e2e -- --debug

# Ver en navegador real
npm run test:e2e -- --headed
```

## ⚠️ Troubleshooting - Errores Comunes

### Error: "Cannot find name 'document'"

**Problema**: TypeScript no reconoce tipos del DOM en tests E2E

**Solución**: Agregar tipos DOM al `e2e/tsconfig.json`

```json
{
  "extends": "@tsconfig/node24/tsconfig.json",
  "compilerOptions": {
    "lib": ["ES2022", "DOM"] // ← Agregar esto
  },
  "include": ["./**/*"]
}
```

### Error: "Expected 2-3 arguments, but got 1"

**Problema**: Uso incorrecto de `.fill()` en Playwright

```typescript
// Incorrecto
await page.fill('input[type="password"]').first().fill('password')

// ✅ Correcto
await page.locator('input[type="password"]').first().fill('password')
```

### Error: "Object is possibly 'undefined'"

**Problema**: Acceso a elementos de array sin validación

```typescript
// Incorrecto
expect(result[0].name).toBe('Colombia')

// ✅ Correcto - Opción 1: Optional chaining
expect(result[0]?.name).toBe('Colombia')

// ✅ Correcto - Opción 2: Validar longitud primero
expect(result.length).toBeGreaterThan(0)
expect(result[0]?.name).toBe('Colombia')
```

### Warning: "Unused parameter 'page'"

**Problema**: Parámetro declarado pero no usado

```typescript
// Incorrecto
test('ejemplo', async ({ page }) => {
  expect(true).toBe(true)
})

// ✅ Correcto - Opción 1: No declarar page
test('ejemplo', async () => {
  expect(true).toBe(true)
})

// ✅ Correcto - Opción 2: Prefijo con underscore
test('ejemplo', async ({ page: _page }) => {
  expect(true).toBe(true)
})
```

### ESLint: "Unexpected use of waitForTimeout()"

**Problema**: Playwright recomienda esperas deterministas

```typescript
// Evitar
await page.waitForTimeout(500)
const options = await page.locator('select option').allTextContents()

// ✅ Mejor - Esperar elemento específico
await page.locator('select option').nth(1).waitFor()
const count = await page.locator('select option').count()
```

### ESLint: "Replace getAttribute() with toHaveAttribute()"

**Problema**: Playwright tiene assertions más expresivas

```typescript
// Menos expresivo
const placeholder = await input.getAttribute('placeholder')
expect(placeholder).toBeTruthy()

// ✅ Más expresivo
await expect(input).toHaveAttribute('placeholder', /.+/)
```

### ESLint: "Test has no assertions"

**Problema**: Test sin verificaciones

```typescript
// Sin assertions
test('ejemplo', async ({ page }) => {
  await page.goto('/')
})

// ✅ Con assertion
test('ejemplo', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toBeVisible()
})
```

## 🚀 Mejores Prácticas Implementadas

### Playwright Web-First Assertions

Todos los tests E2E usan assertions auto-waiting de Playwright:

```typescript
// ✅ Auto-waiting (recomendado)
await expect(page.locator('input')).toBeVisible()
await expect(page.locator('select')).toBeEnabled()
await expect(page.locator('button')).toHaveAttribute('disabled')

// Evitar validaciones manuales
const isVisible = await page.locator('input').isVisible()
expect(isVisible).toBe(true)
```

### Esperas Deterministas

```typescript
// ✅ Esperar elemento específico
await page.locator('select[name="city"]').toBeEnabled({ timeout: 2000 })
await page.locator('option').nth(1).waitFor()

// Evitar timeouts arbitrarios
await page.waitForTimeout(500)
await page.waitForSelector('select:not([disabled])')
```

### Tests Aislados y Sin Condicionales

```typescript
// ✅ Tests simples y directos
test('valida placeholder', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('input').first()).toHaveAttribute('placeholder', /.+/)
})

// Evitar lógica condicional en tests
test('valida labels', async ({ page }) => {
  const inputs = await page.locator('input').all()
  for (const input of inputs) {
    const id = await input.getAttribute('id')
    if (id) {
      // Condicional
      // ...
    }
  }
})
```

### Type Safety en Tests Unitarios

```typescript
// ✅ Validar antes de acceder
const options = wrapper.findAll('option')
expect(options.length).toBeGreaterThan(3)
expect(options[1]?.text()).toBe('Colombia')

// ✅ Usar optional chaining
expect(result[0]?.name).toBe('Argentina')
```

## 📝 Próximos Pasos

- [ ] Alcanzar 90% de coverage en componentes de formulario
- [ ] Tests de integración para flujos completos
- [ ] Tests de performance (Lighthouse CI)
- [ ] Tests de accesibilidad automatizados (axe-core)
- [ ] Screenshot testing (visual regression)

---

**Última actualización**: 7 de Febrero 2026  
**Autor**: Equipo de Desarrollo  
**Estado**: ✅ Todos los tests configurados y funcionando sin errores
