# 🧪 Guía de Testing

Esta guía proporciona instrucciones para probar todas las funcionalidades del formulario.

## 🎯 Casos de Prueba Manuales

### Paso 1: Información Personal

#### TC-001: Validación de Nombre

**Objetivo**: Verificar validación de nombre

1. Dejar el campo vacío → ❌ "El nombre es requerido"
2. Ingresar "J" → ❌ "El nombre no es válido"
3. Ingresar "Juan123" → ❌ "El nombre no es válido"
4. Ingresar "Juan Carlos" → ✓ Check verde

**Resultado Esperado**: Solo acepta letras y espacios, 2-50 caracteres

#### TC-002: Segundo Nombre (Opcional)

**Objetivo**: Verificar comportamiento de campo opcional

1. Dejar vacío → ✓ Check verde (campo opcional válido)
2. Ingresar "A" → ❌ "El segundo nombre no es válido"
3. Ingresar "José" → ✓ Check verde

**Resultado Esperado**: Validación solo si hay valor ingresado

#### TC-003: Validación de Edad

**Objetivo**: Verificar restricción de edad mínima

1. Seleccionar fecha de hace 17 años → ❌ "Debes tener al menos 18 años"
2. Seleccionar fecha de hace 18 años → ✓ Check verde
3. Seleccionar fecha futura → ❌ "La fecha no puede ser en el futuro"

**Resultado Esperado**: Solo acepta mayores de 18 años

#### TC-004: Dependencia País-Ciudad

**Objetivo**: Verificar carga dinámica de ciudades

1. No seleccionar país → Ciudad deshabilitada
2. Seleccionar "Colombia" → Ciudad se habilita
3. Verificar que aparezcan ciudades colombianas
4. Cambiar a "México" → Ciudades se actualizan
5. Volver al paso 1 → Ciudad se mantiene

**Resultado Esperado**: Ciudades dependen del país seleccionado

#### TC-005: Número de Documento por Tipo

**Objetivo**: Verificar validación según tipo de documento

**Cédula de Ciudadanía (CC)**:

1. No seleccionar tipo → Número deshabilitado
2. Seleccionar CC → Número habilitado
3. Ingresar "123ABC" → No permite letras
4. Ingresar "123456" → ❌ "Debe tener entre 7 y 10 dígitos"
5. Ingresar "1234567890" → ✓ Check verde

**Cédula de Extranjería (CE)**:

1. Seleccionar CE
2. Ingresar "ABC123XYZ456789012" → ❌ "Debe tener entre 7 y 15 caracteres"
3. Ingresar "AB123456" → ✓ Check verde

**Pasaporte (PP)**:

1. Seleccionar PP
2. Ingresar "AB" → ❌ "Debe tener entre 6 y 9 caracteres"
3. Ingresar "AB123456" → ✓ Check verde

**Resultado Esperado**: Validación específica por tipo

#### TC-006: Upload de Documentos

**Objetivo**: Verificar carga de archivos

**Método 1: Click**

1. Click en área de upload
2. Seleccionar archivo PNG → ❌ "Solo se permiten JPG/JPEG"
3. Seleccionar archivo JPG > 2MB → ❌ "Tamaño máximo 2MB"
4. Seleccionar archivo JPG válido → ✓ Preview visible

**Método 2: Drag & Drop**

1. Arrastrar archivo sobre área → Borde azul
2. Soltar archivo → Preview visible
3. Verificar nombre con tooltip si es largo

**Ambos documentos**

1. Subir frente (1.5MB) y reverso (1.5MB) → ✓ Válido
2. Subir frente (6MB) y reverso (5MB) → ❌ "Tamaño total excede 10MB"

**Resultado Esperado**: Solo JPG/JPEG, 2MB cada uno, 10MB total

#### TC-007: Navegación desde Paso 1

**Objetivo**: Verificar prevención de navegación sin validar

1. Dejar campos vacíos, click "Siguiente" → Mensajes de error
2. Completar solo nombre, click "Siguiente" → Otros errores
3. Completar todo correctamente → Avanza al Paso 2

**Resultado Esperado**: No permite avanzar sin completar todo

