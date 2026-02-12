import { describe, it, expect } from 'vitest'
import { fileToBase64 } from '../fileToBase64.helper'

describe('fileToBase64', () => {
  // Helper para crear archivos de prueba
  const createMockFile = (content: string, name: string, type: string): File => {
    const blob = new Blob([content], { type })
    return new File([blob], name, { type })
  }

  describe('conversión básica', () => {
    it('convierte un archivo de texto a base64', async () => {
      const file = createMockFile('Hello World', 'test.txt', 'text/plain')
      const result = await fileToBase64(file)

      expect(result).toContain('data:text/plain;base64,')
      expect(typeof result).toBe('string')
    })

    it('convierte una imagen JPG a base64', async () => {
      const file = createMockFile('fake image content', 'image.jpg', 'image/jpeg')
      const result = await fileToBase64(file)

      expect(result).toContain('data:image/jpeg;base64,')
    })

    it('convierte una imagen PNG a base64', async () => {
      const file = createMockFile('fake png content', 'image.png', 'image/png')
      const result = await fileToBase64(file)

      expect(result).toContain('data:image/png;base64,')
    })
  })

  describe('formato de salida', () => {
    it('retorna string con formato data URL', async () => {
      const file = createMockFile('test', 'test.txt', 'text/plain')
      const result = await fileToBase64(file)

      expect(result).toMatch(/^data:[\w/]+;base64,/)
    })

    it('incluye el tipo MIME correcto', async () => {
      const file = createMockFile('content', 'doc.pdf', 'application/pdf')
      const result = await fileToBase64(file)

      expect(result).toContain('data:application/pdf;base64,')
    })
  })

  describe('diferentes tamaños de archivo', () => {
    it('convierte archivo pequeño', async () => {
      const file = createMockFile('small', 'small.txt', 'text/plain')
      const result = await fileToBase64(file)

      expect(result).toBeTruthy()
      expect(result.length).toBeGreaterThan(0)
    })

    it('convierte archivo mediano', async () => {
      const content = 'x'.repeat(1000)
      const file = createMockFile(content, 'medium.txt', 'text/plain')
      const result = await fileToBase64(file)

      expect(result).toBeTruthy()
      expect(result.length).toBeGreaterThan(1000)
    })

    it('convierte archivo grande', async () => {
      const content = 'x'.repeat(10000)
      const file = createMockFile(content, 'large.txt', 'text/plain')
      const result = await fileToBase64(file)

      expect(result).toBeTruthy()
      expect(result.length).toBeGreaterThan(10000)
    })
  })

  describe('manejo de promesas', () => {
    it('retorna una promesa', () => {
      const file = createMockFile('test', 'test.txt', 'text/plain')
      const result = fileToBase64(file)

      expect(result).toBeInstanceOf(Promise)
    })

    it('resuelve la promesa correctamente', async () => {
      const file = createMockFile('test', 'test.txt', 'text/plain')
      await expect(fileToBase64(file)).resolves.toBeTruthy()
    })
  })

  describe('diferentes tipos de archivo', () => {
    it('convierte archivo JSON', async () => {
      const file = createMockFile('{"key":"value"}', 'data.json', 'application/json')
      const result = await fileToBase64(file)

      expect(result).toContain('data:application/json;base64,')
    })

    it('convierte archivo XML', async () => {
      const file = createMockFile('<root></root>', 'data.xml', 'application/xml')
      const result = await fileToBase64(file)

      expect(result).toContain('data:application/xml;base64,')
    })
  })

  describe('contenido vacío', () => {
    it('convierte archivo vacío', async () => {
      const file = createMockFile('', 'empty.txt', 'text/plain')
      const result = await fileToBase64(file)

      expect(result).toContain('data:text/plain;base64,')
      // Un archivo vacío produce exactamente el prefijo sin datos adicionales
      expect(result).toBe('data:text/plain;base64,')
    })
  })

  describe('casos de uso reales', () => {
    it('convierte documento de cédula simulado', async () => {
      const file = createMockFile('cedula content', 'cedula_frente.jpg', 'image/jpeg')
      const result = await fileToBase64(file)

      expect(result).toContain('data:image/jpeg;base64,')
      expect(typeof result).toBe('string')
    })

    it('puede ser usado para preview de imagen', async () => {
      const file = createMockFile('image data', 'photo.png', 'image/png')
      const result = await fileToBase64(file)

      // El resultado puede ser usado directamente en src de img
      expect(result).toMatch(/^data:image\/png;base64,/)
    })
  })

  describe('caracteres especiales', () => {
    it('maneja correctamente contenido con caracteres especiales', async () => {
      const file = createMockFile('áéíóú ñ ü ¿? ¡!', 'special.txt', 'text/plain')
      const result = await fileToBase64(file)

      expect(result).toContain('data:text/plain;base64,')
    })

    it('maneja correctamente saltos de línea', async () => {
      const file = createMockFile('line1\nline2\nline3', 'lines.txt', 'text/plain')
      const result = await fileToBase64(file)

      expect(result).toBeTruthy()
    })
  })
})
