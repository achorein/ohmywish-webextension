import { execSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const browser = process.argv[2];
const browsers = ['chrome', 'firefox', 'edge', 'opera'];

if (!browsers.includes(browser)) {
  throw new Error(`Navigateur inconnu: ${browser}`);
}

const releaseDir = resolve(root, 'release');
mkdirSync(releaseDir, { recursive: true });
const zipName = `ohmywish-webextension-${browser}.zip`;
execSync(`zip -r9 ${resolve(releaseDir, zipName)} *`, {
  cwd: resolve(root, 'dist'),
  stdio: 'inherit',
});
console.log(`→ release/${zipName}`);
