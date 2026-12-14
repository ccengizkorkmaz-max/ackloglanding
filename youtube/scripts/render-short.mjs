import { createCanvas } from '@napi-rs/canvas';
import { spawn, execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { short01 } from './short-01-script.mjs';
import { synthesizeGeminiSpeech } from './gemini-tts.mjs';

const WIDTH = 1080;
const HEIGHT = 1920;
const FPS = 30;

const script = short01;
const baseOutDir = path.resolve(process.cwd(), `youtube/output/${script.id}`);
const audioDir = path.join(baseOutDir, 'audio');
fs.mkdirSync(audioDir, { recursive: true });

const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t), 3);

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function getDuration(filePath) {
  const out = execFileSync('ffprobe', [
    '-v', 'error',
    '-show_entries', 'format=duration',
    '-of', 'default=noprint_wrappers=1:nokey=1',
    filePath,
  ], { encoding: 'utf8' });
  return parseFloat(out.trim());
}

function getVoiceArg() {
  const args = process.argv.slice(2);
  const idx = args.indexOf('--voice');
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : script.voice;
}

async function generateAudio() {
  const voice = getVoiceArg();
  console.log(`Using Gemini 2.5 Flash TTS voice: ${voice}`);
  const manifestScenes = [];
  let cursor = 0;
  for (const scene of script.scenes) {
    console.log(`Synthesizing ${scene.id}...`);
    const mp3Path = path.join(audioDir, `${scene.id}.mp3`);
    await synthesizeGeminiSpeech(scene.narration, mp3Path, voice);
    const speechDuration = getDuration(mp3Path);
    const padAfter = scene.type === 'cta' ? 0.9 : 0.25;
    const duration = +(speechDuration + padAfter).toFixed(3);
    manifestScenes.push({
      id: scene.id,
      mp3Path,
      speechDuration: +speechDuration.toFixed(3),
      startTime: +cursor.toFixed(3),
      duration,
    });
    cursor += duration;
    console.log(`  -> ${scene.id}: ${speechDuration.toFixed(2)}s`);
    await new Promise((r) => setTimeout(r, 700));
  }
  const manifest = { voice, totalDuration: +cursor.toFixed(3), scenes: manifestScenes };
  fs.writeFileSync(path.join(audioDir, 'manifest.json'), JSON.stringify(manifest, null, 2));
  return manifest;
}

function drawBg(ctx, t) {
  ctx.fillStyle = '#020617';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  const g1 = ctx.createRadialGradient(250 + Math.sin(t * 0.6) * 70, 380, 30, 250, 380, 560);
  g1.addColorStop(0, 'rgba(14, 165, 233, 0.24)');
  g1.addColorStop(1, 'rgba(14, 165, 233, 0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  const g2 = ctx.createRadialGradient(840 + Math.cos(t * 0.5) * 70, 1480, 30, 840, 1480, 540);
  g2.addColorStop(0, 'rgba(99, 102, 241, 0.22)');
  g2.addColorStop(1, 'rgba(99, 102, 241, 0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  ctx.strokeStyle = 'rgba(148, 163, 184, 0.06)';
  ctx.lineWidth = 1;
  const step = 64;
  const off = (t * 16) % step;
  ctx.beginPath();
  for (let x = 0; x < WIDTH; x += step) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, HEIGHT);
  }
  for (let y = -step + off; y < HEIGHT; y += step) {
    ctx.moveTo(0, y);
    ctx.lineTo(WIDTH, y);
  }
  ctx.stroke();
}