### Paso 2: Contacto y Seguridad

#### TC-008: Validación de Email

**Objetivo**: Verificar formato de email

1. Ingresar "correo" → ❌ "El email no es válido"
2. Ingresar "correo@" → ❌ "El email no es válido"
3. Ingresar "correo@dominio" → ❌ "El email no es válido"
4. Ingresar "correo@dominio.com" → ✓ Check verde

**Resultado Esperado**: Solo formato válido de email

#### TC-009: Código de País

**Objetivo**: Verificar auto-completado

1. Verificar que aparece el código del país del Paso 1
2. Intentar editar → Campo deshabilitado
3. Volver al Paso 1 y cambiar país → Código se actualiza

**Resultado Esperado**: Auto-completado y siempre deshabilitado

#### TC-010: Validación de Teléfono Móvil

**Objetivo**: Verificar validación de 10 dígitos

1. Ingresar "123" → ❌ "Debe tener exactamente 10 dígitos"
2. Ingresar "123ABC7890" → ❌ "Solo debe contener números"
3. Ingresar "12345678901" → ❌ "Debe tener exactamente 10 dígitos"
4. Ingresar "3001234567" → ✓ Check verde

**Resultado Esperado**: Exactamente 10 dígitos numéricos

#### TC-011: Teléfono Fijo (Opcional)

**Objetivo**: Verificar comportamiento opcional

1. Dejar vacío → ✓ Check verde (opcional)
2. Ingresar "123" → ❌ "Debe tener exactamente 10 dígitos"
3. Ingresar "6012345678" → ✓ Check verde

**Resultado Esperado**: Opcional pero validado si hay valor

#### TC-012: Indicador de Fortaleza de Contraseña

**Objetivo**: Verificar indicador visual

1. Ingresar "abc" → 🔴 Muy débil (1/5)
2. Ingresar "abcdefgh" → 🟠 Débil (2/5)
3. Ingresar "Abcdefgh" → 🟡 Media (3/5)
4. Ingresar "Abcdefgh1" → 🟢 Fuerte (4/5)
5. Ingresar "Abcdefgh1!" → 🟢 Muy fuerte (5/5)

Verificar que:

- Barra de progreso se llena
- Color cambia según nivel
- Lista de requisitos muestra checks

**Resultado Esperado**: 5 niveles visuales distintos

#### TC-013: Requisitos de Contraseña

**Objetivo**: Verificar validación de requisitos

1. Ingresar "short" → ❌ "Mínimo 8 caracteres"
2. Ingresar "alllowercase" → ❌ "Debe contener una mayúscula"
3. Ingresar "ALLUPPERCASE" → ❌ "Debe contener una minúscula"
4. Ingresar "NoNumbers" → ❌ "Debe contener un número"
5. Ingresar "NoSpecial1" → ❌ "Debe contener un carácter especial"
6. Ingresar "ValidPass1!" → ✓ Check verde

**Resultado Esperado**: Todos los requisitos deben cumplirse

#### TC-014: Toggle Mostrar/Ocultar Contraseña

**Objetivo**: Verificar visibilidad de contraseña

1. Ingresar contraseña → Aparece como "••••••••"
2. Click en ícono de ojo → Se muestra texto plano
3. Click nuevamente → Vuelve a "••••••••"

**Resultado Esperado**: Toggle funciona correctamente

#### TC-015: Confirmación de Contraseña

**Objetivo**: Verificar coincidencia

1. Contraseña: "ValidPass1!", Confirmar: "Different1!" → ❌ "Las contraseñas no coinciden"
2. Contraseña: "ValidPass1!", Confirmar: "ValidPass1!" → ✓ Check verde

**Resultado Esperado**: Deben coincidir exactamente

### Paso 3: Dirección

#### TC-016: Dirección Completa

**Objetivo**: Verificar campo requerido

1. Dejar vacío → ❌ "La dirección es requerida"
2. Ingresar "Calle 123 #45-67" → ✓ Check verde

**Resultado Esperado**: Campo requerido

#### TC-017: Código Postal

**Objetivo**: Verificar formato

