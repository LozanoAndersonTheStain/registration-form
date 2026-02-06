<script setup lang="ts">
import { onMounted, ref, watch, computed } from 'vue'
import BaseButton from './BaseButton.vue'
import type { FormData } from '@/types'
import { useCountries } from '@/composables'

interface Props {
  show: boolean
  formData: FormData
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
  'new-registration': []
}>()

const showContent = ref(false)
const { countries } = useCountries()

// Computed properties para formatear datos
const countryName = computed(() => {
  const country = countries.value.find((c) => c.code === props.formData.personal.country)
  return country?.name || props.formData.personal.country
})

const genderLabel = computed(() => {
  const genderMap: Record<string, string> = {
    male: 'Masculino',
    female: 'Femenino',
    other: 'Otro',
  }
  return genderMap[props.formData.personal.gender] || props.formData.personal.gender
})

const documentTypeLabel = computed(() => {
  const docMap: Record<string, string> = {
    cc: 'Cédula de Ciudadanía',
    ce: 'Cédula de Extranjería',
    pp: 'Pasaporte',
  }
  return docMap[props.formData.personal.documentType] || props.formData.personal.documentType
})

const fullName = computed(() => {
  const { firstName, middleName, lastName } = props.formData.personal
  return middleName ? `${firstName} ${middleName} ${lastName}` : `${firstName} ${lastName}`
})

// Watch for show prop changes
watch(
  () => props.show,
  (newVal) => {
    if (newVal) {
      setTimeout(() => {
        showContent.value = true
      }, 300)
    } else {
      showContent.value = false
    }
  },
)

onMounted(() => {
  if (props.show) {
    setTimeout(() => {
      showContent.value = true
    }, 300)
  }
})

const handleClose = () => {
  showContent.value = false
  setTimeout(() => {
    emit('close')
  }, 300)
}

const handleNewRegistration = () => {
  showContent.value = false
  setTimeout(() => {
    emit('new-registration')
  }, 300)
}

const formatDate = (date: string) => {
  // Parsear la fecha en formato YYYY-MM-DD para evitar problemas de zona horaria
  const parts = date.split('-').map(Number)
  const year = parts[0] || 0
  const month = parts[1] || 1
  const day = parts[2] || 1
  const dateObj = new Date(year, month - 1, day)

  return dateObj.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}
</script>

