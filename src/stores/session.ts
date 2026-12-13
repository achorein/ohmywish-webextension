import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { fetchCurrentUser, loginWithPassword } from '../api/auth';
import { ApiError } from '../api/errors';
import { setAuthToken } from '../api/client';
import { clearSession, loadSession, saveSession } from '../chrome/storage';
import { emptyUser, toSessionUser } from '../lib/emptyUser';
import type { SessionUser } from '../types';
import { useMessagesStore } from './messages';

export const useSessionStore = defineStore('session', () => {
  const user = ref<SessionUser | null>(null);
  const connected = computed(() => Boolean(user.value?.token));

  async function persist(next: SessionUser): Promise<void> {
    user.value = next;
    setAuthToken(next.token);
    await saveSession(next);
  }

  async function dropToken(): Promise<void> {
    const email = user.value?.email ?? '';
    const next = { ...emptyUser(), email };
    user.value = next;
    setAuthToken(null);
    await saveSession(next);
  }

  async function restore(): Promise<SessionUser | null> {
    const stored = await loadSession();
    if (!stored) {
      return null;
    }
    user.value = stored;
    if (stored.token) {
      setAuthToken(stored.token);
    }
    return stored;
  }

  async function login(email: string, password: string): Promise<SessionUser> {
    const data = await loginWithPassword(email, password);
    const next = toSessionUser({ ...data, token: data.token }, email);
    await persist(next);
    return next;
  }

  async function hydrateFromToken(): Promise<SessionUser | null> {
    const messages = useMessagesStore();
    try {
      const data = await fetchCurrentUser();
      if (!data?.id) {
        await dropToken();
        return null;
      }
      const email = user.value?.email || data.email;
      const next = toSessionUser({ ...data, token: data.token || user.value?.token }, email);
      await persist(next);
      return next;
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        await dropToken();
        return null;
      }
      const message = error instanceof Error ? error.message : String(error);
      messages.showError(`Erreur lors de l'authentification : ${message}`);
      return user.value;
    }
  }

  async function logout(): Promise<void> {
    user.value = null;
    setAuthToken(null);
    await clearSession();
  }

  return { user, connected, restore, login, hydrateFromToken, logout };
});
