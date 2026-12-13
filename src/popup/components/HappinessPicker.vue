<template>
  <div class="happiness">
    <button
      v-for="level in levels"
      :key="level"
      type="button"
      class="happiness__thumb"
      :class="{ 'is-active': current >= level }"
      :aria-label="`Niveau ${level}`"
      @click="toggle(level)"
    >
      <font-awesome-icon :icon="['fas', 'thumbs-up']" />
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const levels = [1, 2, 3, 4, 5];
const model = defineModel<string>({ required: true });
const current = computed(() => Number(model.value) || 0);

function toggle(level: number): void {
  if (current.value === level) {
    model.value = '';
    return;
  }
  model.value = String(level);
}
</script>