<template>
  <!-- Modal Overlay -->
  <transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="show"
      class="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      @click.self="handleClose"
    >
      <!-- Modal Content -->
      <transition
        enter-active-class="transition duration-300 ease-out delay-100"
        enter-from-class="opacity-0 scale-90"
        enter-to-class="opacity-100 scale-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100 scale-100"
        leave-to-class="opacity-0 scale-90"
      >
        <div
          v-if="showContent"
          class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        >
          <!-- Success Animation -->
          <div class="relative bg-linear-to-br from-green-50 to-emerald-50 p-8 text-center">
            <!-- Confetti Animation -->
            <div class="absolute inset-0 overflow-hidden pointer-events-none">
              <div class="confetti-piece" style="left: 10%; animation-delay: 0s" />
              <div class="confetti-piece" style="left: 30%; animation-delay: 0.2s" />
              <div class="confetti-piece" style="left: 50%; animation-delay: 0.4s" />
              <div class="confetti-piece" style="left: 70%; animation-delay: 0.6s" />
              <div class="confetti-piece" style="left: 90%; animation-delay: 0.8s" />
            </div>

            <!-- Success Icon -->
            <div class="relative inline-flex items-center justify-center">
              <div class="absolute w-32 h-32 bg-green-500/20 rounded-full animate-ping" />
              <div
                class="relative w-24 h-24 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/50"
              >
                <svg
                  class="w-12 h-12 text-white animate-check"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="3"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            </div>

            <h2 class="text-3xl font-bold text-gray-900 mt-6 mb-2">¡Registro Exitoso!</h2>
            <p class="text-gray-600 text-lg">Tu información ha sido guardada correctamente</p>
          </div>

          <!-- Registration Summary -->
          <div class="p-8">
            <div class="space-y-6">
              <!-- Personal Data -->
              <div class="border-b border-gray-200 pb-6">
                <h3 class="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <svg class="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fill-rule="evenodd"
                      d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  Información Personal
                </h3>
                <dl class="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt class="text-gray-600 font-medium">Nombre Completo</dt>
                    <dd class="text-gray-900">{{ fullName }}</dd>
                  </div>
                  <div>
                    <dt class="text-gray-600 font-medium">Fecha de Nacimiento</dt>
                    <dd class="text-gray-900">{{ formatDate(formData.personal.birthDate) }}</dd>
                  </div>
                  <div>
                    <dt class="text-gray-600 font-medium">Género</dt>
                    <dd class="text-gray-900">{{ genderLabel }}</dd>
                  </div>
                  <div>
                    <dt class="text-gray-600 font-medium">Documento</dt>
                    <dd class="text-gray-900">
                      {{ documentTypeLabel }}: {{ formData.personal.documentNumber }}
                    </dd>
                  </div>
                </dl>
              </div>

              <!-- Contact Data -->
              <div class="border-b border-gray-200 pb-6">
                <h3 class="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <svg class="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"
                    />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  Información de Contacto
                </h3>
                <dl class="grid grid-cols-2 gap-4 text-sm">
                  <div class="col-span-2">
                    <dt class="text-gray-600 font-medium">Email</dt>
                    <dd class="text-gray-900 break-all">{{ formData.contact.email }}</dd>
                  </div>
                  <div>
                    <dt class="text-gray-600 font-medium">Teléfono Móvil</dt>
                    <dd class="text-gray-900">
                      {{ formData.contact.countryCode }} {{ formData.contact.mobilePhone }}
                    </dd>
                  </div>
                  <div v-if="formData.contact.homePhone">
                    <dt class="text-gray-600 font-medium">Teléfono Casa</dt>
                    <dd class="text-gray-900">
                      {{ formData.contact.countryCode }} {{ formData.contact.homePhone }}
                    </dd>
                  </div>
                </dl>
              </div>

              <!-- Address Data -->
              <div>
                <h3 class="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <svg class="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fill-rule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  Dirección
                </h3>
                <dl class="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt class="text-gray-600 font-medium">País</dt>
                    <dd class="text-gray-900">{{ countryName }}</dd>
                  </div>
                  <div>
                    <dt class="text-gray-600 font-medium">Ciudad</dt>
                    <dd class="text-gray-900">{{ formData.personal.city }}</dd>
                  </div>
                  <div class="col-span-2">
                    <dt class="text-gray-600 font-medium">Dirección Completa</dt>
                    <dd class="text-gray-900">{{ formData.address.address }}</dd>
                  </div>
                  <div>
                    <dt class="text-gray-600 font-medium">Código Postal</dt>
                    <dd class="text-gray-900">{{ formData.address.postalCode }}</dd>
                  </div>
                </dl>
              </div>
            </div>

            <!-- Info Message -->
            <div class="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div class="flex gap-3">
                <svg
                  class="w-5 h-5 text-blue-600 shrink-0 mt-0.5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fill-rule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                    clip-rule="evenodd"
                  />
                </svg>
                <p class="text-sm text-blue-900">
                  Hemos enviado un correo de confirmación a
                  <strong>{{ formData.contact.email }}</strong
                  >. Por favor, revisa tu bandeja de entrada.
                </p>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="mt-8 flex flex-col sm:flex-row gap-4">
              <BaseButton variant="primary" size="lg" full-width @click="handleClose">
                Cerrar
              </BaseButton>
              <BaseButton variant="outline" size="lg" full-width @click="handleNewRegistration">
                Nuevo Registro
              </BaseButton>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </transition>
</template>

<style scoped>
@keyframes check {
  0% {
    stroke-dasharray: 0, 100;
    stroke-dashoffset: 0;
  }
  100% {
    stroke-dasharray: 100, 100;
    stroke-dashoffset: 0;
  }
}

.animate-check {
  stroke-dasharray: 100;
  stroke-dashoffset: 100;
  animation: check 0.6s ease-out 0.3s forwards;
}

@keyframes confetti-fall {
  0% {
    transform: translateY(-100%) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(100vh) rotate(720deg);
    opacity: 0;
  }
}

.confetti-piece {
  position: absolute;
  width: 10px;
  height: 10px;
  background: linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #f9ca24);
  top: -10px;
  animation: confetti-fall 3s ease-in infinite;
}

.confetti-piece:nth-child(odd) {
  background: linear-gradient(45deg, #764ba2, #667eea, #f093fb);
}
</style>
