<template>
  <div class="wish-extras">
    <label class="wish-field">
      <span>Lien du souhait</span>
      <input v-model="draft.link" maxlength="1024" @input="persist('link')" />
    </label>
    <label class="wish-field">
      <span>Description</span>
      <textarea v-model="draft.description" rows="2" maxlength="255" @input="persist('description')"></textarea>
    </label>
    <div class="wish-row">
      <label class="wish-field">
        <span>Catégorie</span>
        <input v-model="draft.category" maxlength="255" @input="persist('category')" />
      </label>
      <label class="wish-field wish-field--price">
        <span>Prix</span>
        <input v-model="draft.price" type="number" min="0" inputmode="numeric" @input="persist('price')" />
      </label>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { WishDraft } from '../../types';

defineProps<{
  persist: (field: keyof WishDraft) => void;
}>();

const draft = defineModel<WishDraft>({ required: true });
</script>
