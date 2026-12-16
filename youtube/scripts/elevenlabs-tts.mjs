/**
 * Seslendirme: ElevenLabs, Betül Tuna sesi, eleven_multilingual_v2 (RatingMetre videolarıyla aynı yöntem).
 * - Her metin önceki ve sonraki metinle birlikte gönderilir (previous_text / next_text): tonlama kesintisiz akar.
 * - Baştaki ve sondaki sessizlik kırpılır, ses %10 hızlandırılır (atempo 1.1).
 * - Altyazı TDK yazımıyla kalır; sese yalnız speech() okunuşu gider.
 * - [ES] işareti 0,55 sn bilinçli duraklama bırakır.
 * Anahtar sırası: ELEVENLABS_API_KEY ortam değişkeni, Logsiem/.env.local, RatingMetre api/.env. Anahtar yazdırılmaz.
 * Ham API çıktıları youtube/output/tts-cache/ altında saklanır; aynı metin ikinci kez ücretlendirilmez.
 */
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../..');
const CACHE_DIR = path.join(REPO, 'youtube/output/tts-cache');

export const VOICE_ID = '6GYyziau4Hk8qdg7od5c'; // Betül Tuna
export const VOICE_LABEL = 'ElevenLabs Betül Tuna (eleven_multilingual_v2, atempo 1.1)';
const MODEL = 'eleven_multilingual_v2';
const TEMPO = 1.1;
const PAUSE_SEC = 0.55;

const KEY_FILES = [path.join(REPO, '.env.local'), 'C:/PROJELER/ratingmetre/api/.env'];

