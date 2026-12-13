<template>
  <AuthShell>
    <LoginCard @logged="$emit('logged')" />
  </AuthShell>
</template>

<script setup lang="ts">
import AuthShell from '../../common/AuthShell.vue';
import LoginCard from './LoginCard.vue';

defineEmits<{
  logged: [];
}>();
</script>
