import type { SessionUser } from '../types';

export function emptyUser(): SessionUser {
  return {
    id: null,
    hashcode: '',
    email: '',
    token: '',
    firstname: '',
    lastname: '',
    name: '',
    avatarUrl: null,
  };
}

export function toSessionUser(data: Partial<SessionUser> & { email?: string }, email: string): SessionUser {
  return {
    id: data.id ?? null,
    hashcode: data.hashcode ?? '',
    email,
    token: data.token || '',
    firstname: data.firstname ?? '',
    lastname: data.lastname ?? '',
    name: data.name ?? '',
    avatarUrl: data.avatarUrl ?? null,
  };
}

export type StoredUser = SessionUser & { password?: string };

export function sanitizeStoredUser(user: StoredUser | undefined): SessionUser | null {
  if (!user?.email) {
    return null;
  }
  return {
    id: user.id ?? null,
    hashcode: user.hashcode ?? '',
    email: user.email,
    token: user.token ?? '',
    firstname: user.firstname ?? '',
    lastname: user.lastname ?? '',
    name: user.name ?? '',
    avatarUrl: user.avatarUrl ?? null,
  };
}
