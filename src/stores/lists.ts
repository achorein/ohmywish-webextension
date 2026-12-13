import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { fetchFollowLists, fetchMyLists } from '../api/lists';
import { displayName } from '../lib/displayName';
import type { DestinationList } from '../types';
import { useMessagesStore } from './messages';

export const useListsStore = defineStore('lists', () => {
  const myLists = ref<DestinationList[]>([]);
  const followLists = ref<DestinationList[]>([]);
  const destinations = computed(() => {
    const byHash = new Map<string, DestinationList>();
    [...myLists.value, ...followLists.value].forEach(list => {
      if (list?.hashcode) {
        byHash.set(list.hashcode, list);
      }
    });
    return Array.from(byHash.values());
  });

  async function loadLists(): Promise<void> {
    const messages = useMessagesStore();
    const [mine, follows] = await Promise.allSettled([fetchMyLists(), fetchFollowLists()]);
    if (mine.status === 'fulfilled') {
      myLists.value = mine.value;
    } else {
      const message = mine.reason instanceof Error ? mine.reason.message : String(mine.reason);
      messages.showError(`Erreur lors du chargement de mes listes : ${message}`);
    }
    if (follows.status === 'fulfilled') {
      followLists.value = follows.value;
    } else {
      const message = follows.reason instanceof Error ? follows.reason.message : String(follows.reason);
      messages.showError(`Erreur lors du chargement des follows : ${message}`);
    }
  }

  function filterDestinations(query: string): DestinationList[] {
    const normalized = query.trim().toLowerCase();
    const data = destinations.value.filter(list => displayName(list).toLowerCase().includes(normalized));
    data.sort((a, b) => {
      const favA = a.isFavorite ? 1 : 0;
      const favB = b.isFavorite ? 1 : 0;
      if (favA !== favB) {
        return favB - favA;
      }
      return displayName(a).localeCompare(displayName(b));
    });
    return data;
  }

  return { myLists, followLists, destinations, loadLists, filterDestinations };
});
