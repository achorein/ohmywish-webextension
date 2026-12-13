<template>
  <div v-if="bootstrapping" class="boot">
    <font-awesome-icon :icon="['fas', 'spinner']" spin />
  </div>
  <LoginForm v-else-if="!currentUser" @logged="onLogged" />
  <div v-else class="popup-layout">
    <PopupHeader :user="currentUser" />
    <div class="content">
      <AppMessages />
      <WishForm v-if="!addedUrl" v-model="draft" :user="currentUser" :page-id="pageId" @wish-added="addedUrl = $event" />
      <WishAdded v-else :url="addedUrl" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import AppMessages from '../common/AppMessages.vue';
import { extractPageMeta, getCurrentTab } from '../chrome/tabs';
import { readDraftPage } from '../chrome/draftCache';
import { isRestrictedTabUrl } from '../lib/pageMeta';
import { draftFromCache, emptyDraft } from '../lib/wishDraft';
import { useListsStore } from '../stores/lists';
import { useMessagesStore } from '../stores/messages';
import { useSessionStore } from '../stores/session';
import type { WishDraft } from '../types';
import LoginForm from './components/LoginForm.vue';
import PopupHeader from './components/PopupHeader.vue';
import WishAdded from './components/WishAdded.vue';
import WishForm from './components/WishForm.vue';

const session = useSessionStore();
const lists = useListsStore();
const messages = useMessagesStore();
const draft = ref<WishDraft>(emptyDraft());
const pageId = ref('');
const addedUrl = ref('');
const bootstrapping = ref(true);
const currentUser = computed(() => {
  if (!session.connected) {
    return null;
  }
  return session.user;
});

watch(
  () => Boolean(currentUser.value) || bootstrapping.value,
  () => {
    document.body.classList.toggle('is-auth', !currentUser.value && !bootstrapping.value);
  },
  { immediate: true },
);

async function fillFromTab(): Promise<void> {
  messages.clearMessages();
  try {
    const [tab] = await Promise.all([getCurrentTab(), lists.loadLists()]);
    if (!tab?.url || isRestrictedTabUrl(tab.url)) {
      messages.showError('Cette page ne peut pas être lue. Ouvrez une fiche produit puis réessayez.');
      return;
    }
    pageId.value = tab.url;
    const pageCache = await readDraftPage(tab.url);
    const meta = await extractPageMeta(tab);
    draft.value = draftFromCache(pageCache, {
      title: meta?.title || tab.title || '',
      url: meta?.url || tab.url,
      image: meta?.image || '',
      description: meta?.description || '',
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    messages.showError(`Impossible de lire l'onglet : ${message}`);
  }
}

async function onLogged(): Promise<void> {
  bootstrapping.value = true;
  try {
    await fillFromTab();
  } finally {
    bootstrapping.value = false;
  }
}

onMounted(async () => {
  try {
    const stored = await session.restore();
    if (!stored?.token) {
      return;
    }
    await session.hydrateFromToken();
    if (session.connected) {
      await fillFromTab();
    }
  } finally {
    bootstrapping.value = false;
  }
});
</script>
