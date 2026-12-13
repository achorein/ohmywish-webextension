import { isExtensionRuntime } from '../lib/isExtension';
import { emptyUser, sanitizeStoredUser, type StoredUser } from '../lib/emptyUser';
import type { SessionUser } from '../types';

const memoryStore: Record<string, unknown> = {};

function getArea(area: 'sync' | 'local') {
  return chrome.storage[area];
}

export async function storageGet<T extends Record<string, unknown>>(defaults: T, area: 'sync' | 'local' = 'local'): Promise<T> {
  if (!isExtensionRuntime()) {
    const result = { ...defaults };
    Object.keys(defaults).forEach(key => {
      if (key in memoryStore) {
        (result as Record<string, unknown>)[key] = memoryStore[key];
      }
    });
    return result;
  }
  return new Promise(resolve => {
    getArea(area).get(defaults, items => resolve(items as T));
  });
}

export async function storageSet(values: Record<string, unknown>, area: 'sync' | 'local' = 'local'): Promise<void> {
  if (!isExtensionRuntime()) {
    Object.assign(memoryStore, values);
    return;
  }
  return new Promise(resolve => {
    getArea(area).set(values, () => resolve());
  });
}

export async function loadSession(): Promise<SessionUser | null> {
  const local = await storageGet<{ user: StoredUser }>({ user: emptyUser() as StoredUser }, 'local');
  const hadLocalPassword = Boolean(local.user?.password);
  const session = sanitizeStoredUser(local.user);
  if (session) {
    if (hadLocalPassword) {
      await saveSession(session);
    }
    return session;
  }
  const sync = await storageGet<{ user: StoredUser }>({ user: emptyUser() as StoredUser }, 'sync');
  const migrated = sanitizeStoredUser(sync.user);
  if (migrated) {
    await saveSession(migrated);
    await storageSet({ user: emptyUser() }, 'sync');
  }
  return migrated;
}

export async function saveSession(user: SessionUser): Promise<void> {
  await storageSet({ user }, 'local');
}

export async function clearSession(): Promise<void> {
  const empty = emptyUser();
  await storageSet({ user: empty }, 'local');
  await storageSet({ user: empty }, 'sync');
}

export async function loadDraftCache(): Promise<Record<string, Record<string, string>>> {
  const local = await storageGet<{ lastinfo: Record<string, Record<string, string>> }>({ lastinfo: {} }, 'local');
  if (local.lastinfo && Object.keys(local.lastinfo).length > 0) {
    return local.lastinfo;
  }
  const sync = await storageGet<{ lastinfo: Record<string, Record<string, string>> }>({ lastinfo: {} }, 'sync');
  if (sync.lastinfo && Object.keys(sync.lastinfo).length > 0) {
    await saveDraftCache(sync.lastinfo);
    return sync.lastinfo;
  }
  return {};
}

export async function saveDraftCache(lastinfo: Record<string, Record<string, string>>): Promise<void> {
  await storageSet({ lastinfo }, 'local');
}
