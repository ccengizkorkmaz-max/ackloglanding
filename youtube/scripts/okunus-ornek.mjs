/**
 * Okunuş denemesi: verilen cümleleri olduğu gibi (okunuş kuralı uygulamadan) seslendirir ve
 * aralarında 1,2 sn boşlukla tek dosyada birleştirir. Yeni terimde okunuşu tahmin etmek yerine
 * kullanıcıya dinletip seçtirmek için.
 *
 *   node youtube/scripts/okunus-ornek.mjs <ad> "1. cümle" "2. cümle" ...
 *   -> youtube/output/okunus/<ad>.mp3
 */
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { synthesizeSpeech } from './elevenlabs-tts.mjs';

const [name, ...lines] = process.argv.slice(2);
if (!name || lines.length === 0) {
  console.error('Kullanım: node youtube/scripts/okunus-ornek.mjs <ad> "cümle" ["cümle" ...]');
  process.exit(1);
}

const outDir = path.resolve(process.cwd(), 'youtube/output/okunus', name);
fs.mkdirSync(outDir, { recursive: true });

const files = [];
for (const [i, line] of lines.entries()) {
  const f = path.join(outDir, `${i + 1}.mp3`);
  await synthesizeSpeech(line, f, { verbatim: true });
  files.push(f);
  console.log(`${i + 1}. ${line}`);
}

const inputs = [];
const refs = [];
files.forEach((f, i) => {
  inputs.push('-i', f);
  refs.push(`[${refs.length}:a]`);
  if (i < files.length - 1) {
    inputs.push('-f', 'lavfi', '-t', '1.2', '-i', 'anullsrc=r=44100:cl=mono');
    refs.push(`[${refs.length}:a]`);
  }
});
const out = path.resolve(process.cwd(), 'youtube/output/okunus', `${name}.mp3`);
execFileSync('ffmpeg', ['-v', 'error', '-y', ...inputs, '-filter_complex',
  `${refs.join('')}concat=n=${refs.length}:v=0:a=1[out]`, '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', out]);
console.log(`\nHazır: ${out}`);
