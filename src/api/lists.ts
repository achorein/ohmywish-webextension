import { isExtensionRuntime } from '../lib/isExtension';
import type { DestinationList } from '../types';
import { apiRequest } from './client';

const MOCK_MY_LISTS: DestinationList[] = [
  { id: 'liste4', hashcode: 'liste4', name: 'a - My List 4', type: 'third', avatarUrl: null, isFavorite: false },
  { id: 'liste20', hashcode: 'liste20', name: 'd - My List 20', type: 'third', avatarUrl: null, isFavorite: false },
];

const MOCK_FOLLOWS: DestinationList[] = [
  { id: 'liste5=', hashcode: 'liste5=', name: 'b - Mister5', type: 'personal', avatarUrl: null, isFavorite: false },
  { id: 'liste29=', hashcode: 'liste29=', name: 'c - Mister29', type: 'personal', avatarUrl: null, isFavorite: true },
];

export function fetchMyLists(): Promise<DestinationList[]> {
  if (!isExtensionRuntime()) {
    return Promise.resolve(MOCK_MY_LISTS);
  }
  return apiRequest<DestinationList[]>('/v2/users/me/lists');
}

export async function fetchFollowLists(): Promise<DestinationList[]> {
  if (!isExtensionRuntime()) {
    return MOCK_FOLLOWS;
  }
  const data = await apiRequest<Array<{ list?: DestinationList } | DestinationList>>('/v2/users/me/follows?limit=100');
  return data.map(item => {
    if ('list' in item && item.list) {
      return item.list;
    }
    return item as DestinationList;
  });
}
