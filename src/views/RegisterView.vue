<!-- filepath: src/views/RegisterView.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import FormStepper from '@/components/form/FormStepper.vue'
import SuccessModal from '@/components/ui/SuccessModal.vue'
import { useFormData, useFormStepper } from '@/composables'

const { formData, resetForm } = useFormData()
const { resetStepper } = useFormStepper()
const showSuccessModal = ref(false)

const handleSubmitSuccess = () => {
  showSuccessModal.value = true
}

const handleCloseModal = () => {
  showSuccessModal.value = false
}

const handleNewRegistration = () => {
  showSuccessModal.value = false
  resetForm()
  resetStepper()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div>
    <FormStepper @submit-success="handleSubmitSuccess" />

    <SuccessModal
      :show="showSuccessModal"
      :form-data="formData"
      @close="handleCloseModal"
      @new-registration="handleNewRegistration"
    />
  </div>
</template>
