/**
 * Bir bölümün seslendirmesini sahne sahne üretir ve süre manifest'ini yazar.
 *
 *   node youtube/scripts/make-audio.mjs <bölüm-id>
 *   -> youtube/output/episodes/<id>/audio/<sahne>.mp3 + manifest.json
 *
 * Aynı metin tts-cache'ten gelir, ikinci kez ücretlendirilmez.
 */
import fs from 'fs';
import path from 'path';
import { loadEpisode, episodeDir, audioDuration } from './episode-lib.mjs';
import { synthesizeSpeech, VOICE_LABEL } from './elevenlabs-tts.mjs';

const PAD_AFTER = { section: 0.6, title: 0.5, hook: 0.3, cta: 1.2 };

const id = process.argv[2];
if (!id) {
  console.error('Kullanım: node youtube/scripts/make-audio.mjs <bölüm-id>');
  process.exit(1);
}

const ep = await loadEpisode(id);
const outDir = path.join(episodeDir(id), 'audio');
fs.mkdirSync(outDir, { recursive: true });

const scenes = [];
let cursor = 0;
let chars = 0;
for (const [i, scene] of ep.scenes.entries()) {
  const mp3Path = path.join(outDir, `${scene.id}.mp3`);
  await synthesizeSpeech(scene.narration, mp3Path, {
    previousText: ep.scenes[i - 1]?.narration ?? '',
    nextText: ep.scenes[i + 1]?.narration ?? '',
  });
  chars += scene.narration.length;
  const speech = audioDuration(mp3Path);
  const padAfter = PAD_AFTER[scene.type] ?? (ep.kind === 'short' ? 0.25 : 0.45);
  const duration = +(speech + padAfter).toFixed(3);
  scenes.push({ id: scene.id, mp3Path, speechDuration: +speech.toFixed(3), padAfter, startTime: +cursor.toFixed(3), duration });
  cursor += duration;
  console.log(`  ${scene.id}: ${speech.toFixed(1)} sn`);
}

fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify({ voice: VOICE_LABEL, totalDuration: +cursor.toFixed(3), chars, scenes }, null, 2));
console.log(`${id}: ${scenes.length} sahne, ${(cursor / 60).toFixed(2)} dk, ${chars} karakter`);