function drawTopBar(ctx, t, totalDur) {
  ctx.save();
  // Top brand pill (inside YouTube Shorts top safe zone, below y=90)
  const bw = 380;
  const bx = (WIDTH - bw) / 2;
  const by = 115;
  roundRect(ctx, bx, by, bw, 58, 29);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const pulse = 0.5 + 0.5 * Math.sin(t * 6);
  ctx.beginPath();
  ctx.arc(bx + 34, by + 29, 7, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(52, 211, 153, ${pulse})`;
  ctx.fill();

  ctx.textAlign = 'center';
  ctx.font = '800 24px "Segoe UI", sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText('LOGSIEM  •  ACKLOG MCP', WIDTH / 2 + 12, by + 37);

  // Top thin progress bar
  ctx.fillStyle = 'rgba(255,255,255,0.1)';
  ctx.fillRect(0, 0, WIDTH, 10);
  const grad = ctx.createLinearGradient(0, 0, WIDTH, 0);
  grad.addColorStop(0, '#38bdf8');
  grad.addColorStop(1, '#818cf8');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, WIDTH * clamp(t / totalDur), 10);
  ctx.restore();
}

function drawBadge(ctx, text, y, color = '#38bdf8') {
  ctx.save();
  ctx.font = '800 24px Consolas, monospace';
  const w = ctx.measureText(text).width + 54;
  const h = 50;
  roundRect(ctx, (WIDTH - w) / 2, y, w, h, 25);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.fillText(text, WIDTH / 2, y + 33);
  ctx.restore();
}

function drawShortsSubtitle(ctx, narration, localT, speechDur) {
  // Big punchy 4-5 word chunks positioned at y=1440 (safely above Shorts bottom title/channel overlay!)
  const clean = narration
    .replace(/logsiem nokta com/g, 'logsiem.com');
  const words = clean.split(' ');
  const chunkSize = 5;
  const chunks = [];
  for (let i = 0; i < words.length; i += chunkSize) {
    chunks.push(words.slice(i, i + chunkSize).join(' '));
  }
  const idx = Math.floor(clamp(localT / Math.max(0.1, speechDur), 0, 0.999) * chunks.length);
  const text = chunks[idx] || '';
  if (!text) return;

  ctx.save();
  ctx.font = '900 44px "Segoe UI", sans-serif';
  const lines = wrapText(ctx, text, WIDTH - 140);
  const boxH = lines.length * 58 + 38;
  const boxW = WIDTH - 100;
  const boxX = 50;
  const boxY = 1410;

  roundRect(ctx, boxX, boxY, boxW, boxH, 22);
  ctx.fillStyle = 'rgba(2, 6, 23, 0.88)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  lines.forEach((l, i) => {
    ctx.fillText(l, WIDTH / 2, boxY + 56 + i * 58);
  });
  ctx.restore();
}

function renderScene(ctx, scene, localT) {
  const enter = easeOutCubic(localT / 0.45);
  ctx.save();
  ctx.globalAlpha = enter;
  const dy = (1 - enter) * 35;

  if (scene.type === 'hook') {
    drawBadge(ctx, scene.badge, 320 + dy, scene.accent);
    // Big clock/alert icon pill
    roundRect(ctx, WIDTH / 2 - 170, 410 + dy, 340, 82, 20);
    ctx.fillStyle = 'rgba(239, 68, 68, 0.16)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.5)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.font = '900 38px Consolas, monospace';
    ctx.fillStyle = '#fca5a5';
    ctx.fillText(`⏰  ${scene.topTag}`, WIDTH / 2, 464 + dy);

    ctx.font = '900 78px "Segoe UI", sans-serif';
    const lines = wrapText(ctx, scene.headline, WIDTH - 130);
    lines.forEach((l, i) => {
      ctx.fillStyle = i >= lines.length - 2 ? '#38bdf8' : '#ffffff';
      ctx.fillText(l, WIDTH / 2, 625 + i * 96 + dy);
    });

    // Server status indicator visual
    const sy = 1090 + dy;
    const boxes = ['DB-PROD-01 ✓', 'DB-PROD-02 ?', 'FILE-SRV-01 ?'];
    boxes.forEach((b, i) => {
      const bx = 90 + i * 310;
      const warn = b.includes('?');
      roundRect(ctx, bx, sy, 285, 92, 18);
      ctx.fillStyle = warn ? 'rgba(239, 68, 68, 0.16)' : 'rgba(16, 185, 129, 0.14)';
      ctx.fill();
      ctx.strokeStyle = warn ? '#ef4444' : '#10b981';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.font = '800 26px Consolas, monospace';
      ctx.fillStyle = warn ? '#fca5a5' : '#6ee7b7';
      ctx.fillText(b, bx + 142, sy + 56);
    });
  } else if (scene.type === 'pain') {
    drawBadge(ctx, scene.badge, 310 + dy, '#f87171');
    ctx.textAlign = 'center';
    ctx.font = '900 66px "Segoe UI", sans-serif';
    const lines = wrapText(ctx, scene.headline, WIDTH - 140);
    lines.forEach((l, i) => {
      ctx.fillStyle = '#ffffff';
      ctx.fillText(l, WIDTH / 2, 455 + i * 84 + dy);
    });

    // Ugly query card
    const cy = 670 + dy;
    roundRect(ctx, 80, cy, WIDTH - 160, 320, 26);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.5)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.font = '600 30px Consolas, monospace';
    ctx.fillStyle = '#fca5a5';
    const clines = wrapText(ctx, scene.code, WIDTH - 250);
    clines.forEach((l, i) => ctx.fillText(l, 125, cy + 90 + i * 52));

    // Red animated X slash
    const slashP = easeOutCubic((localT - 1.4) / 0.5);
    if (slashP > 0) {
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(120, cy + 160);
      ctx.lineTo(120 + (WIDTH - 240) * slashP, cy + 160);
      ctx.stroke();
    }

    // Time wasted badge
    roundRect(ctx, WIDTH / 2 - 230, 1055 + dy, 460, 86, 43);
    ctx.fillStyle = 'rgba(239, 68, 68, 0.22)';
    ctx.fill();
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.font = '900 34px Consolas, monospace';
    ctx.fillStyle = '#fca5a5';
    ctx.fillText(`✕  ${scene.timeBadge}`, WIDTH / 2, 1110 + dy);
  } else if (scene.type === 'prompt') {
    drawBadge(ctx, scene.badge, 290 + dy, '#38bdf8');
    ctx.textAlign = 'center';
    ctx.font = '900 76px "Segoe UI", sans-serif';
    const grad = ctx.createLinearGradient(150, 380, 930, 480);
    grad.addColorStop(0, '#67e8f9');
    grad.addColorStop(1, '#818cf8');
    ctx.fillStyle = grad;
    const hlines = wrapText(ctx, scene.headline, WIDTH - 120);
    hlines.forEach((l, i) => ctx.fillText(l, WIDTH / 2, 435 + i * 92 + dy));

    // Chat bubble with typewriter
    const by = 640 + dy;
    roundRect(ctx, 80, by, WIDTH - 160, 390, 30);
    ctx.fillStyle = 'rgba(37, 99, 235, 0.28)';
    ctx.fill();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.font = '800 24px "Segoe UI", sans-serif';
    ctx.fillStyle = '#93c5fd';
    ctx.fillText('SİZ (DOĞAL TÜRKÇE)', 130, by + 68);

    const typed = scene.prompt.slice(0, Math.floor(clamp((localT - 0.5) / 2.6) * scene.prompt.length));
    ctx.font = '800 44px "Segoe UI", sans-serif';
    ctx.fillStyle = '#ffffff';
    const plines = wrapText(ctx, `"${typed}"`, WIDTH - 260);
    plines.forEach((l, i) => ctx.fillText(l, 130, by + 148 + i * 62));

    // MCP execution bar
    const tp = easeOutCubic((localT - 2.6) / 0.5);
    ctx.save();
    ctx.globalAlpha = tp;
    roundRect(ctx, 80, 1080 + dy, WIDTH - 160, 92, 20);
    ctx.fillStyle = 'rgba(2, 6, 23, 0.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.font = '700 28px Consolas, monospace';
    ctx.fillStyle = '#67e8f9';
    ctx.textAlign = 'center';
    ctx.fillText(`mcp:// ${scene.tool}`, WIDTH / 2, 1136 + dy);
    ctx.restore();
  } else if (scene.type === 'result') {
    drawBadge(ctx, scene.badge, 270 + dy, '#34d399');
    ctx.textAlign = 'center';
    ctx.font = '900 62px "Segoe UI", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(scene.headline, WIDTH / 2, 415 + dy);

    scene.rows.forEach((r, idx) => {
      const rp = easeOutCubic((localT - 0.35 - idx * 0.45) / 0.5);
      ctx.save();
      ctx.globalAlpha = rp;
      const ry = 490 + idx * 275 + dy;
      roundRect(ctx, 75, ry, WIDTH - 150, 240, 26);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
      ctx.fill();
      const isCrit = r.tag === 'KRİTİK';
      ctx.strokeStyle = isCrit ? '#ef4444' : '#f59e0b';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.font = '900 38px Consolas, monospace';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(r.host, 120, ry + 78);

      // Tag pill
      roundRect(ctx, WIDTH - 295, ry + 34, 180, 54, 14);
      ctx.fillStyle = isCrit ? 'rgba(239, 68, 68, 0.25)' : 'rgba(245, 158, 11, 0.25)';
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.font = '900 24px "Segoe UI", sans-serif';
      ctx.fillStyle = isCrit ? '#fca5a5' : '#fcd34d';
      ctx.fillText(r.tag, WIDTH - 205, ry + 70);

      ctx.textAlign = 'left';
      ctx.font = '600 34px "Segoe UI", sans-serif';
      ctx.fillStyle = '#cbd5e1';
      const dlines = wrapText(ctx, r.detail, WIDTH - 240);
      dlines.forEach((l, i) => ctx.fillText(l, 120, ry + 148 + i * 46));
      ctx.restore();
    });

    // Green action card
    const ap = easeOutCubic((localT - 1.5) / 0.5);
    ctx.save();
    ctx.globalAlpha = ap;
    roundRect(ctx, 75, 1070 + dy, WIDTH - 150, 145, 24);
    ctx.fillStyle = 'rgba(16, 185, 129, 0.16)';
    ctx.fill();
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.font = '800 34px "Segoe UI", sans-serif';
    ctx.fillStyle = '#6ee7b7';
    const alines = wrapText(ctx, `✓  ${scene.action}`, WIDTH - 220);
    alines.forEach((l, i) => ctx.fillText(l, WIDTH / 2, 1134 + i * 44 + dy));
    ctx.restore();
  } else if (scene.type === 'cta') {
    drawBadge(ctx, scene.badge, 360 + dy, '#38bdf8');
    ctx.textAlign = 'center';
    ctx.font = '900 92px "Segoe UI", sans-serif';
    const grad = ctx.createLinearGradient(150, 480, 930, 660);
    grad.addColorStop(0, '#67e8f9');
    grad.addColorStop(1, '#818cf8');
    ctx.fillStyle = grad;
    const lines = wrapText(ctx, scene.headline, WIDTH - 120);
    lines.forEach((l, i) => ctx.fillText(l, WIDTH / 2, 540 + i * 108 + dy));

    const by = 820 + dy;
    roundRect(ctx, 130, by, WIDTH - 260, 138, 69);
    const bGrad = ctx.createLinearGradient(130, by, WIDTH - 130, by);
    bGrad.addColorStop(0, '#0284c7');
    bGrad.addColorStop(1, '#4f46e5');
    ctx.fillStyle = bGrad;
    ctx.fill();
    ctx.strokeStyle = '#67e8f9';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 58px Consolas, monospace';
    ctx.fillText(scene.url, WIDTH / 2, by + 88);

    ctx.font = '700 38px "Segoe UI", sans-serif';
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(scene.subline, WIDTH / 2, 1060 + dy);
  }

  ctx.restore();
}

