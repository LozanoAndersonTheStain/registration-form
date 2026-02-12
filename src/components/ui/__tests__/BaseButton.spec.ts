import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseButton from '../BaseButton.vue'

describe('BaseButton', () => {
  describe('renderizado básico', () => {
    it('renderiza correctamente con contenido', () => {
      const wrapper = mount(BaseButton, {
        slots: {
          default: 'Click aquí',
        },
      })

      expect(wrapper.text()).toBe('Click aquí')
    })

    it('renderiza como botón por defecto', () => {
      const wrapper = mount(BaseButton)
      expect(wrapper.element.tagName).toBe('BUTTON')
    })
  })

  describe('variantes', () => {
    it('aplica clases de variante primary por defecto', () => {
      const wrapper = mount(BaseButton)
      expect(wrapper.classes()).toContain('bg-blue-600')
      expect(wrapper.classes()).toContain('text-white')
    })

    it('aplica clases de variante secondary', () => {
      const wrapper = mount(BaseButton, {
        props: {
          variant: 'secondary',
        },
      })
      expect(wrapper.classes()).toContain('bg-gray-600')
    })

    it('aplica clases de variante outline', () => {
      const wrapper = mount(BaseButton, {
        props: {
          variant: 'outline',
        },
      })
      expect(wrapper.classes()).toContain('bg-white')
      expect(wrapper.classes()).toContain('border-2')
    })

    it('aplica clases de variante danger', () => {
      const wrapper = mount(BaseButton, {
        props: {
          variant: 'danger',
        },
      })
      expect(wrapper.classes()).toContain('bg-red-600')
    })
  })

  describe('tamaños', () => {
    it('aplica tamaño medium por defecto', () => {
      const wrapper = mount(BaseButton)
      expect(wrapper.classes()).toContain('px-6')
      expect(wrapper.classes()).toContain('py-3')
    })

    it('aplica tamaño small', () => {
      const wrapper = mount(BaseButton, {
        props: {
          size: 'sm',
        },
      })
      expect(wrapper.classes()).toContain('px-4')
      expect(wrapper.classes()).toContain('py-2')
      expect(wrapper.classes()).toContain('text-sm')
    })

    it('aplica tamaño large', () => {
      const wrapper = mount(BaseButton, {
        props: {
          size: 'lg',
        },
      })
      expect(wrapper.classes()).toContain('px-8')
      expect(wrapper.classes()).toContain('py-4')
      expect(wrapper.classes()).toContain('text-lg')
    })
  })

  describe('tipo de botón', () => {
    it('es de tipo button por defecto', () => {
      const wrapper = mount(BaseButton)
      expect(wrapper.attributes('type')).toBe('button')
    })

    it('puede ser de tipo submit', () => {
      const wrapper = mount(BaseButton, {
        props: {
          type: 'submit',
        },
      })
      expect(wrapper.attributes('type')).toBe('submit')
    })

    it('puede ser de tipo reset', () => {
      const wrapper = mount(BaseButton, {
        props: {
          type: 'reset',
        },
      })
      expect(wrapper.attributes('type')).toBe('reset')
    })
  })

  describe('estado disabled', () => {
    it('está habilitado por defecto', () => {
      const wrapper = mount(BaseButton)
      expect(wrapper.attributes('disabled')).toBeUndefined()
    })

    it('deshabilita el botón cuando disabled es true', () => {
      const wrapper = mount(BaseButton, {
        props: {
          disabled: true,
        },
      })
      expect(wrapper.attributes('disabled')).toBeDefined()
    })

    it('aplica clases de disabled', () => {
      const wrapper = mount(BaseButton, {
        props: {
          disabled: true,
        },
      })
      expect(wrapper.classes()).toContain('disabled:opacity-50')
      expect(wrapper.classes()).toContain('disabled:cursor-not-allowed')
    })

    it('no emite evento click cuando está disabled', async () => {
      const wrapper = mount(BaseButton, {
        props: {
          disabled: true,
        },
      })

      await wrapper.trigger('click')
      expect(wrapper.emitted('click')).toBeFalsy()
    })
  })

  describe('estado loading', () => {
    it('no muestra spinner por defecto', () => {
      const wrapper = mount(BaseButton, {
        slots: {
          default: 'Guardar',
        },
      })
      expect(wrapper.find('svg.animate-spin').exists()).toBe(false)
    })

    it('muestra spinner cuando loading es true', () => {
      const wrapper = mount(BaseButton, {
        props: {
          loading: true,
        },
        slots: {
          default: 'Guardando...',
        },
      })
      expect(wrapper.find('svg.animate-spin').exists()).toBe(true)
    })

    it('deshabilita el botón cuando loading es true', () => {
      const wrapper = mount(BaseButton, {
        props: {
          loading: true,
        },
      })
      expect(wrapper.attributes('disabled')).toBeDefined()
    })

    it('no emite evento click cuando está loading', async () => {
      const wrapper = mount(BaseButton, {
        props: {
          loading: true,
        },
      })

      await wrapper.trigger('click')
      expect(wrapper.emitted('click')).toBeFalsy()
    })
  })

  describe('fullWidth', () => {
    it('no aplica ancho completo por defecto', () => {
      const wrapper = mount(BaseButton)
      expect(wrapper.classes()).not.toContain('w-full')
    })

    it('aplica ancho completo cuando fullWidth es true', () => {
      const wrapper = mount(BaseButton, {
        props: {
          fullWidth: true,
        },
      })
      expect(wrapper.classes()).toContain('w-full')
    })
  })

  describe('eventos', () => {
    it('emite evento click al hacer clic', async () => {
      const wrapper = mount(BaseButton)

      await wrapper.trigger('click')

      expect(wrapper.emitted('click')).toBeTruthy()
      expect(wrapper.emitted('click')).toHaveLength(1)
    })

    it('permite múltiples clicks', async () => {
      const wrapper = mount(BaseButton)

      await wrapper.trigger('click')
      await wrapper.trigger('click')
      await wrapper.trigger('click')

      expect(wrapper.emitted('click')).toHaveLength(3)
    })
  })

  describe('casos de uso reales', () => {
    it('renderiza botón primario de envío', () => {
      const wrapper = mount(BaseButton, {
        props: {
          type: 'submit',
          variant: 'primary',
          fullWidth: true,
        },
        slots: {
          default: 'Enviar',
        },
      })

      expect(wrapper.attributes('type')).toBe('submit')
      expect(wrapper.classes()).toContain('bg-blue-600')
      expect(wrapper.classes()).toContain('w-full')
      expect(wrapper.text()).toBe('Enviar')
    })

    it('renderiza botón secundario de cancelar', () => {
      const wrapper = mount(BaseButton, {
        props: {
          variant: 'outline',
        },
        slots: {
          default: 'Cancelar',
        },
      })

      expect(wrapper.classes()).toContain('bg-white')
      expect(wrapper.classes()).toContain('border-2')
    })

    it('renderiza botón peligroso de eliminar', () => {
      const wrapper = mount(BaseButton, {
        props: {
          variant: 'danger',
          size: 'sm',
        },
        slots: {
          default: 'Eliminar',
        },
      })

      expect(wrapper.classes()).toContain('bg-red-600')
      expect(wrapper.classes()).toContain('text-sm')
    })

    it('renderiza botón en estado de carga', () => {
      const wrapper = mount(BaseButton, {
        props: {
          loading: true,
        },
        slots: {
          default: 'Guardando...',
        },
      })

      expect(wrapper.find('svg.animate-spin').exists()).toBe(true)
      expect(wrapper.attributes('disabled')).toBeDefined()
    })
  })

  describe('accesibilidad', () => {
    it('tiene focus styles', () => {
      const wrapper = mount(BaseButton)
      expect(wrapper.classes()).toContain('focus:outline-none')
      expect(wrapper.classes()).toContain('focus:ring-2')
    })

    it('mantiene clases base de accesibilidad', () => {
      const wrapper = mount(BaseButton)
      expect(wrapper.classes()).toContain('transition-all')
      expect(wrapper.classes()).toContain('duration-200')
    })
  })
})
