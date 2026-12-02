// main.ts — assembles the Panen Bintang entry for make.fun.
// "Make the best arcade game" (best-arcade-game-20261201-2000).
//
// Run it with Node 22+ and nothing else installed:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// What it does, in order:
//   1. make sure the target directory exists,
//   2. delete only the entries inside it (never the directory itself:
//      the grader mounts /output as a root-owned mount, and deleting
//      the directory itself fails with EACCES, which exits 1),
//   3. copy game/ and screenshots/ in verbatim,
//   4. write dossier.json for the finished output with the kit's
//      buildDossier, using the bounty family's caps (4 screenshots,
//      256 KiB each, game under 993 files / 48 MiB).
import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

// This repo's own folder, so no path depends on the caller's cwd.
const repoRoot = fileURLToPath(new URL('.', import.meta.url));

// Output goes to $MAKEFUN_OUTPUT_DIR, or ./out when it is unset.
const target = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? join(repoRoot, 'out'));

function assemble() {
  mkdirSync(target, { recursive: true });
  // Empty the target from the inside: the grader's /output is a mount
  // point owned by root, so removing the directory itself is EACCES.
  for (const entry of readdirSync(target)) {
    rmSync(join(target, entry), { recursive: true, force: true });
  }

  cpSync(join(repoRoot, 'game'), join(target, 'game'), { recursive: true });
  cpSync(join(repoRoot, 'screenshots'), join(target, 'screenshots'), {
    recursive: true,
  });

  const dossier = buildDossier(target, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  });
  writeFileSync(join(target, 'dossier.json'), dossier);
}

assemble();
console.log(`Panen Bintang -> ${target}`);
