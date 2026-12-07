// Lantern Light — the hand-in.
// A plain Node 22 program, standard library only. It copies this folder's
// game/ and screenshots/ into the output directory and writes the dossier
// the judges read, using the kit's own builder so the bytes match what
// the gate rebuilds. Locally, MAKEFUN_OUTPUT_DIR names the output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const home = fileURLToPath(new URL('.', import.meta.url));
const target = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(target, { recursive: true });
cpSync(join(home, 'game'), join(target, 'game'), { recursive: true });
mkdirSync(join(target, 'screenshots'), { recursive: true });
if (existsSync(join(home, 'screenshots'))) {
  cpSync(join(home, 'screenshots'), join(target, 'screenshots'), { recursive: true });
}

// The gate's own limits, passed to the builder so anything it would
// refuse is refused here first, where the maker can read the message.
const limits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(target, limits);
  writeFileSync(join(target, 'dossier.json'), dossier);
  console.log('Lantern Light: dossier.json written (' + dossier.length + ' bytes)');
} catch (problem) {
  console.error('Lantern Light: dossier refused — ' + problem.message);
  process.exitCode = 1;
}
