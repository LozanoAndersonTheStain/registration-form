import type { FormStep } from '@/types'

export const FORM_STEPS: FormStep[] = [
  {
    id: 1,
    title: 'Información Personal',
    description: 'Datos básicos y documento de indentidad',
    component: 'Step1PersonalInfo',
  },
  {
    id: 2,
    title: 'Contacto y Seguridad',
    description: 'Email, teléfono y contraseña',
    component: 'Step2ContactSecurity',
  },
  {
    id: 3,
    title: 'Dirección',
    description: 'Datos de ubicación, terminos y condiciones',
    component: 'Step3AddressTerms',
  },
]
