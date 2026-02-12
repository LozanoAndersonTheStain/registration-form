import { describe, it, expect, beforeEach } from 'vitest'
import { useFormStepper } from '../useFormStepper.composable'

describe('useFormStepper', () => {
  let composable: ReturnType<typeof useFormStepper>

  beforeEach(() => {
    composable = useFormStepper()
    composable.resetStepper()
  })

  describe('inicialización', () => {
    it('inicia en el paso 1', () => {
      expect(composable.currentStep.value).toBe(1)
    })

    it('tiene el número correcto de pasos totales', () => {
      expect(composable.totalSteps).toBe(3)
    })

    it('inicia sin pasos completados', () => {
      expect(composable.completedSteps.value).toHaveLength(0)
    })

    it('tiene la lista de pasos disponible', () => {
      expect(composable.steps).toBeDefined()
      expect(composable.steps.length).toBe(3)
    })
  })

  describe('currentStepData', () => {
    it('retorna los datos del paso actual', () => {
      const stepData = composable.currentStepData.value
      expect(stepData).toBeDefined()
      expect(stepData?.id).toBe(1)
    })

    it('actualiza cuando cambia el paso', () => {
      composable.nextStep()
      const stepData = composable.currentStepData.value
      expect(stepData?.id).toBe(2)
    })
  })

  describe('navegación - nextStep', () => {
    it('avanza al siguiente paso', () => {
      composable.nextStep()
      expect(composable.currentStep.value).toBe(2)
    })

    it('avanza múltiples pasos', () => {
      composable.nextStep()
      composable.nextStep()
      expect(composable.currentStep.value).toBe(3)
    })

    it('no avanza más allá del último paso', () => {
      composable.nextStep()
      composable.nextStep()
      composable.nextStep()
      expect(composable.currentStep.value).toBe(3)
    })
  })

  describe('navegación - prevStep', () => {
    it('retrocede al paso anterior', () => {
      composable.nextStep()
      composable.prevStep()
      expect(composable.currentStep.value).toBe(1)
    })

    it('no retrocede antes del primer paso', () => {
      composable.prevStep()
      expect(composable.currentStep.value).toBe(1)
    })

    it('retrocede múltiples pasos', () => {
      composable.goToStep(3)
      composable.prevStep()
      composable.prevStep()
      expect(composable.currentStep.value).toBe(1)
    })
  })

  describe('navegación - goToStep', () => {
    it('va directamente a un paso específico', () => {
      composable.goToStep(2)
      expect(composable.currentStep.value).toBe(2)
    })

    it('puede saltar al último paso', () => {
      composable.goToStep(3)
      expect(composable.currentStep.value).toBe(3)
    })

    it('puede volver al primer paso', () => {
      composable.goToStep(3)
      composable.goToStep(1)
      expect(composable.currentStep.value).toBe(1)
    })

    it('no acepta pasos menores a 1', () => {
      composable.goToStep(0)
      expect(composable.currentStep.value).toBe(1)
    })

    it('no acepta pasos mayores al total', () => {
      const current = composable.currentStep.value
      composable.goToStep(4)
      expect(composable.currentStep.value).toBe(current)
    })
  })

  describe('computed - canGoNext', () => {
    it('retorna true en el primer paso', () => {
      expect(composable.canGoNext.value).toBe(true)
    })

    it('retorna true en el segundo paso', () => {
      composable.nextStep()
      expect(composable.canGoNext.value).toBe(true)
    })

    it('retorna false en el último paso', () => {
      composable.goToStep(3)
      expect(composable.canGoNext.value).toBe(false)
    })
  })

  describe('computed - canGoPrev', () => {
    it('retorna false en el primer paso', () => {
      expect(composable.canGoPrev.value).toBe(false)
    })

    it('retorna true en el segundo paso', () => {
      composable.nextStep()
      expect(composable.canGoPrev.value).toBe(true)
    })

    it('retorna true en el último paso', () => {
      composable.goToStep(3)
      expect(composable.canGoPrev.value).toBe(true)
    })
  })

  describe('computed - isFirstStep', () => {
    it('retorna true en el primer paso', () => {
      expect(composable.isFirstStep.value).toBe(true)
    })

    it('retorna false en otros pasos', () => {
      composable.nextStep()
      expect(composable.isFirstStep.value).toBe(false)
    })
  })

  describe('computed - isLastStep', () => {
    it('retorna false en el primer paso', () => {
      expect(composable.isLastStep.value).toBe(false)
    })

    it('retorna true en el último paso', () => {
      composable.goToStep(3)
      expect(composable.isLastStep.value).toBe(true)
    })
  })

  describe('computed - progress', () => {
    it('calcula el progreso en el primer paso', () => {
      expect(composable.progress.value).toBeCloseTo(33.33, 1)
    })

    it('calcula el progreso en el segundo paso', () => {
      composable.nextStep()
      expect(composable.progress.value).toBeCloseTo(66.66, 1)
    })

    it('calcula el progreso en el último paso', () => {
      composable.goToStep(3)
      expect(composable.progress.value).toBe(100)
    })

    it('el progreso está entre 0 y 100', () => {
      for (let i = 1; i <= 3; i++) {
        composable.goToStep(i)
        expect(composable.progress.value).toBeGreaterThanOrEqual(0)
        expect(composable.progress.value).toBeLessThanOrEqual(100)
      }
    })
  })

  describe('markStepAsValid', () => {
    it('marca un paso como válido', () => {
      composable.markStepAsValid(1, true)
      expect(composable.completedSteps.value).toContain(1)
    })

    it('no duplica pasos ya marcados como válidos', () => {
      composable.markStepAsValid(1, true)
      composable.markStepAsValid(1, true)
      expect(composable.completedSteps.value.filter((s) => s === 1)).toHaveLength(1)
    })

    it('marca múltiples pasos como válidos', () => {
      composable.markStepAsValid(1, true)
      composable.markStepAsValid(2, true)
      expect(composable.completedSteps.value).toContain(1)
      expect(composable.completedSteps.value).toContain(2)
    })

    it('remueve un paso cuando se marca como inválido', () => {
      composable.markStepAsValid(1, true)
      composable.markStepAsValid(1, false)
      expect(composable.completedSteps.value).not.toContain(1)
    })

    it('no afecta otros pasos al invalidar uno', () => {
      composable.markStepAsValid(1, true)
      composable.markStepAsValid(2, true)
      composable.markStepAsValid(1, false)

      expect(composable.completedSteps.value).not.toContain(1)
      expect(composable.completedSteps.value).toContain(2)
    })
  })

  describe('resetStepper', () => {
    it('vuelve al paso 1', () => {
      composable.goToStep(3)
      composable.resetStepper()
      expect(composable.currentStep.value).toBe(1)
    })

    it('limpia los pasos completados', () => {
      composable.markStepAsValid(1, true)
      composable.markStepAsValid(2, true)
      composable.resetStepper()
      expect(composable.completedSteps.value).toHaveLength(0)
    })

    it('puede ser usado múltiples veces', () => {
      composable.goToStep(3)
      composable.resetStepper()
      composable.goToStep(2)
      composable.resetStepper()
      expect(composable.currentStep.value).toBe(1)
    })
  })

  describe('flujo completo', () => {
    it('simula navegación completa del formulario', () => {
      // Paso 1
      expect(composable.currentStep.value).toBe(1)
      composable.markStepAsValid(1, true)
      composable.nextStep()

      // Paso 2
      expect(composable.currentStep.value).toBe(2)
      composable.markStepAsValid(2, true)
      composable.nextStep()

      // Paso 3
      expect(composable.currentStep.value).toBe(3)
      composable.markStepAsValid(3, true)

      expect(composable.completedSteps.value).toHaveLength(3)
      expect(composable.isLastStep.value).toBe(true)
    })

    it('permite retroceder y corregir pasos', () => {
      composable.goToStep(3)
      composable.markStepAsValid(3, true)

      composable.prevStep()
      expect(composable.currentStep.value).toBe(2)

      composable.markStepAsValid(2, true)
      composable.nextStep()

      expect(composable.currentStep.value).toBe(3)
    })

    it('maneja validación fallida correctamente', () => {
      composable.markStepAsValid(1, true)
      expect(composable.completedSteps.value).toContain(1)

      // Usuario edita y invalida el paso
      composable.markStepAsValid(1, false)
      expect(composable.completedSteps.value).not.toContain(1)
    })
  })
})
