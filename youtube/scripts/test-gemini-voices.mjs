import path from 'path';
import { synthesizeGeminiSpeech } from './gemini-tts.mjs';

const outDir = path.resolve(process.cwd(), 'youtube/output/gemini-samples');

const sampleText =
  "ACKLOG'a doğrudan MCP desteği geldi. Artık SIEM, firewall, CPU, backup ve IT operasyonlarınızı karmaşık sorgular yazmadan tek cümleyle sorgulayabilirsiniz. Canlı demo için [ES] logsiem.com.";

const voices = [
  { name: 'Kore', desc: 'Net, özgüvenli kurumsal kadın sunucu' },
  { name: 'Aoede', desc: 'Sıcak, doğal, akıcı kadın sunucu' },
  { name: 'Orus', desc: 'Güçlü, otoriter kurumsal erkek sunucu' },
  { name: 'Charon', desc: 'Sakin, belgesel/teknoloji anlatımı erkek sunucu' },
];

async function main() {
  for (let i = 0; i < voices.length; i++) {
    const v = voices[i];
    const outFile = path.join(outDir, `0${i + 1}-${v.name.toLowerCase()}.mp3`);
    console.log(`Generating ${v.name} (${v.desc})...`);
    await synthesizeGeminiSpeech(sampleText, outFile, v.name);
    console.log(`  -> READY: ${outFile}`);
    await new Promise((r) => setTimeout(r, 800));
  }
  console.log('\nTamam! youtube/output/gemini-samples/ klasöründeki 4 örneği dinleyip beğendiğiniz sesi seçebilirsiniz.');
}

main().catch((err) => {
  console.error('GEMINI_TTS_ERROR:', err.message);
  process.exit(1);
});
