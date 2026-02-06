<script setup lang="ts">
import { computed } from 'vue'
import ValidationIcon from './ValidationIcon.vue'

interface Props {
  modelValue: string
  label: string
  type?: 'text' | 'email' | 'tel' | 'date' | 'number'
  placeholder?: string
  error?: string
  required?: boolean
  disabled?: boolean
  autocomplete?: string
  maxlength?: string | number
  pattern?: string
  max?: string
  inputmode?: 'text' | 'numeric' | 'tel' | 'email' | 'url'
  isValid?: boolean
  showValidation?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  required: false,
  disabled: false,
  showValidation: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string];
  blur: [];
  focus: [];
  keypress: [event: KeyboardEvent];
}>();

const hasError = computed(() => !!props.error);

const inputClasses = computed(() => [
  'w-full px-4 py-3 rounded-lg border-2 transition-all duration-200',
  'text-gray-900 placeholder-gray-400',
  'focus:outline-none focus:ring-2 focus:ring-offset-2',
  hasError.value
    ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
    : props.showValidation && props.isValid
    ? 'border-green-500 focus:border-green-500 focus:ring-green-500/20'
    : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500/20',
  props.disabled
    ? 'bg-gray-100 cursor-not-allowed opacity-60'
    : 'bg-white hover:border-gray-400'
]);

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.value);
};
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

    <!-- Input Container -->
    <div class="relative">
      <input
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        :autocomplete="autocomplete"
        :maxlength="maxlength"
        :pattern="pattern"
        :max="max"
        :inputmode="inputmode"
        :class="inputClasses"
        @input="handleInput"
        @blur="$emit('blur')"
        @focus="$emit('focus')"
        @keypress="$emit('keypress', $event)"
      />

      <!-- Validation Icon -->
      <div
        v-if="showValidation && modelValue"
        class="absolute top-1/2 -translate-y-1/2"
        :class="type === 'date' ? 'right-12' : 'right-3'"
      >
        <ValidationIcon :is-valid="isValid ?? false" :show="true" />
      </div>
    </div>

    <!-- Error Message -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-1"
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