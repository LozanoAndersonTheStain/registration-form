import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseInput from '../BaseInput.vue'

describe('BaseInput', () => {
  describe('renderizado básico', () => {
    it('renderiza correctamente con props mínimas', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Nombre',
        },
      })

      expect(wrapper.find('label').text()).toContain('Nombre')
      expect(wrapper.find('input').exists()).toBe(true)
    })

    it('muestra el asterisco cuando es requerido', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Email',
          required: true,
        },
      })

      expect(wrapper.find('span.text-red-500').text()).toBe('*')
    })

    it('no muestra el asterisco cuando no es requerido', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Segundo Nombre',
          required: false,
        },
      })

      expect(wrapper.find('span.text-red-500').exists()).toBe(false)
    })
  })

  describe('v-model / model value', () => {
    it('muestra el valor inicial', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: 'Juan',
          label: 'Nombre',
        },
      })

      const input = wrapper.find('input').element as HTMLInputElement
      expect(input.value).toBe('Juan')
    })

    it('emite update:modelValue cuando el usuario escribe', async () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Nombre',
        },
      })

      const input = wrapper.find('input')
      await input.setValue('Pedro')

      expect(wrapper.emitted('update:modelValue')).toBeTruthy()
      expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['Pedro'])
    })
  })

  describe('tipos de input', () => {
    it('renderiza input de tipo texto por defecto', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Campo',
        },
      })

      expect(wrapper.find('input').attributes('type')).toBe('text')
    })

    it('renderiza input de tipo email', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Email',
          type: 'email',
        },
      })

      expect(wrapper.find('input').attributes('type')).toBe('email')
    })

    it('renderiza input de tipo date', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Fecha de Nacimiento',
          type: 'date',
        },
      })

      expect(wrapper.find('input').attributes('type')).toBe('date')
    })

    it('renderiza input de tipo tel', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Teléfono',
          type: 'tel',
        },
      })

      expect(wrapper.find('input').attributes('type')).toBe('tel')
    })
  })

  describe('placeholder', () => {
    it('muestra el placeholder cuando está definido', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Email',
          placeholder: 'ejemplo@correo.com',
        },
      })

      expect(wrapper.find('input').attributes('placeholder')).toBe('ejemplo@correo.com')
    })

    it('no tiene placeholder cuando no está definido', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Nombre',
        },
      })

      expect(wrapper.find('input').attributes('placeholder')).toBeUndefined()
    })
  })

  describe('estado de error', () => {
    it('muestra mensaje de error cuando hay error', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Email',
          error: 'El email no es válido',
        },
      })

      expect(wrapper.text()).toContain('El email no es válido')
    })

    it('aplica clase de error al label', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Email',
          error: 'Error',
        },
      })

      expect(wrapper.find('label').classes()).toContain('text-red-600')
    })

    it('aplica clases de error al input', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Email',
          error: 'Error',
        },
      })

      const input = wrapper.find('input')
      expect(input.classes()).toContain('border-red-500')
    })
  })

  describe('estado disabled', () => {
    it('deshabilita el input cuando disabled es true', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Ciudad',
          disabled: true,
        },
      })

      expect(wrapper.find('input').attributes('disabled')).toBeDefined()
    })

    it('aplica clases de disabled', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Ciudad',
          disabled: true,
        },
      })

      const input = wrapper.find('input')
      expect(input.classes()).toContain('cursor-not-allowed')
      expect(input.classes()).toContain('opacity-60')
    })
  })

  describe('validación visual', () => {
    it('muestra ícono de validación cuando showValidation es true y hay valor', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: 'test@example.com',
          label: 'Email',
          showValidation: true,
          isValid: true,
        },
      })

      expect(wrapper.findComponent({ name: 'ValidationIcon' }).exists()).toBe(true)
    })

    it('no muestra ícono de validación cuando no hay valor', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Email',
          showValidation: true,
          isValid: true,
        },
      })

      expect(wrapper.findComponent({ name: 'ValidationIcon' }).exists()).toBe(false)
    })

    it('aplica clases de borde verde cuando es válido', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: 'valid',
          label: 'Campo',
          showValidation: true,
          isValid: true,
        },
      })

      const input = wrapper.find('input')
      expect(input.classes()).toContain('border-green-500')
    })
  })

  describe('atributos adicionales', () => {
    it('aplica maxlength cuando está definido', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Nombre',
          maxlength: 50,
        },
      })

      expect(wrapper.find('input').attributes('maxlength')).toBe('50')
    })

    it('aplica autocomplete cuando está definido', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Email',
          autocomplete: 'email',
        },
      })

      expect(wrapper.find('input').attributes('autocomplete')).toBe('email')
    })

    it('aplica max cuando está definido (para tipo date)', () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Fecha',
          type: 'date',
          max: '2026-12-31',
        },
      })

      expect(wrapper.find('input').attributes('max')).toBe('2026-12-31')
    })
  })

  describe('eventos', () => {
    it('emite evento blur cuando pierde el foco', async () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Campo',
        },
      })

      await wrapper.find('input').trigger('blur')

      expect(wrapper.emitted('blur')).toBeTruthy()
    })

    it('emite evento focus cuando gana el foco', async () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Campo',
        },
      })

      await wrapper.find('input').trigger('focus')

      expect(wrapper.emitted('focus')).toBeTruthy()
    })

    it('emite evento keypress al presionar teclas', async () => {
      const wrapper = mount(BaseInput, {
        props: {
          modelValue: '',
          label: 'Campo',
        },
      })

      await wrapper.find('input').trigger('keypress')

      expect(wrapper.emitted('keypress')).toBeTruthy()
    })
  })
})
