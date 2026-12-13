<template>
  <header class="popup-header">
    <a class="popup-header__brand" href="https://app.ohmywish.me" target="_blank" rel="noreferrer">
      <img src="/img/brand-reverse.png" alt="Oh My Wish" />
    </a>
    <h1>Ajouter un souhait</h1>
    <ListAvatar v-if="label" :list-info="user" :title="label" />
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { displayName } from '../../lib/displayName';
import type { SessionUser } from '../../types';
import ListAvatar from './ListAvatar.vue';

const props = defineProps<{
  user: SessionUser;
}>();

const label = computed(() => {
  const name = displayName(props.user);
  if (!name) {
    return '';
  }
  return `Connecté en tant que ${name}`;
});
</script>
