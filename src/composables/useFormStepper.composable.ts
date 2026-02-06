import { computed, ref } from 'vue'
import { FORM_STEPS } from '@/utils'

const currentStep = ref(1)

export const useFormStepper = () => {
  const totalSteps = FORM_STEPS.length

  const canGoNext = computed(() => currentStep.value < totalSteps)
  const canGoPrev = computed(() => currentStep.value > 1)
  const isFirstStep = computed(() => currentStep.value === 1)
  const isLastStep = computed(() => currentStep.value === totalSteps)
  const progress = computed(() => (currentStep.value / totalSteps) * 100)

  const currentStepData = computed(() => {
    return FORM_STEPS.find((step) => step.id === currentStep.value)
  })

  const nextStep = () => {
    if (canGoNext.value) {
      currentStep.value++
    }
  }

  const prevStep = () => {
    if (canGoPrev.value) {
      currentStep.value--
    }
  }

  const goToStep = (step: number) => {
    if (step >= 1 && step <= totalSteps) {
      currentStep.value = step
    }
  }

  const resetStepper = () => {
    currentStep.value = 1
  }

  return {
    currentStep,
    totalSteps,
    canGoNext,
    canGoPrev,
    isFirstStep,
    isLastStep,
    progress,
    currentStepData,
    nextStep,
    prevStep,
    goToStep,
    resetStepper,
    steps: FORM_STEPS
  };
}
