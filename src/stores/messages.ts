import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { FlashMessage, MessageType } from '../types';

let nextId = 1;

export const useMessagesStore = defineStore('messages', () => {
  const messages = ref<FlashMessage[]>([]);

  function clearMessages(): void {
    messages.value = [];
  }

  function addMessage(text: string, type: MessageType = 'info'): void {
    if (!text) {
      return;
    }
    messages.value.push({ id: nextId, text, type });
    nextId += 1;
  }

  function showError(text: string): void {
    addMessage(text, 'error');
  }

  return { messages, clearMessages, addMessage, showError };
});