1. Ingresar "ABC" → ❌ "El código postal no es válido"
2. Ingresar "12345" → ✓ Check verde (depende de regex configurado)

**Resultado Esperado**: Formato válido de código postal

#### TC-018: Términos y Condiciones

**Objetivo**: Verificar checkbox requerido

1. No marcar checkbox, click "Enviar" → ❌ "Debes aceptar los términos"
2. Marcar checkbox → Sin error
3. Click "Enviar" con todo válido → Modal de éxito

**Resultado Esperado**: Checkbox obligatorio para enviar

### Navegación General

#### TC-019: Navegación hacia Atrás

**Objetivo**: Verificar botón "Anterior"

1. Desde Paso 2, click "Anterior" → Vuelve a Paso 1
2. Verificar que los datos se mantienen
3. Desde Paso 3, click "Anterior" → Vuelve a Paso 2

**Resultado Esperado**: Navegación libre hacia atrás, datos persistentes

#### TC-020: Barra de Progreso

**Objetivo**: Verificar navegación desde barra

1. En Paso 1, click en Paso 2/3 → No navega (no completado)
2. Completar Paso 1, click en Paso 1 desde Paso 2 → Navega
3. Verificar estados visuales (completado/actual/pendiente)

**Resultado Esperado**: Solo navega a pasos completados

#### TC-021: Reseteo Completo

**Objetivo**: Verificar "Nuevo Registro"

1. Completar formulario
2. En modal de éxito, click "Nuevo Registro"
3. Verificar que todos los campos están vacíos
4. Verificar que está en Paso 1
5. Verificar scroll al inicio

**Resultado Esperado**: Todo se resetea correctamente

### Responsive Design

#### TC-022: Vista Mobile (< 640px)

**Objetivo**: Verificar adaptación móvil

1. Cambiar viewport a mobile
2. Verificar layout de 1 columna
3. Verificar botones full-width
4. Verificar que descripciones de pasos están ocultas
5. Verificar indicador "Paso X de 3" visible

**Resultado Esperado**: Diseño optimizado para mobile

#### TC-023: Vista Tablet (640px - 768px)

**Objetivo**: Verificar adaptación tablet

1. Cambiar viewport a tablet
2. Verificar que algunos grids son 2 columnas
3. Verificar botones no full-width

**Resultado Esperado**: Layout intermedio

#### TC-024: Vista Desktop (> 768px)

**Objetivo**: Verificar adaptación desktop

1. Cambiar viewport a desktop
2. Verificar grids de 2-3 columnas
3. Verificar descripciones de pasos visibles
4. Verificar padding amplio

**Resultado Esperado**: Diseño completo

## 🤖 Tests Automatizados

### Iniciar Tests Unitarios

```bash
npm run test:unit
```

### Iniciar Tests E2E

```bash
# Primera vez - instalar navegadores
npx playwright install

# Ejecutar todos los tests
npm run test:e2e

# Solo Chrome
npm run test:e2e -- --project=chromium

# Modo debug
npm run test:e2e -- --debug

# Test específico
npm run test:e2e -- tests/registration.spec.ts
```

## 📊 Checklist Final

Antes de entregar, verificar:

- [ ] Todos los campos validan correctamente
- [ ] Iconos de validación funcionan
- [ ] Navegación entre pasos funciona
- [ ] Upload de archivos funciona
- [ ] Indicador de contraseña funciona
- [ ] Modal de éxito aparece
- [ ] Reseteo funciona
- [ ] Responsive funciona en mobile, tablet, desktop
- [ ] No hay errores en consola
- [ ] Build de producción funciona
- [ ] Deploy en Vercel funciona
- [ ] Documentación está completa

## 🐛 Reporte de Bugs

Si encuentras algún bug, documentar:

1. **Descripción**: Qué sucedió
2. **Pasos para Reproducir**: Cómo replicar el error
3. **Resultado Esperado**: Qué debería suceder
4. **Resultado Actual**: Qué sucedió en realidad
5. **Screenshots**: Si aplica
6. **Navegador/OS**: Chrome 120 / Windows 11
7. **Viewport**: Desktop / Mobile

---

**Última actualización**: Febrero 2026
