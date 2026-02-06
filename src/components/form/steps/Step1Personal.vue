<script setup lang="ts">
import { computed, onMounted } from 'vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import DocumentUpload from '@/components/form/partials/DocumentUpload.vue'
import {
  DOCUMENT_TYPES,
  GENDER_OPTIONS,
  validateAge,
  validateName,
  validateDocumentNumber,
} from '@/utils'
import { useCountries } from '@/composables'
import type { PersonalData } from '@/types'

interface Props {
  modelValue: PersonalData
  errors: Record<string, string>
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: PersonalData]
}>()

const { countries, cities, loadCities, loadCountries, loading, isLoadingCities } = useCountries()

// Computed para opciones de países (sin placeholder, solo países reales)
const countryOptions = computed(() => {
  return countries.value.map((c) => ({ value: c.code, label: c.name }))
})

// Computed para opciones de ciudades (sin placeholder, solo ciudades reales)
const cityOptions = computed(() => {
  return cities.value.map((city) => ({ value: city, label: city }))
})

// Cargar países al montar el componente
onMounted(async () => {
  await loadCountries()

  // Si ya hay un país seleccionado, cargar sus ciudades
  if (props.modelValue.country) {
    await loadCities(props.modelValue.country)
  }
})

const updateField = <K extends keyof PersonalData>(field: K, value: PersonalData[K]) => {
  emit('update:modelValue', {
    ...props.modelValue,
    [field]: value,
  })
}

// Handler para el número de documento: filtra según el tipo
const handleDocumentNumberInput = (value: string) => {
  let filteredValue = value

  // Solo para Cédula de Ciudadanía (CC): permitir solo números
  if (props.modelValue.documentType === 'cc') {
    filteredValue = value.replace(/\D/g, '') // Quitar todo lo que no sea dígito
  }
  // Para CE y PP: permitir alfanuméricos (letras y números)
  else {
    filteredValue = value.replace(/[^a-zA-Z0-9]/g, '') // Quitar caracteres especiales
  }

  updateField('documentNumber', filteredValue)
}

// Prevenir la entrada de caracteres no numéricos cuando es CC
const handleDocumentKeyPress = (event: KeyboardEvent) => {
  if (props.modelValue.documentType === 'cc') {
    // Permitir solo números (0-9)
    const char = event.key
    if (!/^\d$/.test(char)) {
      event.preventDefault() // Bloquear la tecla
    }
  }
}

const handleCountryChange = async (countryCode: string) => {
  updateField('country', countryCode)
  updateField('city', '')

  if (countryCode) {
    await loadCities(countryCode)
  } else {
    cities.value = []
  }
}

const maxDate = computed(() => {
  const today = new Date()
  const maxDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate())
  return maxDate.toISOString().split('T')[0]
})

// Real-time validation computed properties
const isFirstNameValid = computed(() => {
  if (!props.modelValue.firstName) return false
  return !validateName(props.modelValue.firstName, 'El nombre')
})

const isMiddleNameValid = computed(() => {
  // Campo opcional: si está vacío, es válido. Si tiene valor, validar.
  if (!props.modelValue.middleName) return true
  return !validateName(props.modelValue.middleName, 'El segundo nombre')
})

const isLastNameValid = computed(() => {
  if (!props.modelValue.lastName) return false
  return !validateName(props.modelValue.lastName, 'El apellido')
})

const isBirthDateValid = computed(() => {
  if (!props.modelValue.birthDate) return false
  return !validateAge(props.modelValue.birthDate)
})

const isGenderValid = computed(() => {
  return !!props.modelValue.gender
})

const isCountryValid = computed(() => {
  return !!props.modelValue.country
})

const isCityValid = computed(() => {
  return !!props.modelValue.city
})

const isDocumentTypeValid = computed(() => {
  return !!props.modelValue.documentType
})

