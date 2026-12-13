import type { CreateWishPayload, WishDraft } from '../types';
import { isHttpUrl } from './httpUrl';

export function emptyDraft(): WishDraft {
  return {
    name: '',
    link: '',
    cover: '',
    category: '',
    price: '',
    happiness: '',
    description: '',
  };
}

export function draftFromCache(
  cache: Record<string, string> | undefined,
  fallback: { title: string; url: string; image: string; description: string },
): WishDraft {
  const cached = cache ?? {};
  return {
    name: cached.name || cached.nom || fallback.title || '',
    link: cached.link || cached.lien || fallback.url || '',
    cover: cached.cover || cached.image || fallback.image || '',
    category: cached.category || '',
    price: cached.price || cached.prix || '',
    happiness: cached.happiness || '',
    description: cached.description || cached.info || fallback.description || '',
  };
}

export function toCreatePayload(draft: WishDraft): CreateWishPayload {
  const payload: CreateWishPayload = { name: draft.name.trim() };
  if (isHttpUrl(draft.cover)) {
    payload.cover = draft.cover;
  }
  if (isHttpUrl(draft.link)) {
    payload.link = draft.link;
  }
  if (draft.category) {
    payload.category = draft.category;
  }
  if (draft.price !== '' && Number(draft.price) >= 0) {
    payload.price = Math.floor(Number(draft.price));
  }
  if (draft.description) {
    payload.description = draft.description;
  }
  if (draft.happiness !== '' && Number(draft.happiness) > 0) {
    payload.happiness = Math.min(5, Math.floor(Number(draft.happiness)));
  }
  return payload;
}
