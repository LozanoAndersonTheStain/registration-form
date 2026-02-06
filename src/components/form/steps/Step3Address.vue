<script setup lang="ts">
import { computed } from 'vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import type { AddressData } from '@/types'
import { validateRequired, validatePostalCode } from '@/utils'

interface Props {
  modelValue: AddressData
  errors: Record<string, string>
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: AddressData]
}>()

const updateField = <K extends keyof AddressData>(field: K, value: AddressData[K]) => {
  emit('update:modelValue', {
    ...props.modelValue,
    [field]: value,
  })
}

// Real-time validation computed properties
const isAddressValid = computed(() => {
  if (!props.modelValue.address) return false
  return !validateRequired(props.modelValue.address, 'La dirección')
})

const isPostalCodeValid = computed(() => {
  if (!props.modelValue.postalCode) return false
  return !validatePostalCode(props.modelValue.postalCode)
})
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="text-center mb-8">
      <div
        class="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4"
      >
        <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      </div>
      <h2 class="text-2xl font-bold text-gray-900">Dirección</h2>
      <p class="text-gray-600 mt-2">Indica dónde te encuentras ubicado</p>
    </div>

    <!-- Address -->
    <BaseInput
      :model-value="modelValue.address"
      label="Dirección Completa"
      placeholder="Calle, número, piso, puerta..."
      :error="errors.address"
      :is-valid="isAddressValid"
      :show-validation="true"
      required
      autocomplete="street-address"
      @update:model-value="updateField('address', $event)"
    />

    <!-- Postal Code -->
    <BaseInput
      :model-value="modelValue.postalCode"
      label="Código Postal"
      placeholder="28001"
      :error="errors.postalCode"
      :is-valid="isPostalCodeValid"
      :show-validation="true"
      required
      autocomplete="postal-code"
      pattern="[0-9]*"
      maxlength="10"
      @update:model-value="updateField('postalCode', $event)"
    />

    <!-- Divider -->
    <div class="relative py-4">
      <div class="absolute inset-0 flex items-center">
        <div class="w-full border-t border-gray-300" />
      </div>
      <div class="relative flex justify-center">
        <span class="bg-white px-4 text-sm text-gray-500 font-medium">
          Términos y condiciones
        </span>
      </div>
    </div>

    <!-- Terms and Conditions -->
    <div class="space-y-4">
      <div class="flex items-start gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <input
          :id="`terms-${Date.now()}`"
          type="checkbox"
          :checked="modelValue.termsAccepted"
          class="mt-1 w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 cursor-pointer"
          @change="updateField('termsAccepted', ($event.target as HTMLInputElement).checked)"
        />
        <label :for="`terms-${Date.now()}`" class="text-sm text-gray-700 cursor-pointer">
          He leído y acepto los
          <a href="#" class="text-blue-600 hover:text-blue-700 font-semibold underline">
            términos y condiciones
          </a>
          y la
          <a href="#" class="text-blue-600 hover:text-blue-700 font-semibold underline">
            política de privacidad
          </a>
          <span class="text-red-500 ml-1">*</span>
        </label>
      </div>

      <!-- Error for terms -->
      <transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-1"
        enter-to-class="opacity-100 translate-y-0"
      >
        <p v-if="errors.termsAccepted" class="text-sm text-red-600 flex items-center gap-1">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clip-rule="evenodd"
            />
          </svg>
          {{ errors.termsAccepted }}
        </p>
      </transition>
    </div>

    <!-- Info Box -->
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
          <p class="font-semibold mb-1">Protección de datos</p>
          <p class="text-xs text-blue-800">
            Tus datos personales están protegidos según la normativa vigente de protección de datos.
            Nunca compartiremos tu información con terceros sin tu consentimiento.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
