<template>
  <img v-if="listInfo.avatarUrl" class="avatar" :src="listInfo.avatarUrl" alt="" />
  <font-awesome-icon v-else :icon="icon" class="avatar-icon" />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { DestinationList, SessionUser } from '../../types';

const props = defineProps<{
  listInfo: DestinationList | SessionUser;
}>();

const icon = computed(() => {
  const type = 'type' in props.listInfo ? props.listInfo.type : 'personal';
  if (type === 'personal' || ('firstname' in props.listInfo && props.listInfo.firstname)) {
    return ['fas', 'user'];
  }
  return ['fas', 'user-circle'];
});
</script>
