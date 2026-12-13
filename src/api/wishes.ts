import { isExtensionRuntime } from '../lib/isExtension';
import type { CreateWishPayload, CreatedWish } from '../types';
import { apiRequest } from './client';

function wishToFormData(payload: CreateWishPayload): FormData {
  const formData = new FormData();
  const fields: Record<string, string | number | undefined> = {
    name: payload.name,
    cover: payload.cover,
    link: payload.link,
    happiness: payload.happiness,
    description: payload.description,
    category: payload.category,
    price: payload.price,
  };
  Object.entries(fields).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') {
      return;
    }
    formData.append(`wish[${key}]`, String(value));
  });
  return formData;
}

export function createWish(hashcode: string, payload: CreateWishPayload): Promise<CreatedWish> {
  if (!isExtensionRuntime()) {
    return Promise.resolve({ id: 1 });
  }
  return apiRequest<CreatedWish>(`/v2/lists/${encodeURIComponent(hashcode)}/wishes`, {
    method: 'POST',
    body: wishToFormData(payload),
  });
}
