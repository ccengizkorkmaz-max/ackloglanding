/**
 * Bir ya da birkaç bölümü baştan sona üretir: doğrulama → ses → video → kapak (uzun) → yükleme bilgisi.
 * Bir adım hata verirse o bölümde durur, sıradakine geçmez (ElevenLabs kotası bitmiş olabilir).
 *
 *   node youtube/scripts/produce-episode.mjs <id> [<id> ...]
 */
import { execFileSync } from 'child_process';
import path from 'path';
import { loadEpisode, validateEpisode } from './episode-lib.mjs';

const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'));
const run = (script, ...args) => execFileSync(process.execPath, [path.join(HERE, script), ...args], { stdio: 'inherit' });

for (const id of process.argv.slice(2)) {
  const t0 = Date.now();
  const ep = await loadEpisode(id);
  validateEpisode(ep, id, { forRender: true });
  console.log(`\n=== ${id} (${ep.kind}) ===`);
  run('make-audio.mjs', id);
  run('render-episode.mjs', id);
  if (ep.kind === 'long') run('make-thumbnail.mjs', id);
  run('episode-meta.mjs', id);
  console.log(`=== ${id} bitti: ${((Date.now() - t0) / 60000).toFixed(1)} dk ===`);
}
