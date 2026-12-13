<template>
  <div class="gi-added">
    <span class="gi-added__icon">
      <font-awesome-icon :icon="['fas', 'circle-check']" />
    </span>
    <h2 class="gi-added__title">Ajouté !</h2>
    <a class="gi-added__primary" :href="url" target="_blank" rel="noreferrer">Voir le souhait</a>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  url: string;
}>();
</script>
