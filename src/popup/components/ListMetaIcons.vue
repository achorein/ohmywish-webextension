<template>
  <span class="meta-icons">
    <font-awesome-icon v-if="listInfo.isFavorite" :icon="['fas', 'star']" class="star" />
    <font-awesome-icon :icon="typeIcon" />
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { DestinationList } from '../../types';

const props = defineProps<{
  listInfo: DestinationList;
}>();

const typeIcon = computed(() => (props.listInfo.type === 'personal' ? ['fas', 'user'] : ['fas', 'user-circle']));
</script>

<style scoped>
.meta-icons {
  display: inline-flex;
  gap: 8px;
  color: var(--muted);
}
</style>
