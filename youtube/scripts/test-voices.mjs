import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';

const outDir = path.resolve(process.cwd(), 'youtube/output/voice-samples');
fs.mkdirSync(outDir, { recursive: true });

// Check which TTS-capable API keys exist in .env.local (names only, never values)
const envPath = path.resolve(process.cwd(), '.env.local');
const foundKeys = [];
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const l of lines) {
    const m = l.match(/^\s*([A-Z0-9_]+)\s*=\s*\S+/);
    if (m && /GEMINI|GOOGLE|OPENAI|ELEVEN|AZURE|TTS|DEEPGRAM/i.test(m[1])) {
      foundKeys.push(m[1]);
    }
  }
}
console.log('Detected TTS-relevant env keys:', foundKeys);

// Natural English+Turkish sentence for multilingual voices (keep native English words!)
const multilingualPart1 =
  "Acklog'a doğrudan MCP desteği geldi. Artık firewall, CPU, backup ve IT operasyonlarınızı tek cümleyle sorgulayabilirsiniz. Canlı demo için,";
const multilingualPart2 = "Logsiem nokta kom.";

// Phonetic version for pure Turkish voice (tr-TR-EmelNeural)
const turkishPhoneticPart1 =
  "Eklog'a doğrudan Em Si Pi desteği geldi. Artık fayırvol, Si Pi Yu, bekap ve Ay Ti operasyonlarınızı tek cümleyle sorgulayabilirsiniz. Canlı demo için,";
const turkishPhoneticPart2 = "Logsiem nokta kom.";

const candidates = [
  { id: '01-brian-multilingual', voice: 'en-US-BrianMultilingualNeural', rate: '+2%', pitch: '-2Hz', p1: multilingualPart1, p2: multilingualPart2, label: 'Brian Multilingual (Derin, sıcak, belgesel tarzı erkek)' },
  { id: '02-andrew-multilingual', voice: 'en-US-AndrewMultilingualNeural', rate: '+2%', pitch: '-2Hz', p1: multilingualPart1, p2: multilingualPart2, label: 'Andrew Multilingual (Modern, enerjik kurumsal erkek)' },
  { id: '03-florian-multilingual', voice: 'de-DE-FlorianMultilingualNeural', rate: '+2%', pitch: '+0Hz', p1: multilingualPart1, p2: multilingualPart2, label: 'Florian Multilingual (Net, teknik anlatım erkek)' },
  { id: '04-emma-multilingual', voice: 'en-US-EmmaMultilingualNeural', rate: '+2%', pitch: '+0Hz', p1: multilingualPart1, p2: multilingualPart2, label: 'Emma Multilingual (Modern, akıcı kurumsal kadın)' },
  { id: '05-emel-turkish', voice: 'tr-TR-EmelNeural', rate: '+3%', pitch: '-2Hz', p1: turkishPhoneticPart1, p2: turkishPhoneticPart2, label: 'Emel Türkçe (Anadili Türkçe, fonetik İngilizce kadın)' },
];

async function synth(text, voice, rate, pitch, outFile) {
  const tts = new MsEdgeTTS();
  await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
  const { audioStream } = tts.toStream(text, { rate, pitch });
  const chunks = [];
  await new Promise((res, rej) => {
    audioStream.on('data', (c) => chunks.push(c));
    audioStream.on('end', res);
    audioStream.on('error', rej);
  });
  fs.writeFileSync(outFile, Buffer.concat(chunks));
}

async function main() {
  const pauseFile = path.join(outDir, '_pause550.mp3');
  execFileSync('ffmpeg', [
    '-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono',
    '-t', '0.55', '-c:a', 'libmp3lame', '-b:a', '96k', pauseFile,
  ], { stdio: 'ignore' });

  for (const c of candidates) {
    try {
      const f1 = path.join(outDir, `${c.id}_p1.mp3`);
      const f2 = path.join(outDir, `${c.id}_p2.mp3`);
      const out = path.join(outDir, `${c.id}.mp3`);
      await synth(c.p1, c.voice, c.rate, c.pitch, f1);
      await synth(c.p2, c.voice, c.rate, c.pitch, f2);
      execFileSync('ffmpeg', [
        '-y', '-i', f1, '-i', pauseFile, '-i', f2,
        '-filter_complex', '[0:a][1:a][2:a]concat=n=3:v=0:a=1[out]',
        '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '96k', out,
      ], { stdio: 'ignore' });
      fs.unlinkSync(f1);
      fs.unlinkSync(f2);
      console.log(`OK: ${c.id}.mp3 (${c.label})`);
    } catch (e) {
      console.log(`FAIL: ${c.id} -> ${e.message}`);
    }
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
