<script setup lang="ts">
import { ref, computed } from 'vue'

interface Props {
  password: string
  confirmPassword: string
  passwordError?: string
  confirmPasswordError?: string
}

const props = defineProps<Props>()

const showPassword = ref(false)
const showConfirmPassword = ref(false)

interface PasswordStrength {
  level: number
  label: string
  color: string
}

const PASSWORD_LEVELS: readonly PasswordStrength[] = [
  { level: 0, label: 'Sin contraseña', color: 'bg-gray-200' },
  { level: 1, label: 'Muy débil', color: 'bg-red-500' },
  { level: 2, label: 'Débil', color: 'bg-orange-500' },
  { level: 3, label: 'Media', color: 'bg-yellow-500' },
  { level: 4, label: 'Fuerte', color: 'bg-green-500' },
  { level: 5, label: 'Muy fuerte', color: 'bg-green-600' },
] as const

const passwordStrength = computed(() => {
  const { password } = props

  if (!password) return PASSWORD_LEVELS[0]

  let strength = 0
  if (password.length >= 8) strength++
  if (/[A-Z]/.test(password)) strength++
  if (/[a-z]/.test(password)) strength++
  if (/[0-9]/.test(password)) strength++
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++

  return PASSWORD_LEVELS[strength] ?? PASSWORD_LEVELS[0]
})

const passwordRequirements = computed(() => [
  { met: props.password.length >= 8, text: 'Mínimo 8 caracteres' },
  { met: /[A-Z]/.test(props.password), text: 'Una letra mayúscula' },
  { met: /[a-z]/.test(props.password), text: 'Una letra minúscula' },
  { met: /[0-9]/.test(props.password), text: 'Un número' },
  { met: /[!@#$%^&*(),.?":{}|<>]/.test(props.password), text: 'Un carácter especial' },
])
</script>

<template>
  <div class="space-y-6">
    <!-- Password Field -->
    <div class="relative">
      <label class="block text-sm font-semibold text-gray-700 mb-2">
        Contraseña
        <span class="text-red-500 ml-1">*</span>
      </label>

      <div class="relative">
        <input
          :type="showPassword ? 'text' : 'password'"
          :value="password"
          placeholder="Ingresa tu contraseña"
          class="w-full px-4 py-3 pr-12 rounded-lg border-2 transition-all duration-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2"
          :class="[
            passwordError
              ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
              : password && passwordStrength!.level >= 4
                ? 'border-green-500 focus:border-green-500 focus:ring-green-500/20'
                : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500/20 hover:border-gray-400',
          ]"
          @input="$emit('update:password', ($event.target as HTMLInputElement).value)"
        />

        <!-- Check Icon for valid password -->
        <div
          v-if="password && passwordStrength!.level >= 4"
          class="absolute right-12 top-1/2 -translate-y-1/2 text-green-500"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clip-rule="evenodd"
            />
          </svg>
        </div>

        <!-- Toggle Visibility Button -->
        <button
          type="button"
          class="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-500 hover:text-gray-700 transition-colors"
          @click="showPassword = !showPassword"
        >
          <svg
            v-if="showPassword"
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
            />
          </svg>
          <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
            />
          </svg>
        </button>
      </div>

      <!-- Password Strength Indicator -->
      <div v-if="password" class="mt-3">
        <div class="flex gap-1 mb-2">
          <div
            v-for="i in 5"
            :key="i"
            class="h-1 flex-1 rounded-full transition-all duration-300"
            :class="i <= passwordStrength!.level ? passwordStrength!.color : 'bg-gray-200'"
          />
        </div>
        <p
          class="text-xs font-medium"
          :class="`text-${passwordStrength!.color.replace('bg-', '')}`"
        >
          {{ passwordStrength!.label }}
        </p>
      </div>

      <!-- Requirements Checklist -->
      <div v-if="password" class="mt-3 space-y-1">
        <div
          v-for="(req, index) in passwordRequirements"
          :key="index"
          class="flex items-center gap-2 text-xs transition-colors"
          :class="req.met ? 'text-green-600' : 'text-gray-500'"
        >
          <svg class="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path
              v-if="req.met"
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clip-rule="evenodd"
            />
            <path
              v-else
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clip-rule="evenodd"
            />
          </svg>
          {{ req.text }}
        </div>
      </div>

      <!-- Error Message -->
      <transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-1"
        enter-to-class="opacity-100 translate-y-0"
      >
        <p v-if="passwordError" class="mt-2 text-sm text-red-600 flex items-center gap-1">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clip-rule="evenodd"
            />
          </svg>
          {{ passwordError }}
        </p>
      </transition>
    </div>

    <!-- Confirm Password Field -->
    <div class="relative">
      <label class="block text-sm font-semibold text-gray-700 mb-2">
        Confirmar Contraseña
        <span class="text-red-500 ml-1">*</span>
      </label>

      <div class="relative">
        <input
          :type="showConfirmPassword ? 'text' : 'password'"
          :value="confirmPassword"
          placeholder="Repite tu contraseña"
          class="w-full px-4 py-3 pr-12 rounded-lg border-2 transition-all duration-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2"
          :class="[
            confirmPasswordError
              ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
              : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500/20 hover:border-gray-400',
          ]"
          @input="$emit('update:confirmPassword', ($event.target as HTMLInputElement).value)"
        />

        <!-- Toggle Visibility Button -->
        <button
          type="button"
          class="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-500 hover:text-gray-700 transition-colors"
          @click="showConfirmPassword = !showConfirmPassword"
        >
          <svg
            v-if="showConfirmPassword"
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
            />
          </svg>
          <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
            />
          </svg>
        </button>

        <!-- Check/X Icon -->
        <div
          v-if="confirmPassword && password"
          class="absolute right-12 top-1/2 -translate-y-1/2"
          :class="password === confirmPassword ? 'text-green-500' : 'text-red-500'"
        >
          <svg
            v-if="password === confirmPassword"
            class="w-5 h-5"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clip-rule="evenodd"
            />
          </svg>
          <svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clip-rule="evenodd"
            />
          </svg>
        </div>
      </div>

      <!-- Error Message -->
      <transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-1"
        enter-to-class="opacity-100 translate-y-0"
      >
        <p v-if="confirmPasswordError" class="mt-2 text-sm text-red-600 flex items-center gap-1">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clip-rule="evenodd"
            />
          </svg>
          {{ confirmPasswordError }}
        </p>
      </transition>
    </div>
  </div>
</template>
