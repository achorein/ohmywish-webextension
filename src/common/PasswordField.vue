<template>
  <div class="password-field">
    <input
      :id="id"
      v-model="model"
      class="auth-card__control"
      :type="visible ? 'text' : 'password'"
      :placeholder="placeholder"
      :autocomplete="autocomplete"
      @keyup.enter="$emit('submit')"
    />
    <button
      type="button"
      class="password-field__toggle"
      tabindex="-1"
      :aria-label="visible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'"
      @click="visible = !visible"
    >
      <font-awesome-icon :icon="visible ? ['fas', 'eye-slash'] : ['fas', 'eye']" />
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

defineProps<{
  id: string;
  placeholder: string;
  autocomplete?: string;
}>();

defineEmits<{
  submit: [];
}>();

const model = defineModel<string>({ required: true });
const visible = ref(false);
</script>