async function main() {
  const manifest = await generateAudio();

  // Build SRT
  const fmtSrt = (sec) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = Math.floor(sec % 60);
    const ms = Math.round((sec - Math.floor(sec)) * 1000);
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
  };
  let srt = '';
  manifest.scenes.forEach((ms, i) => {
    const sc = script.scenes[i];
    const clean = (sc.subtitle || sc.narration).replace(/\[ES\]/g, '');
    srt += `${i + 1}\n${fmtSrt(ms.startTime)} --> ${fmtSrt(ms.startTime + ms.speechDuration)}\n${clean}\n\n`;
  });
  fs.writeFileSync(path.join(baseOutDir, `${script.id}.srt`), srt, 'utf8');

  // Master audio + subtle dark-tech bed
  const inputs = [];
  const filters = [];
  manifest.scenes.forEach((ms, i) => {
    inputs.push('-i', ms.mp3Path);
    const d = Math.round(ms.startTime * 1000);
    filters.push(`[${i}:a]adelay=${d}|${d},aformat=sample_fmts=fltp:sample_rates=44100:channel_layouts=stereo[a${i}]`);
  });
  const mix = manifest.scenes.map((_, i) => `[a${i}]`).join('');
  const tot = manifest.totalDuration.toFixed(2);
  const fc =
    filters.join(';') +
    `;${mix}amix=inputs=${manifest.scenes.length}:normalize=0[voice];` +
    `aevalsrc=0.045*(sin(2*PI*110*t)+0.5*sin(2*PI*164.81*t))*(0.65+0.35*sin(2*PI*0.4*t)):s=44100:d=${tot},lowpass=f=420,afade=t=in:st=0:d=1,afade=t=out:st=${Math.max(0, manifest.totalDuration - 1.5).toFixed(2)}:d=1.5[bed];` +
    `[voice][bed]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[outa]`;

  const masterAudio = path.join(baseOutDir, 'master-audio.m4a');
  execFileSync('ffmpeg', ['-y', ...inputs, '-filter_complex', fc, '-map', '[outa]', '-c:a', 'aac', '-b:a', '192k', masterAudio], { stdio: 'inherit' });

  // Render 1080x1920 30fps MP4
  const finalMp4 = path.join(baseOutDir, `${script.id}.mp4`);
  const totalFrames = Math.ceil(manifest.totalDuration * FPS);
  console.log(`Rendering ${totalFrames} vertical frames (${manifest.totalDuration.toFixed(2)}s @ ${FPS}fps)...`);

  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');

  const ffmpeg = spawn('ffmpeg', [
    '-y',
    '-f', 'rawvideo',
    '-vcodec', 'rawvideo',
    '-pix_fmt', 'rgba',
    '-s', `${WIDTH}x${HEIGHT}`,
    '-r', String(FPS),
    '-i', 'pipe:0',
    '-i', masterAudio,
    '-c:v', 'libx264',
    '-preset', 'medium',
    '-crf', '18',
    '-pix_fmt', 'yuv420p',
    '-c:a', 'copy',
    '-shortest',
    '-movflags', '+faststart',
    finalMp4,
  ], { stdio: ['pipe', 'inherit', 'inherit'] });

  let exited = false;
  ffmpeg.on('exit', () => { exited = true; });

  for (let frame = 0; frame < totalFrames; frame++) {
    const globalT = frame / FPS;
    let activeIdx = manifest.scenes.length - 1;
    for (let i = 0; i < manifest.scenes.length; i++) {
      const ms = manifest.scenes[i];
      if (globalT >= ms.startTime && globalT < ms.startTime + ms.duration) {
        activeIdx = i;
        break;
      }
    }
    const ms = manifest.scenes[activeIdx];
    const sc = script.scenes[activeIdx];
    const localT = globalT - ms.startTime;

    drawBg(ctx, globalT);
    const fadeOut = activeIdx < manifest.scenes.length - 1 ? clamp((ms.duration - localT) / 0.18) : 1;
    ctx.save();
    ctx.globalAlpha = fadeOut;
    renderScene(ctx, sc, localT);
    ctx.restore();

    drawTopBar(ctx, globalT, manifest.totalDuration);
    drawShortsSubtitle(ctx, sc.subtitle || sc.narration, localT, ms.speechDuration);

    const img = ctx.getImageData(0, 0, WIDTH, HEIGHT);
    const buf = Buffer.from(img.data.buffer, img.data.byteOffset, img.data.byteLength);
    if (!exited) {
      const ok = ffmpeg.stdin.write(buf);
      if (!ok) await new Promise((r) => ffmpeg.stdin.once('drain', r));
    }
  }
  ffmpeg.stdin.end();
  await new Promise((res, rej) => ffmpeg.on('close', (c) => (c === 0 ? res() : rej(new Error(`ffmpeg exit ${c}`)))));

  // Upload metadata markdown
  const metaMd = `# YouTube Short #1 Yükleme Paketi\n\n- **Dosya:** \`youtube/output/${script.id}/${script.id}.mp4\`\n- **Altyazı:** \`youtube/output/${script.id}/${script.id}.srt\`\n- **Başlık:** \`${script.uploadTitle}\`\n\n## Açıklama\n\`\`\`\n${script.uploadDescription}\n\`\`\`\n\n## Etiketler\n\`\`\`\n${script.tags}\n\`\`\`\n`;
  fs.writeFileSync(path.join(baseOutDir, 'upload-pack.md'), metaMd, 'utf8');

  console.log(`\nSHORT READY: ${finalMp4} (${manifest.totalDuration.toFixed(2)}s)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
