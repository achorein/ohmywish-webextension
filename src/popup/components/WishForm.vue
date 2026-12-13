<template>
  <form class="popup-screen" @submit.prevent="submitForm">
    <div class="popup-screen__body">
      <div class="wish-hero">
        <label class="wish-hero__name" for="wish-name">Nom <em>*</em></label>
        <div class="wish-hero__row">
          <img v-if="draft.cover" class="wish-hero__cover" :src="draft.cover" alt="" />
          <div v-else class="wish-hero__cover is-empty" aria-hidden="true">
            <font-awesome-icon :icon="['fas', 'image']" />
          </div>
          <input id="wish-name" ref="nameInput" v-model="draft.name" maxlength="255" @input="persistField('name')" />
        </div>
      </div>
      <p v-if="nameError" class="field-error">{{ nameError }}</p>
      <label class="wish-field">
        <span>Lien de la photo</span>
        <input id="wish-cover" v-model="draft.cover" maxlength="1024" placeholder="https://…" @input="persistField('cover')" />
      </label>
      <div class="wish-field">
        <span>Niveau de désir</span>
        <HappinessPicker v-model="draft.happiness" @update:model-value="persistField('happiness')" />
      </div>
      <DestinationPicker v-model="selectedHashcode" :user="user" />
      <p v-if="listError" class="field-error">{{ listError }}</p>
      <WishDetailsFields v-if="showMore" v-model="draft" :persist="persistField" />
      <button class="wish-more" type="button" @click="showMore = !showMore">
        <font-awesome-icon :icon="showMore ? ['fas', 'chevron-up'] : ['fas', 'chevron-down']" />
        {{ showMore ? 'Moins de détails' : 'Plus de détails' }}
      </button>
    </div>
    <div class="popup-screen__footer">
      <button class="btn btn-primary" type="submit" :disabled="submitting">
        <font-awesome-icon v-if="submitting" :icon="['fas', 'spinner']" spin />
        {{ submitting ? 'Ajout…' : 'Ajouter' }}
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { APP_URL } from '../../api/client';
import { createWish } from '../../api/wishes';
import { clearDraftPage, patchDraftField } from '../../chrome/draftCache';
import { toCreatePayload } from '../../lib/wishDraft';
import type { SessionUser, WishDraft } from '../../types';
import DestinationPicker from './DestinationPicker.vue';
import HappinessPicker from './HappinessPicker.vue';
import WishDetailsFields from './WishDetailsFields.vue';

const props = defineProps<{
  user: SessionUser;
  pageId: string;
}>();

const emit = defineEmits<{
  wishAdded: [url: string];
}>();

const draft = defineModel<WishDraft>({ required: true });
const selectedHashcode = ref(props.user.hashcode);
const submitting = ref(false);
const nameError = ref('');
const listError = ref('');
const nameInput = ref<HTMLInputElement | null>(null);
const showMore = ref(Boolean(draft.value.description || draft.value.category || draft.value.price));

async function persistField(field: keyof WishDraft): Promise<void> {
  if (field === 'name') {
    nameError.value = '';
  }
  if (!props.pageId) {
    return;
  }
  let value = draft.value[field];
  if (field === 'price' && value !== '') {
    const next = Math.floor(Number(value) || 0);
    draft.value.price = String(next);
    value = String(next);
  }
  await patchDraftField(props.pageId, field, value);
}

async function submitForm(): Promise<void> {
  nameError.value = '';
  listError.value = '';
  const hashcode = selectedHashcode.value;
  if (!hashcode) {
    listError.value = 'Veuillez choisir une liste';
  }
  const payload = toCreatePayload(draft.value);
  if (!payload.name) {
    nameError.value = 'Le nom est obligatoire';
    nameInput.value?.focus();
  }
  if (nameError.value || listError.value) {
    return;
  }
  submitting.value = true;
  try {
    const created = await createWish(hashcode, payload);
    await clearDraftPage(props.pageId);
    const listHashcode = hashcode || props.user.hashcode;
    emit('wishAdded', `${APP_URL}/${encodeURIComponent(listHashcode)}/${created.id}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    listError.value = `Erreur lors de l'ajout : ${message}`;
  } finally {
    submitting.value = false;
  }
}
</script>
