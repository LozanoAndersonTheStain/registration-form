import { describe, it, expect } from 'vitest'
import { formatBytes } from '../formatBytes.helper'

describe('formatBytes', () => {
  describe('casos de cero y valores pequeños', () => {
    it('formatea 0 bytes correctamente', () => {
      expect(formatBytes(0)).toBe('0 Bytes')
    })

    it('formatea bytes menores a 1KB', () => {
      expect(formatBytes(100)).toBe('100 Bytes')
      expect(formatBytes(500)).toBe('500 Bytes')
      expect(formatBytes(1023)).toBe('1023 Bytes')
    })
  })

  describe('formato KB', () => {
    it('formatea 1KB exacto', () => {
      expect(formatBytes(1024)).toBe('1 KB')
    })

    it('formatea valores en KB con decimales', () => {
      expect(formatBytes(1536)).toBe('1.5 KB') // 1.5KB
      expect(formatBytes(2048)).toBe('2 KB') // 2KB
      expect(formatBytes(5120)).toBe('5 KB') // 5KB
    })

    it('formatea valores grandes en KB', () => {
      expect(formatBytes(102400)).toBe('100 KB')
      expect(formatBytes(512000)).toBe('500 KB')
    })
  })

  describe('formato MB', () => {
    it('formatea 1MB exacto', () => {
      expect(formatBytes(1048576)).toBe('1 MB') // 1024 * 1024
    })

    it('formatea valores en MB con decimales', () => {
      expect(formatBytes(1572864)).toBe('1.5 MB') // 1.5MB
      expect(formatBytes(2097152)).toBe('2 MB') // 2MB
      expect(formatBytes(5242880)).toBe('5 MB') // 5MB
    })

    it('formatea valores grandes en MB', () => {
      expect(formatBytes(104857600)).toBe('100 MB')
      expect(formatBytes(524288000)).toBe('500 MB')
    })
  })

  describe('formato GB', () => {
    it('formatea 1GB exacto', () => {
      expect(formatBytes(1073741824)).toBe('1 GB') // 1024 * 1024 * 1024
    })

    it('formatea valores en GB con decimales', () => {
      expect(formatBytes(1610612736)).toBe('1.5 GB') // 1.5GB
      expect(formatBytes(2147483648)).toBe('2 GB') // 2GB
    })

    it('formatea valores grandes en GB', () => {
      expect(formatBytes(10737418240)).toBe('10 GB')
      expect(formatBytes(107374182400)).toBe('100 GB')
    })
  })

  describe('redondeo de decimales', () => {
    it('redondea a 2 decimales máximo', () => {
      expect(formatBytes(1638)).toBe('1.6 KB') // 1.599609375 KB
      expect(formatBytes(1741)).toBe('1.7 KB') // 1.7001953125 KB
    })

    it('no muestra decimales innecesarios', () => {
      expect(formatBytes(2048)).toBe('2 KB')
      expect(formatBytes(1048576)).toBe('1 MB')
    })
  })

  describe('casos de uso reales', () => {
    it('formatea tamaño típico de imagen (2MB)', () => {
      expect(formatBytes(2 * 1024 * 1024)).toBe('2 MB')
    })

    it('formatea tamaño típico de documento (500KB)', () => {
      expect(formatBytes(500 * 1024)).toBe('500 KB')
    })

    it('formatea tamaño máximo de archivo permitido (5MB)', () => {
      expect(formatBytes(5 * 1024 * 1024)).toBe('5 MB')
    })

    it('formatea tamaño total máximo (10MB)', () => {
      expect(formatBytes(10 * 1024 * 1024)).toBe('10 MB')
    })

    it('formatea archivo muy pequeño (50KB)', () => {
      expect(formatBytes(50 * 1024)).toBe('50 KB')
    })
  })

  describe('precisión de redondeo', () => {
    it('redondea correctamente valores con muchos decimales', () => {
      const result = formatBytes(1638400) // ~1.56 MB
      expect(result).toBe('1.56 MB')
    })

    it('maneja correctamente valores que terminan en .99', () => {
      const result = formatBytes(2143289) // ~2.04 MB
      expect(result).toBe('2.04 MB')
    })
  })
})
