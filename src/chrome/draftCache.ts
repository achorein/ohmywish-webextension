import { loadDraftCache, saveDraftCache } from './storage';

const FLUSH_MS = 200;

let memory: Record<string, Record<string, string>> | null = null;
let flushTimer: ReturnType<typeof setTimeout> | null = null;
let flushChain: Promise<void> = Promise.resolve();

async function ensureLoaded(): Promise<Record<string, Record<string, string>>> {
  if (!memory) {
    memory = await loadDraftCache();
  }
  return memory;
}

function scheduleFlush(): void {
  if (flushTimer) {
    clearTimeout(flushTimer);
  }
  flushTimer = setTimeout(() => {
    flushTimer = null;
    flushChain = flushChain.then(() => flush());
  }, FLUSH_MS);
}

async function flush(): Promise<void> {
  if (!memory) {
    return;
  }
  await saveDraftCache(memory);
}

export async function readDraftPage(pageId: string): Promise<Record<string, string> | undefined> {
  const all = await ensureLoaded();
  return all[pageId];
}

export async function patchDraftField(pageId: string, field: string, value: string): Promise<void> {
  const all = await ensureLoaded();
  if (!all[pageId]) {
    all[pageId] = {};
  }
  all[pageId][field] = value;
  scheduleFlush();
}

export async function flushDraftCache(): Promise<void> {
  if (flushTimer) {
    clearTimeout(flushTimer);
    flushTimer = null;
  }
  flushChain = flushChain.then(() => flush());
  await flushChain;
}

export async function clearDraftPage(pageId: string): Promise<void> {
  const all = await ensureLoaded();
  all[pageId] = {};
  await flushDraftCache();
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      void flushDraftCache();
    }
  });
}
