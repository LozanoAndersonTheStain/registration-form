<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  currentStep: number;
  totalSteps: number;
  steps: Array<{
    id: number;
    title: string;
    description: string;
  }>;
  completedSteps: number[];
}

const props = defineProps<Props>();

const emit = defineEmits<{
  'go-to-step': [step: number];
}>();

const isStepCompleted = (stepId: number) => {
  return props.completedSteps.includes(stepId);
};

const isStepCurrent = (stepId: number) => {
  return props.currentStep === stepId;
};

const canClickStep = (stepId: number) => {
  // Solo permite navegar a pasos completados o el actual
  return stepId <= props.currentStep;
};

const getStepStatus = (stepId: number) => {
  if (isStepCompleted(stepId)) return 'completed';
  if (isStepCurrent(stepId)) return 'current';
  return 'upcoming';
};

const progressPercentage = computed(() => {
  return ((props.currentStep - 1) / (props.totalSteps - 1)) * 100;
});
</script>

<template>
  <div class="w-full mb-8">
    <!-- Progress Bar -->
    <div class="relative mb-8">
      <!-- Background Line -->
      <div class="absolute top-5 left-0 w-full h-1 bg-gray-200 rounded-full" />

      <!-- Progress Line -->
      <div
        class="absolute top-5 left-0 h-1 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-500 ease-out"
        :style="{ width: `${progressPercentage}%` }"
      />

      <!-- Steps -->
      <div class="relative flex justify-between">
        <div
          v-for="step in steps"
          :key="step.id"
          class="flex flex-col items-center group"
          :class="canClickStep(step.id) ? 'cursor-pointer' : 'cursor-not-allowed'"
          @click="canClickStep(step.id) && $emit('go-to-step', step.id)"
        >
          <!-- Step Circle -->
          <div
            class="relative flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 z-10"
            :class="{
              // Completed
              'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/50':
                getStepStatus(step.id) === 'completed',
              // Current
              'bg-white border-blue-600 text-blue-600 ring-4 ring-blue-100':
                getStepStatus(step.id) === 'current',
              // Upcoming
              'bg-white border-gray-300 text-gray-400':
                getStepStatus(step.id) === 'upcoming'
            }"
          >
            <!-- Checkmark for completed -->
            <svg
              v-if="getStepStatus(step.id) === 'completed'"
              class="w-5 h-5 animate-scale-in"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fill-rule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clip-rule="evenodd"
              />
            </svg>

            <!-- Step Number -->
            <span
              v-else
              class="text-sm font-bold"
            >
              {{ step.id }}
            </span>
          </div>

          <!-- Step Info -->
          <div class="mt-3 text-center max-w-[120px]">
            <p
              class="text-xs font-semibold transition-colors duration-300"
              :class="{
                'text-blue-600': getStepStatus(step.id) !== 'upcoming',
                'text-gray-500': getStepStatus(step.id) === 'upcoming'
              }"
            >
              {{ step.title }}
            </p>
            <p
              class="text-xs mt-1 transition-colors duration-300 hidden sm:block"
              :class="{
                'text-gray-600': getStepStatus(step.id) !== 'upcoming',
                'text-gray-400': getStepStatus(step.id) === 'upcoming'
              }"
            >
              {{ step.description }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Mobile Progress Text -->
    <div class="sm:hidden text-center">
      <p class="text-sm text-gray-600">
        Paso <span class="font-bold text-blue-600">{{ currentStep }}</span> de {{ totalSteps }}
      </p>
    </div>
  </div>
</template>

<style scoped>
@keyframes scale-in {
  0% {
    transform: scale(0);
  }
  50% {
    transform: scale(1.2);
  }
  100% {
    transform: scale(1);
  }
}

.animate-scale-in {
  animation: scale-in 0.3s ease-out;
}
</style>
