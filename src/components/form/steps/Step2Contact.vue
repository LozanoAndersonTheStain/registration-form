<script setup lang="ts">
import { computed, watch } from 'vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import PasswordFields from '@/components/form/partials/PasswordFields.vue'
import type { ContactData } from '@/types'
import { useFormData } from '@/composables'
import { getCountryPhoneCode, validateEmail, validatePhone } from '@/utils'

interface Props {
  modelValue: ContactData
  errors: Record<string, string>
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: ContactData]
}>()

const { formData } = useFormData()

// Función para actualizar campos
const updateField = <K extends keyof ContactData>(field: K, value: ContactData[K]) => {
  emit('update:modelValue', {
    ...props.modelValue,
    [field]: value,
  })
}

// Computed para el código de país basado en el país seleccionado en Step1
const countryPhoneCode = computed(() => {
  if (formData.personal.country) {
    return getCountryPhoneCode(formData.personal.country)
  }
  return ''
})

// Watch para actualizar automáticamente el código de país cuando se selecciona un país
watch(
  countryPhoneCode,
  (newCode) => {
    if (newCode && newCode !== props.modelValue.countryCode) {
      updateField('countryCode', newCode)
    }
  },
  { immediate: true },
)

// Real-time validation computed properties
const isEmailValid = computed(() => {
  if (!props.modelValue.email) return false
  return !validateEmail(props.modelValue.email)
})

const isCountryCodeValid = computed(() => {
  return !!props.modelValue.countryCode
})

const isMobilePhoneValid = computed(() => {
  if (!props.modelValue.mobilePhone) return false
  return !validatePhone(props.modelValue.mobilePhone)
})

const isHomePhoneValid = computed(() => {
  // Campo opcional: si está vacío, es válido. Si tiene valor, validar.
  if (!props.modelValue.homePhone) return true
  return !validatePhone(props.modelValue.homePhone)
})
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="text-center mb-8">
      <div class="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
        <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      </div>
      <h2 class="text-2xl font-bold text-gray-900">Información de Contacto</h2>
      <p class="text-gray-600 mt-2">Proporciona tus datos de contacto y seguridad</p>
    </div>

    <!-- Email -->
    <BaseInput
      :model-value="modelValue.email"
      label="Correo Electrónico"
      type="email"
      placeholder="tu.email@ejemplo.com"
      :error="errors.email"
      :is-valid="isEmailValid"
      :show-validation="true"
      required
      autocomplete="email"
      @update:model-value="updateField('email', $event)"
    />

    <!-- Country Code (readonly, se calcula automáticamente) -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <BaseInput
        :model-value="modelValue.countryCode"
        label="Código de País"
        placeholder="+XX"
        :error="errors.countryCode"
        :is-valid="isCountryCodeValid"
        :show-validation="true"
        :disabled="true"
        required
        autocomplete="tel-country-code"
        @update:model-value="updateField('countryCode', $event)"
      />

      <!-- Mobile Phone -->
      <div class="md:col-span-2">
        <BaseInput
          :model-value="modelValue.mobilePhone"
          label="Teléfono Celular"
          type="tel"
          placeholder="600 123 456"
          :error="errors.mobilePhone"
          :is-valid="isMobilePhoneValid"
          :show-validation="true"
          required
          inputmode="numeric"
          autocomplete="tel-national"
          @update:model-value="updateField('mobilePhone', $event)"
        />
      </div>
    </div>

    <!-- Home Phone -->
    <BaseInput
      :model-value="modelValue.homePhone"
      label="Teléfono Fijo"
      type="tel"
      placeholder="912 345 678 (opcional)"
      :error="errors.homePhone"
      :is-valid="isHomePhoneValid"
      :show-validation="true"
      inputmode="numeric"
      autocomplete="tel-national"
      @update:model-value="updateField('homePhone', $event)"
    />

    <!-- Info sobre código de país -->
    <div v-if="formData.personal.country" class="p-3 bg-blue-50 rounded-lg border border-blue-200">
      <div class="flex gap-2 items-start">
        <svg class="w-5 h-5 text-blue-600 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
          <path
            fill-rule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
            clip-rule="evenodd"
          />
        </svg>
        <p class="text-sm text-blue-900">
          El código de país <strong>{{ countryPhoneCode }}</strong> se estableció automáticamente
          según el país seleccionado.
        </p>
      </div>
    </div>

    <!-- Divider -->
    <div class="relative py-4">
      <div class="absolute inset-0 flex items-center">
        <div class="w-full border-t border-gray-300" />
      </div>
      <div class="relative flex justify-center">
        <span class="bg-white px-4 text-sm text-gray-500 font-medium">
          Configura tu contraseña
        </span>
      </div>
    </div>

    <!-- Password Fields -->
    <PasswordFields
      :password="modelValue.password"
      :confirm-password="modelValue.confirmPassword"
      :password-error="errors.password"
      :confirm-password-error="errors.confirmPassword"
      @update:password="updateField('password', $event)"
      @update:confirm-password="updateField('confirmPassword', $event)"
    />

    <!-- Security Tips -->
    <div class="p-4 bg-blue-50 rounded-lg border border-blue-200">
      <div class="flex gap-3">
        <svg class="w-5 h-5 text-blue-600 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
          <path
            fill-rule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
            clip-rule="evenodd"
          />
        </svg>
        <div class="text-sm text-blue-900">
          <p class="font-semibold mb-1">Consejos de seguridad:</p>
          <ul class="space-y-1 text-xs text-blue-800">
            <li>• Usa una contraseña única que no utilices en otros sitios</li>
            <li>• Combina letras, números y símbolos</li>
            <li>• Evita información personal fácil de adivinar</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
