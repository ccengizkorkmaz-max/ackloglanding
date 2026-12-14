import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { video01 } from './video-01-script.mjs';
import { synthesizeGeminiSpeech } from './gemini-tts.mjs';

const outDir = path.resolve(process.cwd(), 'youtube/output/video-01/audio');
fs.mkdirSync(outDir, { recursive: true });

function getVoiceArg() {
  const args = process.argv.slice(2);
  const idx = args.indexOf('--voice');
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : video01.voice;
}

function getDuration(filePath) {
  const out = execFileSync(
    'ffprobe',
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', filePath],
    { encoding: 'utf8' }
  );
  return parseFloat(out.trim());
}

async function main() {
  const voice = getVoiceArg();
  console.log(`Using Gemini 2.5 Flash TTS voice: ${voice}`);

  const manifest = [];
  let cursor = 0;

  for (const scene of video01.scenes) {
    console.log(`Synthesizing ${scene.id}...`);
    const mp3Path = path.join(outDir, `${scene.id}.mp3`);
    await synthesizeGeminiSpeech(scene.narration, mp3Path, voice);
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
    await new Promise((r) => setTimeout(r, 700));
  }

  const manifestPath = path.join(outDir, 'manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify({ voice, totalDuration: +cursor.toFixed(3), scenes: manifest }, null, 2));
  console.log(`\nDone! Total duration: ${cursor.toFixed(2)}s -> ${manifestPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
