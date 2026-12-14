import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { video01 } from './video-01-script.mjs';
import { synthesizeSpeech, VOICE_LABEL } from './elevenlabs-tts.mjs';

const outDir = path.resolve(process.cwd(), 'youtube/output/video-01/audio');
fs.mkdirSync(outDir, { recursive: true });

function getDuration(filePath) {
  const out = execFileSync(
    'ffprobe',
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', filePath],
    { encoding: 'utf8' }
  );
  return parseFloat(out.trim());
}

async function main() {
  console.log(`Seslendirme: ${VOICE_LABEL}`);

  const scenes = video01.scenes;
  const manifest = [];
  let cursor = 0;

  for (const [i, scene] of scenes.entries()) {
    console.log(`Synthesizing ${scene.id}...`);
    const mp3Path = path.join(outDir, `${scene.id}.mp3`);
    await synthesizeSpeech(scene.narration, mp3Path, {
      previousText: scenes[i - 1]?.narration ?? '',
      nextText: scenes[i + 1]?.narration ?? '',
    });
    const duration = getDuration(mp3Path);
    const padAfter = scene.type === 'cta' ? 1.2 : 0.45;
    const totalSceneDuration = +(duration + padAfter).toFixed(3);
    manifest.push({
      id: scene.id,
      mp3Path,
      speechDuration: +duration.toFixed(3),
      padAfter,
      startTime: +cursor.toFixed(3),
      duration: totalSceneDuration,
    });
    cursor += totalSceneDuration;
    console.log(`  -> ${scene.id}: speech=${duration.toFixed(2)}s, total=${totalSceneDuration.toFixed(2)}s`);
  }

  const manifestPath = path.join(outDir, 'manifest.json');
  fs.writeFileSync(
    manifestPath,
    JSON.stringify({ voice: VOICE_LABEL, totalDuration: +cursor.toFixed(3), scenes: manifest }, null, 2)
  );
  console.log(`\nDone! Total duration: ${cursor.toFixed(2)}s -> ${manifestPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
