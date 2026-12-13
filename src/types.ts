export type ListType = 'personal' | 'close' | 'open' | 'third';

export interface SessionUser {
  id: number | null;
  hashcode: string;
  email: string;
  token: string;
  firstname: string;
  lastname: string;
  name: string;
  avatarUrl: string | null;
}

export interface DestinationList {
  id: string | number;
  hashcode: string;
  name: string;
  type: ListType;
  avatarUrl: string | null;
  isFavorite: boolean;
  firstname?: string;
  lastname?: string;
}

export interface WishDraft {
  name: string;
  link: string;
  cover: string;
  category: string;
  price: string;
  happiness: string;
  description: string;
}

export interface CreateWishPayload {
  name: string;
  cover?: string;
  link?: string;
  happiness?: number;
  description?: string;
  category?: string;
  price?: number;
}

export interface PageMeta {
  image: string;
  url: string;
  title: string;
  description: string;
}

export interface CreatedWish {
  id: number;
}

export type MessageType = 'info' | 'success' | 'warning' | 'error';

export interface FlashMessage {
  id: number;
  text: string;
  type: MessageType;
}
