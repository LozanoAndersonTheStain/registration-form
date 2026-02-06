<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useFormData, useFormStepper, useFormValidation, useCountries } from '@/composables'
import FormProgress from './FormProgress.vue'
import Step1Personal from './steps/Step1Personal.vue'
import Step2Contact from './steps/Step2Contact.vue'
import Step3Address from './steps/Step3Address.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const emit = defineEmits<{
  'submit-success': []
}>()

// Composables
const { formData, updatePersonalData, updateContactData, updateAddressData } = useFormData()
const { loadCountries } = useCountries()
const {
  currentStep,
  steps,
  completedSteps,
  canGoPrev,
  isLastStep,
  nextStep,
  prevStep,
  goToStep,
  markStepAsValid,
} = useFormStepper()

// Cargar países al montar el componente
onMounted(async () => {
  await loadCountries()
})

const { validations, validateStep1, validateStep2, validateStep3 } = useFormValidation(formData)

const isSubmitting = computed(() => false) // Para loading state

// Current step errors
const currentErrors = computed(() => {
  switch (currentStep.value) {
    case 1:
      return validations.step1
    case 2:
      return validations.step2
    case 3:
      return validations.step3
    default:
      return {}
  }
})

// Validation handlers
const handleNext = async () => {
  let isValid = false

  switch (currentStep.value) {
    case 1:
      isValid = validateStep1()
      break
    case 2:
      isValid = validateStep2()
      break
    case 3:
      isValid = validateStep3()
      break
  }

  if (isValid) {
    markStepAsValid(currentStep.value, true)
    nextStep()

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } else {
    // Scroll to first error
    setTimeout(() => {
      const firstError = document.querySelector('.text-red-600')
      firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 100)
  }
}

const handlePrevious = () => {
  prevStep()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const handleSubmit = async () => {
  const isValid = validateStep3()

  if (!isValid) {
    // Scroll to first error
    setTimeout(() => {
      const firstError = document.querySelector('.text-red-600')
      firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 100)
    return
  }

  // Marcar el paso 3 como completado antes de enviar
  markStepAsValid(3, true)

  try {
    // Aquí iría la llamada a la API
    console.log('📤 Enviando formulario:', formData)

    // Simular llamada API
    await new Promise((resolve) => setTimeout(resolve, 1500))

    emit('submit-success')
  } catch (error) {
    console.error('Error al enviar formulario:', error)
    // Aquí podrías mostrar un mensaje de error
  }
}

const handleGoToStep = (step: number) => {
  // Solo permite ir a pasos anteriores o completados
  if (step <= currentStep.value) {
    goToStep(step)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

// Handlers para actualización de datos
const handlePersonalDataUpdate = (data: typeof formData.personal) => {
  updatePersonalData(data)
}

const handleContactDataUpdate = (data: typeof formData.contact) => {
  updateContactData(data)
}

const handleAddressDataUpdate = (data: typeof formData.address) => {
  updateAddressData(data)
}
</script>

<template>
  <div class="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-4xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold text-gray-900 mb-2">Formulario de Registro</h1>
        <p class="text-lg text-gray-600">Completa tu información en 3 sencillos pasos</p>
      </div>

      <!-- Form Card -->
      <div class="bg-white rounded-2xl shadow-xl overflow-hidden">
        <!-- Progress Bar -->
        <div class="p-8 bg-linear-to-r from-blue-50 to-indigo-50">
          <FormProgress
            :current-step="currentStep"
            :total-steps="steps.length"
            :steps="steps"
            :completed-steps="completedSteps"
            @go-to-step="handleGoToStep"
          />
        </div>

        <!-- Form Content -->
        <div class="p-8 md:p-12">
          <form @submit.prevent="isLastStep ? handleSubmit() : handleNext()">
            <!-- Step 1: Personal Data -->
            <transition
              mode="out-in"
              enter-active-class="transition duration-300 ease-out"
              enter-from-class="opacity-0 translate-x-4"
              enter-to-class="opacity-100 translate-x-0"
              leave-active-class="transition duration-200 ease-in"
              leave-from-class="opacity-100 translate-x-0"
              leave-to-class="opacity-0 -translate-x-4"
            >
              <Step1Personal
                v-if="currentStep === 1"
                :model-value="formData.personal"
                :errors="currentErrors"
                @update:model-value="handlePersonalDataUpdate"
              />

              <!-- Step 2: Contact Data -->
              <Step2Contact
                v-else-if="currentStep === 2"
                :model-value="formData.contact"
                :errors="currentErrors"
                @update:model-value="handleContactDataUpdate"
              />

              <!-- Step 3: Address -->
              <Step3Address
                v-else-if="currentStep === 3"
                :model-value="formData.address"
                :errors="currentErrors"
                @update:model-value="handleAddressDataUpdate"
              />
            </transition>

            <!-- Navigation Buttons -->
            <div class="mt-12 flex flex-col sm:flex-row gap-4 justify-between items-center">
              <!-- Previous Button -->
              <BaseButton
                v-if="!isLastStep || canGoPrev"
                variant="outline"
                size="lg"
                :disabled="!canGoPrev"
                type="button"
                class="w-full sm:w-auto order-2 sm:order-1"
                @click="handlePrevious"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Anterior
              </BaseButton>

              <!-- Spacer for alignment when only one button -->
              <div v-else class="hidden sm:block" />

              <!-- Next/Submit Button -->
              <BaseButton
                variant="primary"
                size="lg"
                type="submit"
                :loading="isSubmitting"
                class="w-full sm:w-auto order-1 sm:order-2"
              >
                <template v-if="isLastStep">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Enviar Registro
                </template>
                <template v-else>
                  Siguiente
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </template>
              </BaseButton>
            </div>

            <!-- Step Counter (Mobile) -->
            <div class="mt-6 text-center text-sm text-gray-500 sm:hidden">
              Paso {{ currentStep }} de {{ steps.length }}
            </div>
          </form>
        </div>
      </div>

      <!-- Security Badge -->
      <div class="mt-8 flex items-center justify-center gap-2 text-sm text-gray-600">
        <svg class="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
          <path
            fill-rule="evenodd"
            d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clip-rule="evenodd"
          />
        </svg>
        <span class="font-medium">Conexión segura y cifrada</span>
      </div>
    </div>
  </div>
</template>
