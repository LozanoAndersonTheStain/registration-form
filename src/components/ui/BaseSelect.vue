<script setup lang="ts">
import { computed } from 'vue'
import ValidationIcon from './ValidationIcon.vue'

interface Option {
  value: string
  label: string
}

interface Props {
  modelValue: string
  label: string
  options: Option[]
  placeholder?: string
  error?: string
  required?: boolean
  disabled?: boolean
  isValid?: boolean
  showValidation?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Seleccionar...',
  required: false,
  disabled: false,
  showValidation: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  change: [value: string]
}>()

const hasError = computed(() => !!props.error)

const selectClasses = computed(() => [
  'w-full px-4 py-3 pr-10 rounded-lg border-2 transition-all duration-200',
  'text-gray-900 appearance-none cursor-pointer',
  'focus:outline-none focus:ring-2 focus:ring-offset-2',
  hasError.value
    ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
    : props.showValidation && props.isValid
      ? 'border-green-500 focus:border-green-500 focus:ring-green-500/20'
      : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500/20',
  props.disabled ? 'bg-gray-100 cursor-not-allowed opacity-60' : 'bg-white hover:border-gray-400',
])

const handleChange = (event: Event) => {
  const target = event.target as HTMLSelectElement
  const value = target.value
  emit('update:modelValue', value)
  emit('change', value)
}
</script>

<template>
  <div class="w-full">
    <!-- Label -->
    <label
      class="block text-sm font-semibold text-gray-700 mb-2"
      :class="{ 'text-red-600': hasError }"
    >
      {{ label }}
      <span v-if="required" class="text-red-500 ml-1">*</span>
    </label>

    <!-- Select Container -->
    <div class="relative">
      <select
        :value="modelValue"
        :disabled="disabled"
        :required="required"
        :class="selectClasses"
        @change="handleChange"
      >
        <option value="" disabled hidden>{{ placeholder }}</option>
        <option v-for="option in options" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>

      <!-- Dropdown Arrow & Validation Icon -->
      <div
        class="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center gap-2"
      >
        <!-- Validation Icon -->
        <div v-if="showValidation && modelValue" class="pointer-events-auto">
          <ValidationIcon :is-valid="isValid ?? false" :show="true" />
        </div>

        <!-- Dropdown Arrow -->
        <svg
          class="w-5 h-5 transition-colors"
          :class="hasError ? 'text-red-500' : 'text-gray-400'"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </div>

    <!-- Error Message -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-1"
    >
      <p v-if="error" class="mt-2 text-sm text-red-600 flex items-center gap-1">
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path
            fill-rule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
            clip-rule="evenodd"
          />
        </svg>
        {{ error }}
      </p>
    </transition>
  </div>
</template>
