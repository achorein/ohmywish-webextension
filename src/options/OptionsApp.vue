<template>
  <AuthShell variant="page">
    <CredentialsForm />
  </AuthShell>
</template>

<script setup lang="ts">
import AuthShell from '../common/AuthShell.vue';
import CredentialsForm from './components/CredentialsForm.vue';
</script>
