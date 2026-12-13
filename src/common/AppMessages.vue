<template>
  <div class="messages">
    <div v-for="msg in messagesStore.messages" :key="msg.id" class="alert" :class="`alert-${msg.type}`">
      {{ msg.text }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { useMessagesStore } from '../stores/messages';

const messagesStore = useMessagesStore();
</script>
