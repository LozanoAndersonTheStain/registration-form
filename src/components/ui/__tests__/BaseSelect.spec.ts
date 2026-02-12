import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseSelect from '../BaseSelect.vue'

describe('BaseSelect', () => {
  const defaultOptions = [
    { value: 'co', label: 'Colombia' },
    { value: 'mx', label: 'México' },
    { value: 'pe', label: 'Perú' },
  ]

  describe('renderizado básico', () => {
    it('renderiza correctamente con props mínimas', () => {
      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: '',
          label: 'País',
          options: defaultOptions,
        },
      })

      expect(wrapper.find('label').text()).toContain('País')
      expect(wrapper.find('select').exists()).toBe(true)
    })

    it('muestra el asterisco cuando es requerido', () => {
      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: '',
          label: 'País',
          options: defaultOptions,
          required: true,
        },
      })

      expect(wrapper.find('span.text-red-500').text()).toBe('*')
    })

    it('muestra el placeholder por defecto', () => {
      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: '',
          label: 'País',
          options: defaultOptions,
        },
      })

      const placeholderOption = wrapper.find('option[value=""]')
      expect(placeholderOption.text()).toBe('Seleccionar...')
    })

    it('muestra placeholder personalizado', () => {
      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: '',
          label: 'País',
          options: defaultOptions,
          placeholder: 'Elige un país',
        },
      })

      const placeholderOption = wrapper.find('option[value=""]')
      expect(placeholderOption.text()).toBe('Elige un país')
    })
  })

  describe('opciones', () => {
    it('renderiza todas las opciones', () => {
      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: '',
          label: 'País',
          options: defaultOptions,
        },
      })

      const options = wrapper.findAll('option')
      // +1 por el placeholder
      expect(options).toHaveLength(defaultOptions.length + 1)
    })

    it('muestra los labels correctos de las opciones', () => {
      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: '',
          label: 'País',
          options: defaultOptions,
        },
      })

      const options = wrapper.findAll('option')
      expect(options.length).toBeGreaterThan(3)
      expect(options[1]?.text()).toBe('Colombia')
      expect(options[2]?.text()).toBe('México')
      expect(options[3]?.text()).toBe('Perú')
    })

    it('asigna los valores correctos a las opciones', () => {
      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: '',
          label: 'País',
          options: defaultOptions,
        },
      })

      const options = wrapper.findAll('option')
      expect(options.length).toBeGreaterThan(3)
      expect(options[1]?.attributes('value')).toBe('co')
      expect(options[2]?.attributes('value')).toBe('mx')
      expect(options[3]?.attributes('value')).toBe('pe')
    })
  })

  describe('v-model / model value', () => {
    it('muestra el valor inicial', () => {
      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: 'mx',
          label: 'País',
          options: defaultOptions,
        },
      })

      const select = wrapper.find('select').element as HTMLSelectElement
      expect(select.value).toBe('mx')
    })

    it('emite update:modelValue cuando cambia la selección', async () => {
      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: '',
          label: 'País',
          options: defaultOptions,
        },
      })

      await wrapper.find('select').setValue('co')

      expect(wrapper.emitted('update:modelValue')).toBeTruthy()
      expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['co'])
    })

    it('emite evento change cuando cambia la selección', async () => {
      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: '',
          label: 'País',
          options: defaultOptions,
        },
      })

      await wrapper.find('select').setValue('pe')

      expect(wrapper.emitted('change')).toBeTruthy()
      expect(wrapper.emitted('change')?.[0]).toEqual(['pe'])
    })
  })

  describe('estado de error', () => {
    it('muestra mensaje de error cuando hay error', () => {
      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: '',
          label: 'País',
          options: defaultOptions,
          error: 'El país es requerido',
        },
      })

      expect(wrapper.text()).toContain('El país es requerido')
    })

    it('aplica clase de error al label', () => {
      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: '',
          label: 'País',
          options: defaultOptions,
          error: 'Error',
        },
      })

      expect(wrapper.find('label').classes()).toContain('text-red-600')
    })

    it('aplica clases de error al select', () => {
      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: '',
          label: 'País',
          options: defaultOptions,
          error: 'Error',
        },
      })

      const select = wrapper.find('select')
      expect(select.classes()).toContain('border-red-500')
    })
  })

  describe('estado disabled', () => {
    it('deshabilita el select cuando disabled es true', () => {
      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: '',
          label: 'Ciudad',
          options: [],
          disabled: true,
        },
      })

      expect(wrapper.find('select').attributes('disabled')).toBeDefined()
    })

    it('aplica clases de disabled', () => {
      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: '',
          label: 'Ciudad',
          options: [],
          disabled: true,
        },
      })

      const select = wrapper.find('select')
      expect(select.classes()).toContain('cursor-not-allowed')
      expect(select.classes()).toContain('opacity-60')
    })
  })

  describe('validación visual', () => {
    it('muestra ícono de validación cuando showValidation es true y hay valor', () => {
      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: 'co',
          label: 'País',
          options: defaultOptions,
          showValidation: true,
          isValid: true,
        },
      })

      expect(wrapper.findComponent({ name: 'ValidationIcon' }).exists()).toBe(true)
    })

    it('no muestra ícono de validación cuando no hay valor', () => {
      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: '',
          label: 'País',
          options: defaultOptions,
          showValidation: true,
          isValid: true,
        },
      })

      expect(wrapper.findComponent({ name: 'ValidationIcon' }).exists()).toBe(false)
    })

    it('aplica clases de borde verde cuando es válido', () => {
      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: 'co',
          label: 'País',
          options: defaultOptions,
          showValidation: true,
          isValid: true,
        },
      })

      const select = wrapper.find('select')
      expect(select.classes()).toContain('border-green-500')
    })
  })

  describe('casos de uso reales', () => {
    it('renderiza select de género', () => {
      const genderOptions = [
        { value: 'M', label: 'Masculino' },
        { value: 'F', label: 'Femenino' },
        { value: 'O', label: 'Otro' },
      ]

      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: '',
          label: 'Género',
          options: genderOptions,
          required: true,
        },
      })

      const options = wrapper.findAll('option')
      expect(options).toHaveLength(4) // placeholder + 3 opciones
      expect(wrapper.find('span.text-red-500').exists()).toBe(true)
    })

    it('renderiza select de tipo de documento', () => {
      const docTypeOptions = [
        { value: 'cc', label: 'Cédula de Ciudadanía' },
        { value: 'ce', label: 'Cédula de Extranjería' },
        { value: 'pp', label: 'Pasaporte' },
      ]

      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: 'cc',
          label: 'Tipo de Documento',
          options: docTypeOptions,
          required: true,
          showValidation: true,
          isValid: true,
        },
      })

      const select = wrapper.find('select').element as HTMLSelectElement
      expect(select.value).toBe('cc')
      expect(wrapper.findComponent({ name: 'ValidationIcon' }).exists()).toBe(true)
    })

    it('renderiza select de ciudad deshabilitado hasta seleccionar país', () => {
      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: '',
          label: 'Ciudad',
          options: [],
          disabled: true,
          placeholder: 'Primero selecciona un país',
        },
      })

      expect(wrapper.find('select').attributes('disabled')).toBeDefined()
      expect(wrapper.find('option[value=""]').text()).toBe('Primero selecciona un país')
    })
  })

  describe('ícono de dropdown', () => {
    it('siempre muestra el ícono de dropdown', () => {
      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: '',
          label: 'País',
          options: defaultOptions,
        },
      })

      const arrow = wrapper.find('svg')
      expect(arrow.exists()).toBe(true)
    })

    it('ícono cambia de color cuando hay error', () => {
      const wrapper = mount(BaseSelect, {
        props: {
          modelValue: '',
          label: 'País',
          options: defaultOptions,
          error: 'Error',
        },
      })

      const arrow = wrapper.find('svg')
      expect(arrow.classes()).toContain('text-red-500')
    })
  })
})