let cachedKey;
function apiKey() {
  if (cachedKey) return cachedKey;
  if (process.env.ELEVENLABS_API_KEY) return (cachedKey = process.env.ELEVENLABS_API_KEY.trim());
  for (const file of KEY_FILES) {
    if (!fs.existsSync(file)) continue;
    for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
      const m = line.match(/^\s*ELEVENLABS_API_KEY\s*=\s*(.+?)\s*$/);
      if (m) return (cachedKey = m[1].replace(/^['"]|['"]$/g, ''));
    }
  }
  throw new Error('ELEVENLABS_API_KEY bulunamadı: C:\\PROJELER\\Logsiem\\.env.local dosyasına ekleyin.');
}

// Okunuşlar: yazım altyazıda kalır, ses bu biçimi okur. Yeni terimde tahmin etme, örnek üretip sor.
// Kullanıcı 14.12: aslı İngilizce olan kelimeler İngilizce okunur. ACKLOG "Eklog"; Logsiem Türkçe
// yazıldığı gibi, .com İngilizce "kom". firewall, CPU, RAM ve "Model Context Protocol" yazıldığı gibi
// gönderildiğinde İngilizce okunuyor (dinlenip seçildi), kural gerekmez.
const SPEECH_RULES = [
  [/\blogsiem\.com\b/gi, 'logsiem nokta kom'],
  [/\bLOGSIEM\b/g, 'Logsiem'],
  [/\bACKLOG\b/g, 'Eklog'],
  [/\bMCP\b/g, 'em si pi'],
  [/\bSIEM\b/g, 'siyem'], // kullanıcı 14.12: "sim" değil "siyem"
  [/\bIT\b/g, 'ay ti'],
  // Kullanıcı 16.12: kanun numarası ikişer okunur, "beş bin altı yüz elli bir" değil. 5651'e -> "elli bire".
  [/\b5651\b/g, 'elli altı elli bir'],
  [/\bregex/gi, 'rejeks'],
  [/\bbackup/gi, 'bekap'],
  // MCP araç adları (acklog_search, get_llm_report...): alt çizgi okunmaz, ekranda adı olduğu gibi kalır
  [/\backlog_/g, 'Eklog '],
  [/_llm_/g, ' LLM '],
  [/(?<=[a-z])_(?=[a-z])/g, ' '],
];

export function speech(text) {
  let s = text;
  for (const [re, to] of SPEECH_RULES) s = s.replace(re, to);
  s = s.replace(/(?<=\p{L})['’](?=\p{L})/gu, ''); // Aklog'a -> Akloga
  s = s.replace(/[“”"]/g, '');
  return s.replace(/\s+/g, ' ').trim();
}

function ffmpeg(args) {
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: ['ignore', 'ignore', 'inherit'] });
}

async function fetchRaw(text, previousText, nextText) {
  const body = { text, model_id: MODEL };
  if (previousText) body.previous_text = previousText;
  if (nextText) body.next_text = nextText;
  const hash = crypto.createHash('sha1').update(JSON.stringify([VOICE_ID, MODEL, text, previousText, nextText])).digest('hex').slice(0, 16);
  const raw = path.join(CACHE_DIR, `${hash}.mp3`);
  if (fs.existsSync(raw)) return raw;

  fs.mkdirSync(CACHE_DIR, { recursive: true });
  const url = `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}?output_format=mp3_44100_128`;
  for (let attempt = 1; attempt <= 4; attempt++) {
    let res;
    try {
      res = await fetch(url, {
        method: 'POST',
        headers: { 'xi-api-key': apiKey(), 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
        body: JSON.stringify(body),
      });
    } catch (e) {
      // DNS / bağlantı kopması gibi geçici ağ hataları
      if (attempt === 4) throw e;
      console.log(`  ElevenLabs ağ hatası (${e.cause?.code || e.message}), ${attempt * 10} sn sonra tekrar...`);
      await new Promise((r) => setTimeout(r, attempt * 10000));
      continue;
    }
    if (res.ok) {
      fs.writeFileSync(raw, Buffer.from(await res.arrayBuffer()));
      return raw;
    }
    const err = (await res.text()).slice(0, 300);
    if ((res.status === 429 || res.status >= 500) && attempt < 4) {
      console.log(`  ElevenLabs ${res.status}, ${attempt * 3} sn sonra tekrar...`);
      await new Promise((r) => setTimeout(r, attempt * 3000));
      continue;
    }
    throw new Error(`ElevenLabs HTTP ${res.status}: ${err}`);
  }
}

function trimAndTempo(raw, out) {
  const af =
    'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,' +
    'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.06,areverse,' +
    `atempo=${TEMPO}`;
  ffmpeg(['-i', raw, '-af', af, '-ar', '44100', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '192k', out]);
}

/**
 * Metni seslendirip outPath'e (mp3) yazar.
 * previousText / nextText: komşu sahnelerin metni (yazım hâliyle verilir, okunuşa burada çevrilir).
 * verbatim: true ise okunuş kuralları uygulanmaz, metin olduğu gibi gider (okunuş denemeleri için).
 */
export async function synthesizeSpeech(text, outPath, { previousText = '', nextText = '', verbatim = false } = {}) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const say = verbatim ? (s) => s.replace(/\s+/g, ' ').trim() : speech;
  const parts = text.split('[ES]').map((s) => say(s)).filter(Boolean);
  const prev = say(previousText.replace(/\[ES\]/g, ''));
  const next = say(nextText.replace(/\[ES\]/g, ''));

  const partFiles = [];
  for (let i = 0; i < parts.length; i++) {
    const before = [prev, ...parts.slice(0, i)].filter(Boolean).join(' ');
    const after = [...parts.slice(i + 1), next].filter(Boolean).join(' ');
    const raw = await fetchRaw(parts[i], before, after);
    const pf = parts.length === 1 ? outPath : outPath.replace(/\.mp3$/i, `_part${i}.mp3`);
    trimAndTempo(raw, pf);
    partFiles.push(pf);
  }
  if (parts.length === 1) return outPath;

  const inputs = [];
  const refs = [];
  partFiles.forEach((pf, i) => {
    inputs.push('-i', pf);
    refs.push(`[${refs.length}:a]`);
    if (i < partFiles.length - 1) {
      inputs.push('-f', 'lavfi', '-t', String(PAUSE_SEC), '-i', 'anullsrc=r=44100:cl=mono');
      refs.push(`[${refs.length}:a]`);
    }
  });
  ffmpeg([...inputs, '-filter_complex', `${refs.join('')}concat=n=${refs.length}:v=0:a=1[out]`,
    '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', outPath]);
  partFiles.forEach((pf) => fs.unlinkSync(pf));
  return outPath;
}
