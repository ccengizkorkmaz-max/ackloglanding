import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';

const MODEL = 'gemini-2.5-flash-preview-tts';

export function loadGeminiApiKey() {
  for (const key of ['GEMINI_API_KEY', 'GOOGLE_API_KEY', 'GOOGLE_GENERATIVE_AI_API_KEY']) {
    if (process.env[key]) return process.env[key].trim();
  }
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const m = line.match(/^\s*(GEMINI_API_KEY|GOOGLE_API_KEY|GOOGLE_GENERATIVE_AI_API_KEY)\s*=\s*(.+?)\s*$/);
      if (m) {
        return m[2].replace(/^['"]|['"]$/g, '').trim();
      }
    }
  }
  throw new Error(
    'GEMINI_API_KEY bulunamadi! Lutfen c:\\PROJELER\\Logsiem\\.env.local dosyasina GEMINI_API_KEY=... satirini ekleyin (veya terminalde $env:GEMINI_API_KEY="..." tanimlayin).'
  );
}

const DIRECTOR_INSTRUCTION = `Read the following Turkish technology presentation aloud in a natural, confident, studio-quality Istanbul Turkish broadcast voice (not robotic, natural Turkish stress and rhythm).
Pronunciation rules:
- Pronounce all English technical words and acronyms in crisp, natural English: "ACKLOG" (Ack-log), "MCP" (Em-See-Pee), "Model Context Protocol", "IT" (Eye-Tee, NEVER Turkish "it"), "SIEM" (Seem), "firewall", "CPU" (See-Pee-You), "RAM", "backup", "regex", "Veeam", "SQL".
- Pronounce "logsiem.com" cleanly as "Logsiem nokta kom" (read "logsiem" clearly, then "nokta kom").
- Keep all Turkish words, suffixes, and intonation 100% natural native Turkish.
Read ONLY the text below, with no extra commentary:`;

async function callGeminiTtsOnce(text, voiceName, apiKey) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const body = {
    contents: [
      {
        parts: [{ text: `${DIRECTOR_INSTRUCTION}\n\n${text}` }],
      },
    ],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName,
          },
        },
      },
    },
  };

  for (let attempt = 1; attempt <= 4; attempt++) {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      const json = await res.json();
      const part = json?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);
      if (!part) {
        throw new Error(`Gemini TTS returned no audio data: ${JSON.stringify(json).slice(0, 300)}`);
      }
      return {
        pcmBuffer: Buffer.from(part.inlineData.data, 'base64'),
        mimeType: part.inlineData.mimeType || 'audio/L16;codec=pcm;rate=24000',
      };
    }

    const errText = await res.text();
    if ((res.status === 429 || res.status >= 500) && attempt < 4) {
      const waitMs = attempt * 4000;
      console.log(`  Gemini TTS rate/server status ${res.status}, retrying in ${waitMs / 1000}s...`);
      await new Promise((r) => setTimeout(r, waitMs));
      continue;
    }
    throw new Error(`Gemini TTS HTTP ${res.status}: ${errText.slice(0, 400)}`);
  }
}

function pcmToMp3(pcmBuffer, mimeType, outMp3) {
  const rateMatch = /rate=(\d+)/i.exec(mimeType);
  const sampleRate = rateMatch ? rateMatch[1] : '24000';
  const tmpPcm = `${outMp3}.pcm`;
  fs.writeFileSync(tmpPcm, pcmBuffer);
  try {
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-f', 's16le',
        '-ar', sampleRate,
        '-ac', '1',
        '-i', tmpPcm,
        '-c:a', 'libmp3lame',
        '-b:a', '128k',
        outMp3,
      ],
      { stdio: 'ignore' }
    );
  } finally {
    if (fs.existsSync(tmpPcm)) fs.unlinkSync(tmpPcm);
  }
}

/**
 * Synthesizes text with Gemini 2.5 Flash TTS into an MP3 file.
 * Supports [ES] token for an exact 550ms dramatic silence pause.
 */
export async function synthesizeGeminiSpeech(text, outMp3, voiceName = 'Kore') {
  const apiKey = loadGeminiApiKey();
  const dir = path.dirname(outMp3);
  fs.mkdirSync(dir, { recursive: true });

  const parts = text.split('[ES]').map((s) => s.trim()).filter(Boolean);
  if (parts.length === 1) {
    const { pcmBuffer, mimeType } = await callGeminiTtsOnce(parts[0], voiceName, apiKey);
    pcmToMp3(pcmBuffer, mimeType, outMp3);
    return outMp3;
  }

  const partFiles = [];
  for (let i = 0; i < parts.length; i++) {
    const pf = outMp3.replace(/\.mp3$/i, `_part${i}.mp3`);
    const { pcmBuffer, mimeType } = await callGeminiTtsOnce(parts[i], voiceName, apiKey);
    pcmToMp3(pcmBuffer, mimeType, pf);
    partFiles.push(pf);
    // Gentle spacing between rapid calls
    await new Promise((r) => setTimeout(r, 600));
  }

  const pauseFile = path.join(dir, '_pause550.mp3');
  execFileSync(
    'ffmpeg',
    [
      '-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono',
      '-t', '0.55', '-c:a', 'libmp3lame', '-b:a', '128k', pauseFile,
    ],
    { stdio: 'ignore' }
  );

  const inputs = [];
  const refs = [];
  let idx = 0;
  for (let i = 0; i < partFiles.length; i++) {
    inputs.push('-i', partFiles[i]);
    refs.push(`[${idx}:a]`);
    idx++;
    if (i < partFiles.length - 1) {
      inputs.push('-i', pauseFile);
      refs.push(`[${idx}:a]`);
      idx++;
    }
  }

  execFileSync(
    'ffmpeg',
    [
      '-y', ...inputs,
      '-filter_complex', `${refs.join('')}concat=n=${idx}:v=0:a=1[out]`,
      '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '128k', outMp3,
    ],
    { stdio: 'ignore' }
  );

  for (const pf of partFiles) {
    if (fs.existsSync(pf)) fs.unlinkSync(pf);
  }
  return outMp3;
}
