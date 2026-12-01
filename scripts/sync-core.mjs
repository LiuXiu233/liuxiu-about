import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const sourceRoot = resolve(__dirname, '..');
const targetArg = process.argv[2];

if (!targetArg) {
  console.error('Usage: node scripts/sync-core.mjs <target-repo-path>');
  process.exit(1);
}

const targetRoot = resolve(sourceRoot, targetArg);
if (!existsSync(targetRoot)) {
  console.error(`Target repository not found: ${targetRoot}`);
  process.exit(1);
}

// Core engine paths that stay byte-for-byte identical between EN and CN repos.
// Site-specific files (src/config/site.ts, src/data/profile.ts, package.json,
// public/robots.txt, README.md, public/assets/wechat.png) are intentionally preserved.
const CORE_DIRS = [
  'src/components',
  'src/layouts',
  'src/pages',
  'src/scripts',
  'src/styles',
  'src/types',
  'scripts',
];

const CORE_FILES = [
  '.gitignore',
  'astro.config.mjs',
  'tsconfig.json',
  'vercel.json',
  'public/favicon.svg',
];

for (const dir of CORE_DIRS) {
  const src = resolve(sourceRoot, dir);
  const dst = resolve(targetRoot, dir);
  if (!existsSync(src)) continue;
  rmSync(dst, { recursive: true, force: true });
  mkdirSync(dirname(dst), { recursive: true });
  cpSync(src, dst, { recursive: true });
  console.log(`Synced dir:  ${dir}`);
}

for (const file of CORE_FILES) {
  const src = resolve(sourceRoot, file);
  const dst = resolve(targetRoot, file);
  if (!existsSync(src)) continue;
  mkdirSync(dirname(dst), { recursive: true });
  cpSync(src, dst);
  console.log(`Synced file: ${file}`);
}

console.log(`\nMetro UI core successfully synced to ${targetRoot}`);
