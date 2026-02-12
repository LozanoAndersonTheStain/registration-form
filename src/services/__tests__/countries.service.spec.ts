import { describe, it, expect, beforeEach, vi } from 'vitest'
import { countriesService } from '../countries.service'

describe('countriesService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    global.fetch = vi.fn()
  })

  describe('getAllCountries', () => {
    it('obtiene todos los países exitosamente', async () => {
      const mockCountries = [
        { cca2: 'CO', name: { common: 'Colombia' }, flags: { svg: '🇨🇴' } },
        { cca2: 'AR', name: { common: 'Argentina' }, flags: { svg: '🇦🇷' } },
      ]

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockCountries,
      })

      const result = await countriesService.getAllCountries()

      expect(result).toHaveLength(2)
      expect(result[0]).toHaveProperty('code')
      expect(result[0]).toHaveProperty('name')
      expect(result[0]).toHaveProperty('flag')
    })

    it('ordena los países alfabéticamente', async () => {
      const mockCountries = [
        { cca2: 'VE', name: { common: 'Venezuela' }, flags: { svg: '🇻🇪' } },
        { cca2: 'AR', name: { common: 'Argentina' }, flags: { svg: '🇦🇷' } },
        { cca2: 'MX', name: { common: 'México' }, flags: { svg: '🇲🇽' } },
      ]

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockCountries,
      })

      const result = await countriesService.getAllCountries()

      expect(result.length).toBeGreaterThan(2)
      expect(result[0]?.name).toBe('Argentina')
      expect(result[1]?.name).toBe('México')
      expect(result[2]?.name).toBe('Venezuela')
    })

    it('transforma correctamente los datos de la API', async () => {
      const mockCountries = [
        { cca2: 'CO', name: { common: 'Colombia' }, flags: { svg: 'flag-url' } },
      ]

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockCountries,
      })

      const result = await countriesService.getAllCountries()

      expect(result.length).toBeGreaterThan(0)
      expect(result[0]?.code).toBe('CO')
      expect(result[0]?.name).toBe('Colombia')
      expect(result[0]?.flag).toBe('flag-url')
    })

    it('lanza error cuando la respuesta no es ok', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: false,
      })

      await expect(countriesService.getAllCountries()).rejects.toThrow(
        'Error al obtener los países',
      )
    })

    it('lanza error cuando fetch falla', async () => {
      global.fetch = vi.fn().mockRejectedValue(new Error('Network error'))

      await expect(countriesService.getAllCountries()).rejects.toThrow()
    })
  })

  describe('getCountriesByRegion', () => {
    it('obtiene países por región específica', async () => {
      const mockCountries = [
        { cca2: 'CO', name: { common: 'Colombia' }, flags: { svg: '🇨🇴' } },
        { cca2: 'PE', name: { common: 'Perú' }, flags: { svg: '🇵🇪' } },
      ]

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockCountries,
      })

      const result = await countriesService.getCountriesByRegion('americas')

      expect(result).toHaveLength(2)
      expect(fetch).toHaveBeenCalledWith(expect.stringContaining('/region/americas'))
    })

    it('usa "americas" como región por defecto', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [],
      })

      await countriesService.getCountriesByRegion()

      expect(fetch).toHaveBeenCalledWith(expect.stringContaining('/region/americas'))
    })

    it('permite especificar otras regiones', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [],
      })

      await countriesService.getCountriesByRegion('europe')

      expect(fetch).toHaveBeenCalledWith(expect.stringContaining('/region/europe'))
    })

    it('ordena los países alfabéticamente', async () => {
      const mockCountries = [
        { cca2: 'PE', name: { common: 'Perú' }, flags: { svg: '🇵🇪' } },
        { cca2: 'CO', name: { common: 'Colombia' }, flags: { svg: '🇨🇴' } },
        { cca2: 'BR', name: { common: 'Brasil' }, flags: { svg: '🇧🇷' } },
      ]

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockCountries,
      })

      const result = await countriesService.getCountriesByRegion('americas')

      expect(result.length).toBeGreaterThan(2)
      expect(result[0]?.name).toBe('Brasil')
      expect(result[1]?.name).toBe('Colombia')
      expect(result[2]?.name).toBe('Perú')
    })

    it('lanza error cuando la respuesta no es ok', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: false,
      })

      await expect(countriesService.getCountriesByRegion('americas')).rejects.toThrow(
        'Error al obtener los países por región',
      )
    })

    it('maneja errores de red', async () => {
      global.fetch = vi.fn().mockRejectedValue(new Error('Network error'))

      await expect(countriesService.getCountriesByRegion('americas')).rejects.toThrow()
    })
  })

  describe('getCountriesWithCities', () => {
    it('obtiene países con capitales como ciudades', async () => {
      const mockCountries = [
        {
          cca2: 'CO',
          name: { common: 'Colombia' },
          flags: { svg: '🇨🇴' },
          capital: ['Bogotá'],
        },
        {
          cca2: 'PE',
          name: { common: 'Perú' },
          flags: { svg: '🇵🇪' },
          capital: ['Lima'],
        },
      ]

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockCountries,
      })

      const result = await countriesService.getCountriesWithCities('americas')

      expect(result).toHaveLength(2)
      expect(result[0]).toHaveProperty('cities')
      expect(result[0]?.cities).toContain('Bogotá')
    })

    it('maneja países sin capital', async () => {
      const mockCountries = [
        {
          cca2: 'XX',
          name: { common: 'Test Country' },
          flags: { svg: '🏳️' },
        },
      ]

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockCountries,
      })

      const result = await countriesService.getCountriesWithCities('americas')

      expect(result.length).toBeGreaterThan(0)
      expect(result[0]?.cities).toEqual([])
    })

    it('ordena países alfabéticamente', async () => {
      const mockCountries = [
        {
          cca2: 'VE',
          name: { common: 'Venezuela' },
          flags: { svg: '🇻🇪' },
          capital: ['Caracas'],
        },
        {
          cca2: 'AR',
          name: { common: 'Argentina' },
          flags: { svg: '🇦🇷' },
          capital: ['Buenos Aires'],
        },
      ]

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockCountries,
      })

      const result = await countriesService.getCountriesWithCities('americas')

      expect(result.length).toBeGreaterThan(1)
      expect(result[0]?.name).toBe('Argentina')
      expect(result[1]?.name).toBe('Venezuela')
    })

    it('usa "americas" como región por defecto', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [],
      })

      await countriesService.getCountriesWithCities()

      expect(fetch).toHaveBeenCalledWith(expect.stringContaining('/region/americas'))
    })

    it('lanza error cuando la respuesta no es ok', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: false,
      })

      await expect(countriesService.getCountriesWithCities('americas')).rejects.toThrow(
        'Error al obtener los países con ciudades',
      )
    })
  })

  describe('integración de API', () => {
    it('incluye los campos correctos en la URL de getAllCountries', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [],
      })

      await countriesService.getAllCountries()

      expect(fetch).toHaveBeenCalledWith(expect.stringContaining('fields=name,cca2,flags'))
    })

    it('incluye los campos correctos en la URL de getCountriesByRegion', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [],
      })

      await countriesService.getCountriesByRegion('americas')

      expect(fetch).toHaveBeenCalledWith(expect.stringContaining('fields=name,cca2,flags'))
    })

    it('incluye capital en los campos de getCountriesWithCities', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [],
      })

      await countriesService.getCountriesWithCities('americas')

      expect(fetch).toHaveBeenCalledWith(expect.stringContaining('fields=name,cca2,flags,capital'))
    })
  })
})