const isDocumentNumberValid = computed(() => {
  if (!props.modelValue.documentNumber || !props.modelValue.documentType) return false
  return !validateDocumentNumber(props.modelValue.documentType, props.modelValue.documentNumber)
})
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="text-center mb-8">
      <div class="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
        <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
      </div>
      <h2 class="text-2xl font-bold text-gray-900">Información Personal</h2>
      <p class="text-gray-600 mt-2">Completa tus datos personales básicos</p>
    </div>

    <!-- Names and Middle Name -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <BaseInput
        :model-value="modelValue.firstName"
        label="Nombre"
        placeholder="Ej: Juan"
        :error="errors.firstName"
        :is-valid="isFirstNameValid"
        :show-validation="true"
        required
        autocomplete="given-name"
        @update:model-value="updateField('firstName', $event)"
      />

      <BaseInput
        :model-value="modelValue.middleName || ''"
        label="Segundo Nombre"
        placeholder="Ej: Carlos (opcional)"
        :error="errors.middleName"
        :is-valid="isMiddleNameValid"
        :show-validation="true"
        autocomplete="additional-name"
        @update:model-value="updateField('middleName', $event)"
      />
    </div>

    <!-- Last Name -->
    <BaseInput
      :model-value="modelValue.lastName"
      label="Apellidos"
      placeholder="Ej: Pérez García"
      :error="errors.lastName"
      :is-valid="isLastNameValid"
      :show-validation="true"
      required
      autocomplete="family-name"
      @update:model-value="updateField('lastName', $event)"
    />

    <!-- Birth Date and Gender -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <BaseInput
        :model-value="modelValue.birthDate"
        label="Fecha de Nacimiento"
        type="date"
        :max="maxDate"
        :error="errors.birthDate"
        :is-valid="isBirthDateValid"
        :show-validation="true"
        required
        autocomplete="bday"
        @update:model-value="updateField('birthDate', $event)"
      />

      <BaseSelect
        :model-value="modelValue.gender"
        label="Género"
        :options="GENDER_OPTIONS"
        :error="errors.gender"
        :is-valid="isGenderValid"
        :show-validation="true"
        required
        @update:model-value="updateField('gender', $event)"
      />
    </div>

    <!-- Country and City -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <BaseSelect
        :model-value="modelValue.country"
        label="País"
        placeholder="Seleccionar país..."
        :options="countryOptions"
        :error="errors.country"
        :is-valid="isCountryValid"
        :show-validation="true"
        :disabled="loading"
        required
        @update:model-value="handleCountryChange"
      />

      <BaseSelect
        :model-value="modelValue.city"
        label="Ciudad"
        placeholder="Seleccionar ciudad..."
        :options="cityOptions"
        :error="errors.city"
        :is-valid="isCityValid"
        :show-validation="true"
        :disabled="!modelValue.country || loading || isLoadingCities"
        required
        @update:model-value="updateField('city', $event)"
      />
    </div>

    <!-- Document Type and Number -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <BaseSelect
        :model-value="modelValue.documentType"
        label="Tipo de Documento"
        :options="DOCUMENT_TYPES"
        :error="errors.documentType"
        :is-valid="isDocumentTypeValid"
        :show-validation="true"
        required
        @update:model-value="updateField('documentType', $event)"
      />

      <BaseInput
        :model-value="modelValue.documentNumber"
        label="Número de Documento"
        :placeholder="modelValue.documentType === 'cc' ? 'Ej: 1234567890' : 'Ej: AB123456'"
        :error="errors.documentNumber"
        :is-valid="isDocumentNumberValid"
        :show-validation="true"
        :pattern="modelValue.documentType === 'cc' ? '[0-9]*' : '[a-zA-Z0-9]*'"
        :inputmode="modelValue.documentType === 'cc' ? 'numeric' : 'text'"
        required
        :disabled="!modelValue.documentType"
        @update:model-value="handleDocumentNumberInput"
        @keypress="handleDocumentKeyPress"
      />
    </div>

    <!-- Upload Documents -->
    <div class="space-y-6 p-6 bg-gray-50 rounded-lg border border-gray-200">
      <div class="flex items-start gap-3">
        <div class="shrink-0">
          <svg class="w-5 h-5 text-blue-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fill-rule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clip-rule="evenodd"
            />
          </svg>
        </div>
        <div>
          <h3 class="text-sm font-semibold text-gray-900">Carga de Documentos</h3>
          <p class="text-xs text-gray-600 mt-1">
            Por favor, carga imágenes claras y legibles de ambos lados de tu documento.
          </p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DocumentUpload
          :model-value="modelValue.documentFront"
          label="Documento Frontal"
          :error="errors.documentFront"
          accept="image/jpeg,image/jpg"
          :max-size="2 * 1024 * 1024"
          required
          @update:model-value="updateField('documentFront', $event)"
        />

        <DocumentUpload
          :model-value="modelValue.documentBack"
          label="Documento Posterior"
          :error="errors.documentBack"
          accept="image/jpeg,image/jpg"
          :max-size="2 * 1024 * 1024"
          required
          @update:model-value="updateField('documentBack', $event)"
        />
      </div>

      <!-- File Requirements -->
      <div class="flex items-start gap-2 text-xs text-gray-600">
        <svg class="w-4 h-4 text-gray-400 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path
            fill-rule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
            clip-rule="evenodd"
          />
        </svg>
        <ul class="space-y-1">
          <li>• Formato: JPG o JPEG únicamente</li>
          <li>• Tamaño máximo por archivo: 2MB</li>
          <li>• La imagen debe ser clara y legible</li>
        </ul>
      </div>
    </div>
  </div>
</template>
