<script setup lang="ts">
import { ref, computed } from 'vue';
import { formatFileSize } from '@/utils';

interface Props {
  modelValue: File | null;
  label: string;
  error?: string;
  accept?: string;
  maxSize?: number;
  required?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  accept: 'image/jpeg,image/jpg,image/png',
  maxSize: 5 * 1024 * 1024, // 5MB
  required: false
});

const emit = defineEmits<{
  'update:modelValue': [file: File | null];
}>();

const fileInput = ref<HTMLInputElement | null>(null);
const isDragging = ref(false);

const hasFile = computed(() => !!props.modelValue);
const hasError = computed(() => !!props.error);

const fileInfo = computed(() => {
  if (!props.modelValue) return null;

  return {
    name: props.modelValue.name,
    size: formatFileSize(props.modelValue.size)
  };
});

const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0] || null;
  emit('update:modelValue', file);
};

const handleDrop = (event: DragEvent) => {
  isDragging.value = false;
  const file = event.dataTransfer?.files[0] || null;
  emit('update:modelValue', file);
};

const handleDragOver = (event: DragEvent) => {
  event.preventDefault();
  isDragging.value = true;
};

const handleDragLeave = () => {
  isDragging.value = false;
};

const openFileDialog = () => {
  fileInput.value?.click();
};

const removeFile = () => {
  emit('update:modelValue', null);
  if (fileInput.value) {
    fileInput.value.value = '';
  }
};
</script>

<template>
  <div class="w-full">
    <!-- Label -->
    <label
      class="block text-sm font-semibold text-gray-700 mb-2"
      :class="{ 'text-red-600': hasError }"
    >
      {{ label }}
      <span v-if="required" class="text-red-500 ml-1">*</span>
    </label>

    <!-- Upload Area -->
    <div
      class="relative border-2 border-dashed rounded-lg transition-all duration-200 cursor-pointer"
      :class="[
        isDragging
          ? 'border-blue-500 bg-blue-50'
          : hasError
          ? 'border-red-500 bg-red-50'
          : 'border-gray-300 hover:border-gray-400 bg-gray-50',
        hasFile ? 'p-4' : 'p-8'
      ]"
      @click="openFileDialog"
      @drop.prevent="handleDrop"
      @dragover.prevent="handleDragOver"
      @dragleave="handleDragLeave"
    >
      <!-- Hidden File Input -->
      <input
        ref="fileInput"
        type="file"
        :accept="accept"
        class="hidden"
        @change="handleFileSelect"
      />

      <!-- No File State -->
      <div v-if="!hasFile" class="text-center">
        <svg
          class="mx-auto h-12 w-12 mb-4"
          :class="hasError ? 'text-red-400' : 'text-gray-400'"
          stroke="currentColor"
          fill="none"
          viewBox="0 0 48 48"
        >
          <path
            d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>

        <p class="text-sm text-gray-600 mb-2">
          <span class="font-semibold text-blue-600">Haz clic para cargar</span>
          o arrastra y suelta
        </p>
        <p class="text-xs text-gray-500">
          JPG, JPEG o PNG (máx. {{ formatFileSize(maxSize) }})
        </p>
      </div>

      <!-- File Loaded State -->
      <div v-else class="flex items-center gap-3">
        <div class="flex items-center gap-3 flex-1 min-w-0">
          <!-- File Icon -->
          <div class="shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <svg class="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
              <path
                fill-rule="evenodd"
                d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                clip-rule="evenodd"
              />
            </svg>
          </div>

          <!-- File Info -->
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-gray-900 truncate" :title="fileInfo?.name">
              {{ fileInfo?.name }}
            </p>
            <p class="text-xs text-gray-500">
              {{ fileInfo?.size }}
            </p>
          </div>
        </div>

        <!-- Remove Button -->
        <button
          type="button"
          class="shrink-0 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          @click.stop="removeFile"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fill-rule="evenodd"
              d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
              clip-rule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>

    <!-- Error Message -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-1"
    >
      <p v-if="error" class="mt-2 text-sm text-red-600 flex items-center gap-1">
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path
            fill-rule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
            clip-rule="evenodd"
          />
        </svg>
        {{ error }}
      </p>
    </transition>
  </div>
</template>
