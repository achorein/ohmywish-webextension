import { isExtensionRuntime } from '../lib/isExtension';
import { isRestrictedTabUrl, scrapePageMeta } from '../lib/pageMeta';
import type { PageMeta } from '../types';

export async function getCurrentTab(): Promise<chrome.tabs.Tab | null> {
  if (!isExtensionRuntime()) {
    return { url: 'http://localhost', title: 'Dev mode' } as chrome.tabs.Tab;
  }
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab ?? null;
}

export async function extractPageMeta(tab: chrome.tabs.Tab | null): Promise<PageMeta | null> {
  if (!isExtensionRuntime()) {
    return {
      url: 'http://localhost:5173',
      title: 'Dev mode',
      description: 'description',
      image: 'img/brand.png',
    };
  }
  if (!tab?.id || isRestrictedTabUrl(tab.url)) {
    return null;
  }
  try {
    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: scrapePageMeta,
    });
    return (results[0]?.result as PageMeta | undefined) ?? null;
  } catch {
    return null;
  }
}
