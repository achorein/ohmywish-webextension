<template>
  <div class="dest">
    <span class="dest__label">Liste</span>
    <button class="dest__trigger" type="button" @click="open = !open">
      <ListAvatar :list-info="selected" />
      <span class="dest__name">{{ displayName(selected) }}</span>
      <font-awesome-icon class="dest__chevron" :icon="open ? ['fas', 'chevron-up'] : ['fas', 'chevron-down']" />
    </button>
    <div v-if="open" class="dest__panel">
      <input v-if="showSearch" v-model="searchText" class="dest__search" type="search" placeholder="Rechercher une liste" @input="refresh" />
      <div class="dest__list">
        <button
          v-for="list in filtered"
          :key="list.hashcode"
          class="list-item"
          :class="{ 'is-active': selectedHashcode === list.hashcode }"
          type="button"
          @click="choose(list.hashcode)"
        >
          <ListAvatar :list-info="list" />
          <span>{{ displayName(list) }}</span>
          <ListMetaIcons :list-info="list" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { asPersonalList } from '../../lib/asPersonalList';
import { displayName } from '../../lib/displayName';
import { useListsStore } from '../../stores/lists';
import type { DestinationList, SessionUser } from '../../types';
import ListAvatar from './ListAvatar.vue';
import ListMetaIcons from './ListMetaIcons.vue';

const props = defineProps<{
  user: SessionUser;
}>();

const selectedHashcode = defineModel<string>({ required: true });
const lists = useListsStore();
const open = ref(false);
const searchText = ref('');
const filtered = ref<DestinationList[]>([]);

const catalog = computed(() => {
  const byHash = new Map<string, DestinationList>();
  if (props.user.hashcode) {
    byHash.set(props.user.hashcode, asPersonalList(props.user));
  }
  lists.filterDestinations('').forEach(list => {
    byHash.set(list.hashcode, list);
  });
  return Array.from(byHash.values());
});

const selected = computed(() => {
  return catalog.value.find(list => list.hashcode === selectedHashcode.value) ?? asPersonalList(props.user);
});

const showSearch = computed(() => catalog.value.length > 5);

function refresh(): void {
  const query = searchText.value.trim().toLowerCase();
  filtered.value = catalog.value.filter(list => displayName(list).toLowerCase().includes(query));
}

function choose(hashcode: string): void {
  selectedHashcode.value = hashcode;
  open.value = false;
}

watch(catalog, refresh, { immediate: true });
</script>
