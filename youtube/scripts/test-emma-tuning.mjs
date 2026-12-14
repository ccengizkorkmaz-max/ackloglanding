import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';

const outDir = path.resolve(process.cwd(), 'youtube/output/voice-samples');
fs.mkdirSync(outDir, { recursive: true });

const VOICE = 'en-US-EmmaMultilingualNeural';
const RATE = '+1%';
const PITCH = '-1Hz';

const variants = [
  {
    id: 'emma-A-tr-locale',
    locale: 'tr-TR',
    p1: "Acklog'a doğrudan MCP desteği geldi. Artık SIEM, firewall, CPU, backup ve IT operasyonlarınızı tek cümleyle sorgulayabilirsiniz. Canlı demo için,",
    p2: 'Logsiem nokta kom.',
  },
  {
    id: 'emma-B-ssml-lang',
    locale: 'tr-TR',
    p1: '<lang xml:lang="en-US">Acklog</lang>\'a doğrudan <lang xml:lang="en-US">MCP</lang> desteği geldi. Artık <lang xml:lang="en-US">SIEM</lang>, <lang xml:lang="en-US">firewall</lang>, <lang xml:lang="en-US">CPU</lang>, <lang xml:lang="en-US">backup</lang> ve <lang xml:lang="en-US">IT</lang> operasyonlarınızı tek cümleyle sorgulayabilirsiniz. Canlı demo için,',
    p2: 'Logsiem nokta kom.',
  },
  {
    id: 'emma-C-phonetic-hybrid',
    locale: 'tr-TR',
    p1: "Eklog'a doğrudan Em Si Pi desteği geldi. Artık Siyem, fayırvol, Si Pi Yu, bekap ve Ay Ti operasyonlarınızı tek cümleyle sorgulayabilirsiniz. Canlı demo için,",
    p2: 'Logsiem nokta kom.',
  },
];

async function synth(text, locale, outFile) {
  const tts = new MsEdgeTTS();
  await tts.setMetadata(VOICE, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3, {
    voiceLocale: locale,
  });
  const { audioStream } = tts.toStream(text, { rate: RATE, pitch: PITCH });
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

  for (const v of variants) {
    try {
      const f1 = path.join(outDir, `${v.id}_p1.mp3`);
      const f2 = path.join(outDir, `${v.id}_p2.mp3`);
      const out = path.join(outDir, `${v.id}.mp3`);
      await synth(v.p1, v.locale, f1);
      await synth(v.p2, v.locale, f2);
      execFileSync('ffmpeg', [
        '-y', '-i', f1, '-i', pauseFile, '-i', f2,
        '-filter_complex', '[0:a][1:a][2:a]concat=n=3:v=0:a=1[out]',
        '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '96k', out,
      ], { stdio: 'ignore' });
      fs.unlinkSync(f1);
      fs.unlinkSync(f2);
      console.log(`OK: ${v.id}.mp3`);
    } catch (e) {
      console.log(`FAIL: ${v.id} -> ${e.message}`);
    }
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
