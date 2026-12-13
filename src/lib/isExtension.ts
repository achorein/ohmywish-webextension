export function isExtensionRuntime(): boolean {
  return typeof chrome !== 'undefined' && Boolean(chrome.storage?.local || chrome.storage?.sync);
}
