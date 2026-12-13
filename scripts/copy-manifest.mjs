import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const browser = process.argv[2];
const manifestByBrowser = {
  chrome: 'chrome',
  firefox: 'firefox',
  edge: 'edge',
  opera: 'chrome',
};

const manifestName = manifestByBrowser[browser];
if (!manifestName) {
  throw new Error(`Navigateur inconnu: ${browser}`);
}

const pkg = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
const manifest = JSON.parse(await readFile(resolve(root, `manifests/${manifestName}.json`), 'utf8'));
manifest.version = pkg.version;
await writeFile(resolve(root, 'dist/manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
