/**
 * Bir bölümü (episodes/<id>.mjs) videoya çevirir: uzun video 1920x1080, Shorts 1080x1920, 30 fps.
 * Önce `make-audio.mjs <id>` çalışmış olmalı (sahne süreleri seslendirmeden gelir).
 *
 *   node youtube/scripts/render-episode.mjs <id>            -> output/episodes/<id>/<id>.mp4 + .srt
 *   node youtube/scripts/render-episode.mjs <id> --sheet    -> her sahnenin son hâli tek görselde (sheet.png)
 *
 * Hız: arka plan bir kez çizilir; animasyon olmayan karelerde önceki kare yeniden kullanılır.
 */
import { createCanvas } from '@napi-rs/canvas';
import { spawn, execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { loadEpisode, validateEpisode, episodeDir, subtitleText, periodLabel } from './episode-lib.mjs';

const id = process.argv[2];
const SHEET = process.argv.includes('--sheet');
const ep = await loadEpisode(id);
validateEpisode(ep, id, { forRender: true });

const LONG = ep.kind === 'long';
const W = LONG ? 1920 : 1080;
const H = LONG ? 1080 : 1920;
const FPS = 30;
const OUT = episodeDir(id);
const manifest = JSON.parse(fs.readFileSync(path.join(OUT, 'audio', 'manifest.json'), 'utf8'));
manifest.scenes.forEach((m, i) => {
  if (m.id !== ep.scenes[i]?.id) throw new Error(`Ses manifest'i güncel değil (${m.id} != ${ep.scenes[i]?.id}): make-audio.mjs ${id} çalıştırın`);
});

const SANS = '"Segoe UI", sans-serif';
const MONO = 'Consolas, monospace';
const C = {
  text: '#f8fafc', soft: '#cbd5e1', muted: '#94a3b8', dim: '#64748b',
  cyan: '#38bdf8', indigo: '#818cf8', green: '#6ee7b7', amber: '#fbbf24', red: '#f87171',
  panel: 'rgba(15, 23, 42, 0.92)', panelDeep: 'rgba(2, 6, 23, 0.88)', stroke: 'rgba(56, 189, 248, 0.32)',
};
const ACCENT = ep.accent || C.cyan;

// ---------- yardımcılar ----------
const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const easeOut = (t) => 1 - Math.pow(1 - clamp(t), 3);
const font = (weight, px, fam = SANS) => `${weight} ${Math.round(px)}px ${fam}`;

// Kare önbelleği: animasyon sürmüyorsa kare, sıradaki animasyonun başlangıcına (nextEvent) kadar
// aynı kalır ve yeniden çizilmez.
let animating = false;
let nextEvent = Infinity;
function prog(t, start, dur = 0.5) {
  const raw = (t - start) / dur;
  if (raw > 0 && raw < 1) animating = true;
  else if (raw <= 0) nextEvent = Math.min(nextEvent, start);
  return easeOut(raw);
}

function roundRect(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function panel(ctx, x, y, w, h, { r = 22, fill = C.panel, stroke = C.stroke, lw = 1.6 } = {}) {
  roundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

function wrap(ctx, text, maxW) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = '';
  for (let word of words) {
    while (ctx.measureText(word).width > maxW && word.length > 4) {
      // tek kelime sığmıyorsa böl (uzun sorgu, URL)
      let cut = word.length - 1;
      while (cut > 1 && ctx.measureText(word.slice(0, cut)).width > maxW) cut--;
      if (cur) { lines.push(cur); cur = ''; }
      lines.push(word.slice(0, cut));
      word = word.slice(cut);
    }
    const test = cur ? `${cur} ${word}` : word;
    if (ctx.measureText(test).width > maxW && cur) {
      lines.push(cur);
      cur = word;
    } else cur = test;
  }
  if (cur) lines.push(cur);
  return lines;
}

// Satırları dengeler: aynı satır sayısını veren en dar genişliği arar (son satırda tek kelime kalmaz).
function balanced(ctx, text, maxW, n) {
  if (n < 2) return wrap(ctx, text, maxW);
  let lo = maxW / n;
  let hi = maxW;
  for (let k = 0; k < 14; k++) {
    const mid = (lo + hi) / 2;
    if (wrap(ctx, text, mid).length <= n) hi = mid;
    else lo = mid;
  }
  return wrap(ctx, text, hi);
}

// Metni en çok maxLines satıra sığacak en büyük puntoyla böler.
function fit(ctx, text, { maxW, maxLines = 1, size, min = 16, weight = 700, fam = SANS, balance = false }) {
  for (let s = size; s >= min; s -= 2) {
    ctx.font = font(weight, s, fam);
    const lines = wrap(ctx, text, maxW);
    if (lines.length <= maxLines) return { lines: balance ? balanced(ctx, text, maxW, lines.length) : lines, size: s };
  }
  ctx.font = font(weight, min, fam);
  const lines = wrap(ctx, text, maxW);
  if (lines.length > maxLines) {
    lines.length = maxLines;
    lines[maxLines - 1] = lines[maxLines - 1].replace(/\s*\S*$/, '') + '…';
  }
  return { lines, size: min };
}

function drawLines(ctx, lines, x, y, lh) {
  lines.forEach((l, i) => ctx.fillText(l, x, y + i * lh));
}

function badge(ctx, text, cx, y, color = ACCENT, px = LONG ? 18 : 26) {
  ctx.save();
  ctx.font = font(700, px, MONO);
  const w = ctx.measureText(text).width + px * 2.4;
  const h = px * 2.2;
  roundRect(ctx, cx - w / 2, y, w, h, h / 2);
  ctx.fillStyle = 'rgba(14, 165, 233, 0.12)';
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.fillText(text, cx, y + h * 0.66);
  ctx.restore();
  return y + h;
}

// Sıralı açılış zamanları: n öğe konuşmanın ilk %75'ine yayılır.
function reveals(n, d, start = 0.45) {
  const span = Math.max(0.5, d * 0.75 - start);
  const step = n > 1 ? Math.min(span / n, 6) : 0;
  return Array.from({ length: n }, (_, i) => start + i * step);
}

// ---------- arka plan ve çerçeve ----------
const bgCanvas = createCanvas(W, H);
{
  const b = bgCanvas.getContext('2d');
  b.fillStyle = '#020617';
  b.fillRect(0, 0, W, H);
  const glow = (x, y, r, rgba) => {
    const g = b.createRadialGradient(x, y, 20, x, y, r);
    g.addColorStop(0, rgba);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    b.fillStyle = g;
    b.fillRect(0, 0, W, H);
  };
  glow(W * 0.18, H * 0.2, LONG ? 600 : 700, 'rgba(14, 165, 233, 0.18)');
  glow(W * 0.82, H * 0.8, LONG ? 580 : 700, 'rgba(99, 102, 241, 0.16)');
  b.strokeStyle = 'rgba(148, 163, 184, 0.05)';
  b.lineWidth = 1;
  b.beginPath();
  for (let x = 0; x < W; x += 64) { b.moveTo(x, 0); b.lineTo(x, H); }
  for (let y = 0; y < H; y += 64) { b.moveTo(0, y); b.lineTo(W, y); }
  b.stroke();
}

function chapterAt(t) {
  if (!LONG || !ep.chapters?.length) return null;
  const start = Object.fromEntries(manifest.scenes.map((s) => [s.id, s.startTime]));
  let cur = null;
  for (const c of ep.chapters) if (start[c.from] <= t + 1e-6) cur = c;
  return cur;
}

function drawChrome(ctx, t) {
  ctx.save();
  const s = LONG ? 1 : 1.25;
  const sx = LONG ? 64 : (W / 2 - 150 * s);
  const sy = LONG ? 42 : 112;
  // kalkan + LOGSIEM
  ctx.strokeStyle = C.cyan;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(sx + 18 * s, sy);
  ctx.lineTo(sx + 36 * s, sy + 8 * s);
  ctx.lineTo(sx + 36 * s, sy + 24 * s);
  ctx.quadraticCurveTo(sx + 36 * s, sy + 38 * s, sx + 18 * s, sy + 44 * s);
  ctx.quadraticCurveTo(sx, sy + 38 * s, sx, sy + 24 * s);
  ctx.lineTo(sx, sy + 8 * s);
  ctx.closePath();
  ctx.fillStyle = 'rgba(14, 165, 233, 0.15)';
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = C.cyan;
  ctx.font = font('bold', 18 * s, MONO);
  ctx.fillText('>_', sx + 8 * s, sy + 27 * s);
  ctx.fillStyle = C.text;
  ctx.font = font(900, 28 * s);
  ctx.fillText('LOGSIEM', sx + 48 * s, sy + 31 * s);
  ctx.fillStyle = C.dim;
  ctx.font = font(600, 14 * s);
  ctx.fillText('ACKLOG', sx + 180 * s, sy + 30 * s);

  if (LONG) {
    const ch = chapterAt(t);
    const label = ch ? ch.title : ep.chromeLabel || 'ACKLOG';
    ctx.font = font(600, 16);
    const pw = Math.min(760, ctx.measureText(label).width + 48);
    const px = W - pw - 64;
    panel(ctx, px, 44, pw, 40, { r: 20, fill: 'rgba(15, 23, 42, 0.85)', stroke: 'rgba(56, 189, 248, 0.3)', lw: 1.2 });
    ctx.fillStyle = C.soft;
    ctx.textAlign = 'center';
    ctx.fillText(label, px + pw / 2, 70);
    // ilerleme çubuğu (tam piksele yuvarlanır: kare önbelleği için)
    const p = Math.round(W * clamp(t / manifest.totalDuration));
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(0, H - 8, W, 8);
    const g = ctx.createLinearGradient(0, 0, W, 0);
    g.addColorStop(0, '#0ea5e9');
    g.addColorStop(1, '#6366f1');
    ctx.fillStyle = g;
    ctx.fillRect(0, H - 8, p, 8);
  }
  ctx.restore();
}

// ---------- altyazı ----------
const SUB = LONG
  ? { px: 30, weight: 600, maxW: 1560, lines: 1, y: H - 98, lh: 0 }
  : { px: 44, weight: 800, maxW: 900, lines: 2, y: 1410, lh: 56 };
const measureCanvas = createCanvas(10, 10).getContext('2d');

// Altyazı metnini ekrana sığan parçalara böler; her parçanın süresi karakter sayısıyla orantılı.
function subtitleChunks(text) {
  measureCanvas.font = font(SUB.weight, SUB.px);
  const words = text.split(' ');
  const chunks = [];
  let cur = [];
  const fits = (ws) => wrap(measureCanvas, ws.join(' '), SUB.maxW).length <= SUB.lines;
  for (const w of words) {
    if (cur.length && !fits([...cur, w])) {
      chunks.push(cur.join(' '));
      cur = [];
    }
    cur.push(w);
    // noktalama işaretinde, parça yeterince doluysa kes
    const filled = measureCanvas.measureText(cur.join(' ')).width / (SUB.maxW * SUB.lines);
    if (/[.!?:;]$/.test(w) && filled > 0.45) {
      chunks.push(cur.join(' '));
      cur = [];
    }
  }
  if (cur.length) chunks.push(cur.join(' '));
  // Tek ya da iki kelimelik artık parçayı önceki parçayla dengele ("... ayarı" / "değiştirmiyor.")
  for (let i = 1; i < chunks.length; i++) {
    const prev = chunks[i - 1].split(' ');
    const curW = chunks[i].split(' ');
    if (curW.length > 2 || /[.!?:;]$/.test(prev[prev.length - 1])) continue;
    const all = [...prev, ...curW];
    let best = null;
    for (let k = 1; k < all.length; k++) {
      const a = all.slice(0, k);
      const b = all.slice(k);
      if (!fits(a) || !fits(b)) continue;
      const diff = Math.abs(a.join(' ').length - b.join(' ').length);
      if (!best || diff < best.diff) best = { k, diff };
    }
    if (best) {
      chunks[i - 1] = all.slice(0, best.k).join(' ');
      chunks[i] = all.slice(best.k).join(' ');
    }
  }
  const total = chunks.reduce((a, c) => a + c.length, 0);
  let acc = 0;
  return chunks.map((c) => {
    const from = acc / total;
    acc += c.length;
    return { text: c, from, to: acc / total };
  });
}
const sceneChunks = ep.scenes.map((s) => subtitleChunks(subtitleText(s)));

function subtitleIndex(i, localT) {
  const frac = localT / Math.max(0.1, manifest.scenes[i].speechDuration);
  if (frac >= 1) return -1;
  return sceneChunks[i].findIndex((c) => frac >= c.from && frac < c.to);
}

function drawSubtitle(ctx, i, idx) {
  if (idx < 0) return;
  const text = sceneChunks[i][idx].text;
  ctx.save();
  ctx.font = font(SUB.weight, SUB.px);
  const lines = wrap(ctx, text, SUB.maxW);
  const tw = Math.max(...lines.map((l) => ctx.measureText(l).width));
  const bw = Math.min(W - 80, tw + 64);
  const bh = LONG ? 60 : 40 + lines.length * SUB.lh;
  panel(ctx, (W - bw) / 2, SUB.y, bw, bh, { r: 16, fill: 'rgba(2, 6, 23, 0.86)', stroke: 'rgba(56, 189, 248, 0.25)', lw: 1.2 });
  ctx.fillStyle = C.text;
  ctx.textAlign = 'center';
  if (LONG) ctx.fillText(lines[0], W / 2, SUB.y + 40);
  else drawLines(ctx, lines, W / 2, SUB.y + 62, SUB.lh);
  ctx.restore();
}

// ---------- ortak başlık ----------
const CONTENT_BOTTOM = LONG ? 950 : 1370;
const CW = LONG ? 1600 : 960; // içerik genişliği
const CX = (W - CW) / 2;

function header(ctx, scene, t) {
  const a = prog(t, 0, 0.45);
  ctx.save();
  ctx.globalAlpha *= a;
  let y = LONG ? 112 : 230;
  if (scene.badge) y = badge(ctx, scene.badge, W / 2, y) + (LONG ? 22 : 34);
  else y += LONG ? 8 : 20;
  const f = fit(ctx, scene.headline || '', { maxW: LONG ? 1640 : 960, maxLines: LONG ? 2 : 3, size: LONG ? 56 : 74, min: LONG ? 38 : 50, weight: 900, balance: true });
  ctx.fillStyle = C.text;
  ctx.textAlign = 'center';
  const lh = f.size * 1.16;
  drawLines(ctx, f.lines, W / 2, y + f.size, lh);
  ctx.restore();
  return y + f.size + (f.lines.length - 1) * lh + (LONG ? 44 : 60);
}

function note(ctx, text, y, t, start) {
  if (!text) return;
  const a = prog(t, start, 0.5);
  ctx.save();
  ctx.globalAlpha *= a;
  const f = fit(ctx, text, { maxW: CW, maxLines: LONG ? 2 : 3, size: LONG ? 26 : 36, min: LONG ? 20 : 28, weight: 600 });
  ctx.fillStyle = C.green;
  ctx.textAlign = 'center';
  drawLines(ctx, f.lines, W / 2, y + f.size, f.size * 1.3);
  ctx.restore();
}

// ---------- sahneler ----------
function sceneTitle(ctx, s, t) {
  // soyut log satırları (veri değil, doku)
  ctx.save();
  for (let i = 0; i < 14; i++) {
    const y = 150 + i * 62;
    const w = 300 + ((i * 197) % 900);
    ctx.fillStyle = i % 4 === 0 ? 'rgba(248, 113, 113, 0.07)' : 'rgba(56, 189, 248, 0.05)';
    roundRect(ctx, 90 + ((i * 131) % 400), y, w, 14, 7);
    ctx.fill();
  }
  ctx.restore();
  const a = prog(t, 0, 0.7);
  ctx.save();
  ctx.globalAlpha *= a;
  const dy = (1 - a) * 30;
  let y = 250 + dy;
  if (s.badge) y = badge(ctx, s.badge, W / 2, y, ACCENT) + 40;
  const f = fit(ctx, s.headline, { maxW: 1600, maxLines: 3, size: 84, min: 54, weight: 900, balance: true });
  ctx.textAlign = 'center';
  const lh = f.size * 1.14;
  f.lines.forEach((l, i) => {
    ctx.font = font(900, f.size);
    ctx.fillStyle = i === f.lines.length - 1 ? ACCENT : C.text;
    ctx.fillText(l, W / 2, y + f.size + i * lh);
  });
  y += f.size + (f.lines.length - 1) * lh + 70;
  if (s.subline) {
    const b = prog(t, 0.6, 0.6);
    ctx.globalAlpha = a * b;
    const g = fit(ctx, s.subline, { maxW: 1500, maxLines: 2, size: 36, min: 26, weight: 600, balance: true });
    ctx.fillStyle = C.soft;
    drawLines(ctx, g.lines, W / 2, y, g.size * 1.3);
  }
  ctx.restore();
}

function sceneSection(ctx, s, t) {
  const a = prog(t, 0, 0.6);
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.textAlign = 'center';
  ctx.font = font(900, 230);
  ctx.lineWidth = 3;
  ctx.strokeStyle = ACCENT;
  ctx.globalAlpha = a * 0.55;
  ctx.strokeText(s.index || '', W / 2, 470);
  ctx.globalAlpha = a;
  const f = fit(ctx, s.headline, { maxW: 1500, maxLines: 2, size: 66, min: 44, weight: 900, balance: true });
  ctx.fillStyle = C.text;
  drawLines(ctx, f.lines, W / 2, 600, f.size * 1.15);
  let y = 600 + (f.lines.length - 1) * f.size * 1.15;
  const lw = 220 * prog(t, 0.25, 0.6);
  ctx.fillStyle = ACCENT;
  ctx.fillRect(W / 2 - lw / 2, y + 38, lw, 4);
  if (s.subline) {
    const g = fit(ctx, s.subline, { maxW: 1400, maxLines: 2, size: 32, min: 24, weight: 600 });
    ctx.fillStyle = C.soft;
    drawLines(ctx, g.lines, W / 2, y + 110, g.size * 1.3);
  }
  ctx.restore();
}

function numberDot(ctx, cx, cy, r, label, color = ACCENT) {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(14, 165, 233, 0.14)';
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.font = font(800, r * 0.95);
  ctx.fillText(label, cx, cy + r * 0.34);
}

// bullets ve steps: numaralı kart listesi
function sceneList(ctx, s, t, d, { items, numbered = true }) {
  const top = header(ctx, s, t);
  const n = items.length;
  const gap = LONG ? 18 : 26;
  const avail = CONTENT_BOTTOM - top - (s.note ? (LONG ? 70 : 110) : 0);
  const ch = Math.min(LONG ? 128 : 230, (avail - gap * (n - 1)) / n);
  const times = reveals(n, d);
  items.forEach((it, i) => {
    const a = prog(t, times[i], 0.5);
    if (a <= 0) return;
    ctx.save();
    ctx.globalAlpha *= a;
    const y = top + i * (ch + gap) + (1 - a) * 18;
    panel(ctx, CX, y, CW, ch, { r: 18, fill: 'rgba(15, 23, 42, 0.88)', stroke: 'rgba(148, 163, 184, 0.18)' });
    const r = LONG ? Math.min(30, ch * 0.28) : 40;
    const tx = CX + (numbered ? r * 2 + (LONG ? 56 : 60) : 40);
    if (numbered) numberDot(ctx, CX + 28 + r, y + ch / 2, r, String(i + 1));
    const title = typeof it === 'string' ? it : it.text;
    const sub = typeof it === 'string' ? '' : it.sub || '';
    const tw = CX + CW - 36 - tx;
    ctx.textAlign = 'left';
    const head = fit(ctx, title, { maxW: tw, maxLines: sub ? 1 : 2, size: LONG ? 34 : 46, min: LONG ? 24 : 34, weight: 750 });
    const body = sub ? fit(ctx, sub, { maxW: tw, maxLines: LONG ? 2 : 3, size: LONG ? 25 : 36, min: LONG ? 19 : 28, weight: 500 }) : null;
    const blockH = head.lines.length * head.size * 1.2 + (body ? 10 + body.lines.length * body.size * 1.3 : 0);
    let yy = y + (ch - blockH) / 2 + head.size * 0.92;
    ctx.font = font(750, head.size);
    ctx.fillStyle = C.text;
    drawLines(ctx, head.lines, tx, yy, head.size * 1.2);
    if (body) {
      yy += (head.lines.length - 1) * head.size * 1.2 + 12 + body.size * 1.05;
      ctx.font = font(500, body.size);
      ctx.fillStyle = C.soft;
      drawLines(ctx, body.lines, tx, yy, body.size * 1.3);
    }
    ctx.restore();
  });
  note(ctx, s.note, CONTENT_BOTTOM - (LONG ? 58 : 100), t, times[n - 1] + 0.6);
}

function sceneTable(ctx, s, t, d) {
  const top = header(ctx, s, t);
  const cols = s.columns;
  const rows = s.rows;
  ctx.font = font(600, 26);
  // sütun genişlikleri içeriğe göre
  const want = cols.map((c, j) => Math.max(ctx.measureText(c).width, ...rows.map((r) => ctx.measureText(String(r[j] ?? '')).width)) + 48);
  const sum = want.reduce((a, b) => a + b, 0);
  const widths = want.map((w) => (w / sum) * CW);
  const headH = 62;
  const avail = CONTENT_BOTTOM - top - headH - (s.note ? 70 : 0);
  const rh = Math.min(92, avail / rows.length);
  const a0 = prog(t, 0.2, 0.5);
  ctx.save();
  ctx.globalAlpha *= a0;
  panel(ctx, CX, top, CW, headH + rh * rows.length, { r: 18, fill: 'rgba(15, 23, 42, 0.9)' });
  roundRect(ctx, CX, top, CW, headH, 18);
  ctx.fillStyle = 'rgba(14, 165, 233, 0.16)';
  ctx.fill();
  let x = CX;
  ctx.textAlign = 'left';
  cols.forEach((c, j) => {
    ctx.fillStyle = ACCENT;
    const f = fit(ctx, c, { maxW: widths[j] - 36, maxLines: 1, size: 24, min: 16, weight: 800 });
    ctx.font = font(800, f.size);
    ctx.fillText(f.lines[0] ?? '', x + 24, top + 40);
    x += widths[j];
  });
  ctx.restore();
  const times = reveals(rows.length, d, 0.6);
  rows.forEach((r, i) => {
    const a = prog(t, times[i], 0.45);
    if (a <= 0) return;
    ctx.save();
    ctx.globalAlpha *= a;
    const y = top + headH + i * rh;
    if (i % 2 === 1) {
      ctx.fillStyle = 'rgba(148, 163, 184, 0.05)';
      ctx.fillRect(CX + 2, y, CW - 4, rh);
    }
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
    ctx.beginPath();
    ctx.moveTo(CX + 16, y);
    ctx.lineTo(CX + CW - 16, y);
    ctx.stroke();
    let xx = CX;
    r.forEach((cell, j) => {
      const f = fit(ctx, String(cell ?? ''), { maxW: widths[j] - 40, maxLines: 2, size: 26, min: 18, weight: j === 0 ? 700 : 500 });
      ctx.font = font(j === 0 ? 700 : 500, f.size);
      ctx.fillStyle = j === 0 ? C.text : C.soft;
      const lh = f.size * 1.22;
      drawLines(ctx, f.lines, xx + 24, y + rh / 2 - ((f.lines.length - 1) * lh) / 2 + f.size * 0.36, lh);
      xx += widths[j];
    });
    ctx.restore();
  });
  note(ctx, s.note, top + headH + rh * rows.length + 22, t, times.at(-1) + 0.6);
}

function sceneLaw(ctx, s, t) {
  const a = prog(t, 0, 0.6);
  ctx.save();
  ctx.globalAlpha *= a;
  const by = badge(ctx, s.source, W / 2, LONG ? 150 : 300, C.amber);
  const q = fit(ctx, s.quote, { maxW: CW - 160, maxLines: LONG ? 7 : 11, size: LONG ? 38 : 48, min: LONG ? 26 : 34, weight: 500, fam: 'Georgia, serif' });
  const lh = q.size * 1.42;
  const ph = q.lines.length * lh + 110;
  const py = by + (LONG ? 50 : 70);
  panel(ctx, CX, py, CW, ph, { r: 24, fill: 'rgba(30, 27, 15, 0.55)', stroke: 'rgba(251, 191, 36, 0.35)' });
  ctx.fillStyle = 'rgba(251, 191, 36, 0.45)';
  ctx.font = font(900, LONG ? 120 : 150, 'Georgia, serif');
  ctx.textAlign = 'left';
  ctx.fillText('“', CX + 28, py + (LONG ? 100 : 120));
  ctx.font = font(500, q.size, 'Georgia, serif');
  ctx.fillStyle = '#fef3c7';
  drawLines(ctx, q.lines, CX + 110, py + 60 + q.size, lh);
  ctx.restore();
  note(ctx, s.note, py + ph + 28, t, 1.2);
}

const KEYWORDS = /^(config|set|edit|next|end|unset|show|get|execute|diagnose)\b/;
function codeColor(line, lang) {
  const tr = line.trim();
  if (tr.startsWith('#') || tr.startsWith('//')) return C.dim;
  if (lang === 'fortios' && KEYWORDS.test(tr)) return tr.startsWith('set') ? C.cyan : C.indigo;
  if (lang === 'powershell' && /^[A-Z][a-z]+-[A-Za-z]+/.test(tr)) return C.cyan;
  return C.soft;
}

function sceneCode(ctx, s, t, d) {
  const head = s.headline ? header(ctx, s, t) : (LONG ? 160 : 320);
  const lines = s.lines;
  const noteH = s.note ? (LONG ? 70 : 110) : 0;
  const avail = CONTENT_BOTTOM - head - noteH;
  // punto alana göre: kısa kodda büyük, uzun kodda küçülür
  const px = clamp((avail - 110) / (lines.length * 1.55), LONG ? 22 : 26, LONG ? 36 : 42);
  const lh = px * 1.55;
  const wh = 70 + lines.length * lh + 30;
  const top = LONG ? head : head + Math.max(0, (avail - wh) / 2);
  const a = prog(t, 0.2, 0.5);
  ctx.save();
  ctx.globalAlpha *= a;
  panel(ctx, CX, top, CW, wh, { r: 20, fill: 'rgba(2, 6, 23, 0.94)' });
  roundRect(ctx, CX, top, CW, 52, 20);
  ctx.fillStyle = 'rgba(30, 41, 59, 0.9)';
  ctx.fill();
  [['#ef4444', 30], ['#eab308', 54], ['#22c55e', 78]].forEach(([c, dx]) => {
    ctx.beginPath();
    ctx.arc(CX + dx, top + 26, 7, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });
  ctx.fillStyle = C.muted;
  ctx.font = font(600, LONG ? 17 : 22, MONO);
  ctx.textAlign = 'left';
  ctx.fillText({ fortios: 'FortiGate CLI', powershell: 'PowerShell', text: '' }[s.lang] ?? s.lang ?? '', CX + 110, top + 33);
  const times = reveals(lines.length, d * 0.8, 0.5);
  lines.forEach((l, i) => {
    const b = prog(t, times[i], 0.3);
    if (b <= 0 || !l.trim()) return;
    ctx.globalAlpha = a * b;
    ctx.fillStyle = codeColor(l, s.lang);
    const f = fit(ctx, l, { maxW: CW - 80, maxLines: 1, size: px, min: Math.round(px * 0.7), weight: 500, fam: MONO });
    ctx.font = font(500, f.size, MONO);
    ctx.fillText(f.lines[0] ?? '', CX + 40, top + 52 + 34 + i * lh);
  });
  ctx.restore();
  note(ctx, s.note, top + wh + 26, t, times.at(-1) + 0.6);
}

function sceneEvent(ctx, s, t, d) {
  const top = header(ctx, s, t);
  const fields = s.fields;
  const rh = Math.min(LONG ? 74 : 110, (CONTENT_BOTTOM - top - 70 - (s.note ? 70 : 0)) / fields.length);
  const ph = 60 + fields.length * rh + 20;
  const a = prog(t, 0.2, 0.5);
  ctx.save();
  ctx.globalAlpha *= a;
  panel(ctx, CX, top, CW, ph, { r: 20 });
  ctx.fillStyle = C.muted;
  ctx.font = font(700, LONG ? 18 : 24, MONO);
  ctx.textAlign = 'left';
  ctx.fillText(s.source || 'Olay Görüntüleyicisi', CX + 32, top + 38);
  const keyW = LONG ? 420 : 380;
  const times = reveals(fields.length, d, 0.6);
  fields.forEach((f, i) => {
    const b = prog(t, times[i], 0.4);
    if (b <= 0) return;
    ctx.globalAlpha = a * b;
    const y = top + 60 + i * rh;
    if (f.hl) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.10)';
      ctx.fillRect(CX + 10, y + 4, CW - 20, rh - 8);
      ctx.fillStyle = ACCENT;
      ctx.fillRect(CX + 10, y + 4, 5, rh - 8);
    }
    const k = fit(ctx, f.key, { maxW: keyW - 50, maxLines: 1, size: LONG ? 24 : 30, min: 16, weight: 600, fam: MONO });
    ctx.font = font(600, k.size, MONO);
    ctx.fillStyle = C.muted;
    ctx.fillText(k.lines[0] ?? '', CX + 36, y + rh / 2 + k.size * 0.36);
    const v = fit(ctx, String(f.value), { maxW: CW - keyW - 60, maxLines: LONG ? 1 : 2, size: LONG ? 27 : 32, min: 18, weight: 700 });
    ctx.font = font(700, v.size);
    ctx.fillStyle = f.hl ? ACCENT : C.text;
    const lh = v.size * 1.2;
    drawLines(ctx, v.lines, CX + keyW, y + rh / 2 - ((v.lines.length - 1) * lh) / 2 + v.size * 0.36, lh);
  });
  ctx.restore();
  note(ctx, s.note, top + ph + 24, t, times.at(-1) + 0.6);
}

function sceneMcp(ctx, s, t, d) {
  const top = LONG ? 120 : 250;
  const ww = CW;
  const wx = CX;
  const a = prog(t, 0, 0.45);
  ctx.save();
  ctx.globalAlpha *= a;
  let winBottom = CONTENT_BOTTOM;
  if (!LONG && s.rows && !s.textLines) {
    // Shorts'ta az satır varsa pencere içeriğe göre kısalır (boş orta alan kalmasın)
    const qw0 = ww - 56;
    const q0 = fit(ctx, `“${s.question}”`, { maxW: qw0 - 56, maxLines: 4, size: 40, min: 30, weight: 700 });
    const call0 = `${s.tool || 'acklog_search'}(${s.query ? JSON.stringify(s.query) : ''})`;
    const cf0 = fit(ctx, call0, { maxW: qw0 - 120, maxLines: 4, size: 24, min: 18, weight: 600, fam: MONO });
    const rowsTop = top + 76 + (50 + q0.lines.length * q0.size * 1.25 + 14) + 16 + (28 + cf0.lines.length * cf0.size * 1.35) + 18 + (s.resultTitle ? 58 : 0);
    winBottom = Math.min(CONTENT_BOTTOM, rowsTop + s.rows.length * 162 + 24 + 120 + 12);
  }
  panel(ctx, wx, top, ww, winBottom - top, { r: 24, fill: 'rgba(15, 23, 42, 0.93)' });
  roundRect(ctx, wx, top, ww, 56, 24);
  ctx.fillStyle = 'rgba(2, 6, 23, 0.9)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(wx + 34, top + 28, 7, 0, Math.PI * 2);
  ctx.fillStyle = '#22c55e';
  ctx.fill();
  ctx.textAlign = 'left';
  ctx.font = font(600, LONG ? 18 : 22, MONO);
  ctx.fillStyle = C.muted;
  const head = `ACKLOG MCP · gerçek veri · ${s.dataNote || periodLabel(s.period)}`;
  ctx.fillText(fit(ctx, head, { maxW: ww - 90, size: LONG ? 18 : 22, min: 14, weight: 600, fam: MONO }).lines[0], wx + 56, top + 35);

  // soru (daktilo)
  const qx = wx + (LONG ? 40 : 28);
  const qw = ww - (LONG ? 80 : 56);
  const typed = Math.floor(prog(t, 0.3, Math.min(1.8, d * 0.2)) * (s.question.length + 2));
  const q = fit(ctx, `“${s.question}”`, { maxW: qw - 56, maxLines: LONG ? 2 : 4, size: LONG ? 30 : 40, min: LONG ? 22 : 30, weight: 700 });
  const qh = 50 + q.lines.length * q.size * 1.25 + 14;
  let y = top + 76;
  panel(ctx, qx, y, qw, qh, { r: 18, fill: 'rgba(37, 99, 235, 0.24)', stroke: 'rgba(59, 130, 246, 0.5)', lw: 1.4 });
  ctx.fillStyle = '#93c5fd';
  ctx.font = font(700, LONG ? 15 : 20);
  ctx.fillText('SORU', qx + 28, y + 30);
  ctx.fillStyle = C.text;
  ctx.font = font(700, q.size);
  // daktilo: satırları yazılan karakter kadar göster
  let left = typed + 1;
  q.lines.forEach((l, i) => {
    if (left <= 0) return;
    ctx.fillText(l.slice(0, left), qx + 28, y + 48 + q.size + i * q.size * 1.25);
    left -= l.length + 1;
  });
  y += qh + 16;

  // araç çağrısı
  const tp = prog(t, 0.3 + Math.min(1.8, d * 0.2), 0.5);
  ctx.globalAlpha = a * tp;
  const call = `${s.tool || 'acklog_search'}(${s.query ? JSON.stringify(s.query) : ''})`;
  const cf = fit(ctx, call, { maxW: qw - 120, maxLines: LONG ? 2 : 4, size: LONG ? 21 : 24, min: LONG ? 15 : 18, weight: 600, fam: MONO });
  const chh = 28 + cf.lines.length * cf.size * 1.35;
  panel(ctx, qx, y, qw, chh, { r: 12, fill: 'rgba(2, 6, 23, 0.92)', stroke: 'rgba(255,255,255,0.12)', lw: 1 });
  ctx.font = font(600, cf.size, MONO);
  ctx.fillStyle = C.indigo;
  ctx.fillText('mcp›', qx + 22, y + 18 + cf.size);
  ctx.fillStyle = '#67e8f9';
  drawLines(ctx, cf.lines, qx + 96, y + 18 + cf.size, cf.size * 1.35);
  y += chh + 18;

  // sonuç
  const r0 = 0.3 + Math.min(1.8, d * 0.2) + 0.6;
  const rp = prog(t, r0, 0.5);
  ctx.globalAlpha = a * rp;
  if (s.resultTitle) {
    ctx.fillStyle = ACCENT;
    ctx.font = font(800, LONG ? 26 : 34);
    ctx.fillText(`✦  ${s.resultTitle}`, qx + 4, y + (LONG ? 26 : 34));
    y += LONG ? 44 : 58;
  }
  const insightH = s.insight ? (LONG ? 64 : 120) : 0;
  const tableBottom = winBottom - 24 - insightH;
  if (s.textLines) {
    const times = reveals(s.textLines.length, d * 0.8, r0 + 0.3);
    s.textLines.forEach((line, i) => {
      const b = prog(t, times[i], 0.4);
      ctx.globalAlpha = a * b;
      const f = fit(ctx, line, { maxW: qw - 60, maxLines: LONG ? 2 : 4, size: LONG ? 25 : 32, min: LONG ? 18 : 24, weight: 500 });
      ctx.font = font(500, f.size);
      ctx.fillStyle = C.soft;
      ctx.fillText('•', qx + 10, y + f.size);
      drawLines(ctx, f.lines, qx + 40, y + f.size, f.size * 1.3);
      y += f.lines.length * f.size * 1.3 + (LONG ? 14 : 20);
    });
  } else if (LONG) {
    const cols = s.columns;
    ctx.font = font(600, 24);
    const want = cols.map((c, j) => Math.max(ctx.measureText(c).width, ...s.rows.map((r) => ctx.measureText(String(r[j] ?? '')).width)) + 40);
    const sum = want.reduce((p, q2) => p + q2, 0);
    const widths = want.map((w) => (w / sum) * qw);
    const rh = Math.min(56, (tableBottom - y - 46) / s.rows.length);
    let x = qx;
    cols.forEach((c, j) => {
      const f = fit(ctx, c, { maxW: widths[j] - 30, size: 19, min: 14, weight: 800, fam: MONO });
      ctx.font = font(800, f.size, MONO);
      ctx.fillStyle = C.muted;
      ctx.fillText((f.lines[0] ?? '').toUpperCase(), x + 20, y + 24);
      x += widths[j];
    });
    y += 40;
    const times = reveals(s.rows.length, d * 0.7, r0 + 0.2);
    s.rows.forEach((r, i) => {
      const b = prog(t, times[i], 0.35);
      if (b <= 0) return;
      ctx.globalAlpha = a * b;
      const ry = y + i * rh;
      roundRect(ctx, qx, ry + 3, qw, rh - 6, 10);
      ctx.fillStyle = i % 2 ? 'rgba(2, 6, 23, 0.55)' : 'rgba(2, 6, 23, 0.85)';
      ctx.fill();
      let xx = qx;
      r.forEach((cell, j) => {
        const f = fit(ctx, String(cell ?? ''), { maxW: widths[j] - 30, size: 23, min: 15, weight: j === 0 ? 700 : 500, fam: j === 0 ? MONO : SANS });
        ctx.font = font(j === 0 ? 700 : 500, f.size, j === 0 ? MONO : SANS);
        ctx.fillStyle = j === 0 ? C.text : C.soft;
        ctx.fillText(f.lines[0] ?? '', xx + 20, ry + rh / 2 + f.size * 0.36);
        xx += widths[j];
      });
    });
  } else {
    // dikey: her satır bir kart; ilk sütun büyük, diğerleri altında
    const times = reveals(s.rows.length, d * 0.7, r0 + 0.2);
    const rh = Math.min(150, (tableBottom - y) / s.rows.length - 12);
    s.rows.forEach((r, i) => {
      const b = prog(t, times[i], 0.35);
      if (b <= 0) return;
      ctx.globalAlpha = a * b;
      const ry = y + i * (rh + 12);
      panel(ctx, qx, ry, qw, rh, { r: 14, fill: 'rgba(2, 6, 23, 0.85)', stroke: 'rgba(255,255,255,0.08)', lw: 1 });
      const f1 = fit(ctx, String(r[0]), { maxW: qw - 48, size: 36, min: 24, weight: 800, fam: MONO });
      ctx.font = font(800, f1.size, MONO);
      ctx.fillStyle = C.text;
      ctx.fillText(f1.lines[0] ?? '', qx + 24, ry + 18 + f1.size);
      const rest = r.slice(1).map((c, j) => `${s.columns[j + 1]}: ${c}`).join(' · ');
      const f2 = fit(ctx, rest, { maxW: qw - 48, maxLines: 2, size: 30, min: 22, weight: 500 });
      ctx.font = font(500, f2.size);
      ctx.fillStyle = C.soft;
      drawLines(ctx, f2.lines, qx + 24, ry + 30 + f1.size + f2.size, f2.size * 1.25);
    });
  }
  if (s.insight) {
    const ip = prog(t, d * 0.72, 0.5);
    ctx.globalAlpha = a * ip;
    const f = fit(ctx, `✓  ${s.insight}`, { maxW: qw - 20, maxLines: LONG ? 2 : 3, size: LONG ? 25 : 34, min: LONG ? 19 : 26, weight: 700 });
    ctx.font = font(700, f.size);
    ctx.fillStyle = C.green;
    drawLines(ctx, f.lines, qx + 4, winBottom - 26 - (f.lines.length - 1) * f.size * 1.3, f.size * 1.3);
  }
  ctx.restore();
}

function sceneStats(ctx, s, t) {
  const top = header(ctx, s, t);
  const n = s.stats.length;
  const gap = LONG ? 40 : 30;
  const cw = LONG ? (CW - gap * (n - 1)) / n : CW;
  const chh = LONG ? 260 : 230;
  s.stats.forEach((st, i) => {
    const a = prog(t, 0.4 + i * 0.35, 0.5);
    if (a <= 0) return;
    ctx.save();
    ctx.globalAlpha *= a;
    const x = LONG ? CX + i * (cw + gap) : CX;
    const y = LONG ? top + 40 : top + i * (chh + gap);
    panel(ctx, x, y, cw, chh, { r: 24, stroke: ACCENT, lw: 2 });
    ctx.textAlign = 'center';
    const v = fit(ctx, st.value, { maxW: cw - 40, size: LONG ? 84 : 96, min: 40, weight: 900 });
    ctx.font = font(900, v.size);
    ctx.fillStyle = ACCENT;
    ctx.fillText(v.lines[0] ?? '', x + cw / 2, y + chh * 0.5);
    const l = fit(ctx, st.label, { maxW: cw - 40, maxLines: 2, size: LONG ? 28 : 36, min: 20, weight: 700 });
    ctx.font = font(700, l.size);
    ctx.fillStyle = C.soft;
    drawLines(ctx, l.lines, x + cw / 2, y + chh * 0.5 + l.size + 30, l.size * 1.25);
    ctx.restore();
  });
}

function sceneCta(ctx, s, t) {
  const a = prog(t, 0, 0.6);
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.textAlign = 'center';
  const f = fit(ctx, s.headline, { maxW: LONG ? 1600 : 960, maxLines: LONG ? 2 : 4, size: LONG ? 72 : 86, min: 44, weight: 900, balance: true });
  let y = LONG ? 300 : 420;
  ctx.fillStyle = C.text;
  drawLines(ctx, f.lines, W / 2, y + f.size, f.size * 1.15);
  y += f.size + (f.lines.length - 1) * f.size * 1.15 + (LONG ? 80 : 110);
  const pulse = prog(t, 0.5, 0.6);
  // Adres tek satıra okunur boyutta sığmıyorsa: alan adı ve yol iki satır
  const maxText = LONG ? W - 140 : W - 220;
  const sizeFor = (txt, start, min, max = maxText) => {
    let sz = start;
    ctx.font = font(900, sz, MONO);
    while (ctx.measureText(txt).width > max && sz > min) ctx.font = font(900, --sz, MONO);
    return sz;
  };
  let urlLines = [s.url];
  let urlSize = sizeFor(s.url, LONG ? 50 : 56, LONG ? 34 : 44);
  ctx.font = font(900, urlSize, MONO);
  if (ctx.measureText(s.url).width > maxText && s.url.includes('/')) {
    const i = s.url.indexOf('/');
    urlLines = [s.url.slice(0, i), s.url.slice(i)];
    urlSize = sizeFor(urlLines[1], LONG ? 50 : 56, 26, LONG ? maxText - 80 : maxText);
  }
  const lineSizes = urlLines.length === 1 ? [urlSize] : [Math.min(LONG ? 50 : 56, sizeFor(urlLines[0], LONG ? 50 : 56, 26)), urlSize];
  ctx.font = font(900, urlSize, MONO);
  const uw = Math.min(W - 80, Math.max(...urlLines.map((l) => ctx.measureText(l).width)) + 120);
  const uh = (LONG ? 112 : 130) + (urlLines.length - 1) * lineSizes[0] * 1.25;
  const g = ctx.createLinearGradient(W / 2 - uw / 2, 0, W / 2 + uw / 2, 0);
  g.addColorStop(0, '#0284c7');
  g.addColorStop(1, '#4f46e5');
  ctx.globalAlpha = a * pulse;
  roundRect(ctx, W / 2 - uw / 2, y, uw, uh, urlLines.length > 1 ? 44 : uh / 2);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = '#67e8f9';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  const lh = lineSizes[0] * 1.25;
  const top = y + uh / 2 - ((urlLines.length - 1) * lh) / 2;
  urlLines.forEach((l, i) => {
    ctx.font = font(900, lineSizes[i], MONO);
    ctx.fillText(l, W / 2, top + i * lh + lineSizes[i] * 0.36);
  });
  y += uh + (LONG ? 70 : 90);
  if (s.subline) {
    const sf = fit(ctx, s.subline, { maxW: LONG ? 1500 : 940, maxLines: 3, size: LONG ? 32 : 40, min: 24, weight: 600 });
    ctx.font = font(600, sf.size);
    ctx.fillStyle = C.soft;
    drawLines(ctx, sf.lines, W / 2, y, sf.size * 1.3);
  }
  ctx.restore();
}

// Shorts
function sceneHook(ctx, s, t) {
  const a = prog(t, 0, 0.45);
  ctx.save();
  ctx.globalAlpha *= a;
  let y = 430 + (1 - a) * 30;
  if (s.badge) y = badge(ctx, s.badge, W / 2, y, C.red) + 60;
  const f = fit(ctx, s.headline, { maxW: 960, maxLines: 5, size: 104, min: 62, weight: 900, balance: true });
  ctx.textAlign = 'center';
  const lh = f.size * 1.12;
  f.lines.forEach((l, i) => {
    ctx.font = font(900, f.size);
    ctx.fillStyle = i === f.lines.length - 1 ? ACCENT : C.text;
    ctx.fillText(l, W / 2, y + f.size + i * lh);
  });
  ctx.restore();
}

function scenePoint(ctx, s, t) {
  const top = header(ctx, s, t);
  const a = prog(t, 0.45, 0.5);
  ctx.save();
  ctx.globalAlpha *= a;
  const f = fit(ctx, s.text, { maxW: CW - 80, maxLines: 9, size: 56, min: 34, weight: 600 });
  const ph = f.lines.length * f.size * 1.35 + 80;
  const y = top + Math.max(20, (CONTENT_BOTTOM - top - ph) / 2 - 40);
  panel(ctx, CX, y, CW, ph, { r: 26, stroke: ACCENT, lw: 2 });
  ctx.font = font(600, f.size);
  ctx.fillStyle = C.text;
  ctx.textAlign = 'left';
  drawLines(ctx, f.lines, CX + 40, y + 40 + f.size, f.size * 1.35);
  ctx.restore();
}

const RENDER = {
  title: sceneTitle,
  section: sceneSection,
  bullets: (ctx, s, t, d) => sceneList(ctx, s, t, d, { items: s.items }),
  steps: (ctx, s, t, d) => sceneList(ctx, s, t, d, { items: s.steps.map((x) => ({ text: x.title, sub: x.text })) }),
  list: (ctx, s, t, d) => sceneList(ctx, s, t, d, { items: s.items.map((x) => (typeof x === 'string' ? { text: x } : x)) }),
  table: sceneTable,
  law: sceneLaw,
  code: sceneCode,
  event: sceneEvent,
  mcp: sceneMcp,
  stats: sceneStats,
  cta: sceneCta,
  hook: sceneHook,
  point: scenePoint,
};

// ---------- kare ----------
function drawFrame(ctx, i, localT, globalT, { subIdx }) {
  const scene = ep.scenes[i];
  const ms = manifest.scenes[i];
  ctx.drawImage(bgCanvas, 0, 0);
  const last = i === ep.scenes.length - 1;
  const fadeOut = last ? 1 : clamp((ms.duration - localT) / 0.22);
  if (fadeOut < 1) animating = true;
  else if (!last) nextEvent = Math.min(nextEvent, ms.duration - 0.22);
  ctx.save();
  ctx.globalAlpha = fadeOut;
  RENDER[scene.type](ctx, scene, localT, ms.speechDuration);
  ctx.restore();
  drawChrome(ctx, globalT);
  drawSubtitle(ctx, i, subIdx);
}

function sceneAt(globalT) {
  for (let i = 0; i < manifest.scenes.length; i++) {
    const m = manifest.scenes[i];
    if (globalT >= m.startTime && globalT < m.startTime + m.duration) return i;
  }
  return manifest.scenes.length - 1;
}

function fmtSrt(sec) {
  const ms = Math.round(sec * 1000);
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms % 1000).padStart(3, '0')}`;
}

function writeSrt(file) {
  let n = 1;
  let out = '';
  manifest.scenes.forEach((m, i) => {
    for (const c of sceneChunks[i]) {
      out += `${n++}\n${fmtSrt(m.startTime + c.from * m.speechDuration)} --> ${fmtSrt(m.startTime + c.to * m.speechDuration)}\n${c.text}\n\n`;
    }
  });
  fs.writeFileSync(file, out, 'utf8');
}

function mixAudio(file) {
  const inputs = [];
  const parts = [];
  manifest.scenes.forEach((m, i) => {
    inputs.push('-i', m.mp3Path);
    const dl = Math.round(m.startTime * 1000);
    parts.push(`[${i}:a]adelay=${dl}|${dl},aformat=sample_fmts=fltp:sample_rates=44100:channel_layouts=stereo[a${i}]`);
  });
  const total = manifest.totalDuration;
  const fc =
    parts.join(';') +
    `;${manifest.scenes.map((_, i) => `[a${i}]`).join('')}amix=inputs=${manifest.scenes.length}:normalize=0[voice];` +
    `aevalsrc=0.04*(sin(2*PI*110*t)+0.6*sin(2*PI*164.81*t)+0.4*sin(2*PI*220*t))*(0.7+0.3*sin(2*PI*0.25*t)):s=44100:d=${total.toFixed(2)},lowpass=f=420,afade=t=in:st=0:d=1.5,afade=t=out:st=${Math.max(0, total - 2).toFixed(2)}:d=2[bed];` +
    `[voice][bed]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-15:TP=-1.5:LRA=11[outa]`;
  // Çok sayıda girdi komut satırını uzatır: filtre dosyadan okunur.
  const fcFile = path.join(OUT, 'audio', 'mix.filter');
  fs.writeFileSync(fcFile, fc);
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...inputs, '-/filter_complex', fcFile, '-map', '[outa]', '-c:a', 'aac', '-ar', '48000', '-b:a', '192k', file], { stdio: ['ignore', 'ignore', 'inherit'] });
}

async function renderSheet() {
  const cols = LONG ? 4 : 6;
  const tw = LONG ? 480 : 270;
  const th = LONG ? 270 : 480;
  const rows = Math.ceil(ep.scenes.length / cols);
  const sheet = createCanvas(cols * tw, rows * (th + 28));
  const sc = sheet.getContext('2d');
  sc.fillStyle = '#000';
  sc.fillRect(0, 0, sheet.width, sheet.height);
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext('2d');
  ep.scenes.forEach((s, i) => {
    const m = manifest.scenes[i];
    const localT = Math.max(0, Math.min(m.duration - 0.25, m.speechDuration * 0.97));
    drawFrame(ctx, i, localT, m.startTime + localT, { subIdx: -1 });
    const x = (i % cols) * tw;
    const y = Math.floor(i / cols) * (th + 28);
    sc.drawImage(canvas, x, y, tw, th);
    sc.fillStyle = '#e2e8f0';
    sc.font = font(600, 16);
    sc.fillText(`${s.id} (${s.type}, ${m.speechDuration.toFixed(0)} sn)`, x + 6, y + th + 20);
  });
  const file = path.join(OUT, 'sheet.png');
  fs.writeFileSync(file, sheet.toBuffer('image/png'));
  console.log(file);
}

async function renderVideo() {
  const audio = path.join(OUT, 'master-audio.m4a');
  mixAudio(audio);
  writeSrt(path.join(OUT, `${id}.srt`));
  const mp4 = path.join(OUT, `${id}.mp4`);
  const total = Math.ceil(manifest.totalDuration * FPS);
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext('2d');
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', String(FPS), '-i', 'pipe:0', '-i', audio,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-tune', 'stillimage', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', mp4], { stdio: ['pipe', 'inherit', 'inherit'] });
  let exited = false;
  ff.on('exit', () => { exited = true; });
  let prevKey = '';
  let prevAnimating = false;
  let validUntil = -1;
  let buf = null;
  let drawn = 0;
  const t0 = Date.now();
  for (let f = 0; f < total; f++) {
    const gt = f / FPS;
    const i = sceneAt(gt);
    const lt = gt - manifest.scenes[i].startTime;
    const subIdx = subtitleIndex(i, lt);
    const ch = chapterAt(gt)?.from ?? '';
    const barPx = LONG ? Math.round(W * clamp(gt / manifest.totalDuration)) : 0;
    const key = `${i}|${subIdx}|${barPx}|${ch}`;
    if (!buf || key !== prevKey || prevAnimating || lt >= validUntil) {
      animating = false;
      nextEvent = Infinity;
      drawFrame(ctx, i, lt, gt, { subIdx });
      const img = ctx.getImageData(0, 0, W, H);
      buf = Buffer.from(img.data.buffer, img.data.byteOffset, img.data.byteLength);
      drawn++;
      prevKey = key;
      prevAnimating = animating;
      validUntil = nextEvent;
    }
    if (exited) throw new Error('ffmpeg erken kapandı');
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (f % (FPS * 30) === 0) console.log(`  ${Math.round((f / total) * 100)}% (${Math.round(gt)} sn)`);
  }
  ff.stdin.end();
  await new Promise((res, rej) => ff.on('close', (c) => (c === 0 ? res() : rej(new Error(`ffmpeg ${c}`)))));
  console.log(`${mp4}\n${total} kare, ${drawn} çizildi, ${((Date.now() - t0) / 1000).toFixed(0)} sn`);
}

// --frame <sahne-id>: o sahnenin son hâlini altyazısıyla tam çözünürlükte frame-<id>.png'ye yazar.
async function renderOneFrame(sceneId) {
  const i = ep.scenes.findIndex((s) => s.id === sceneId);
  if (i < 0) throw new Error(`sahne yok: ${sceneId}`);
  const m = manifest.scenes[i];
  const localT = Math.max(0, Math.min(m.duration - 0.25, m.speechDuration * 0.97));
  const canvas = createCanvas(W, H);
  drawFrame(canvas.getContext('2d'), i, localT, m.startTime + localT, { subIdx: Math.max(0, sceneChunks[i].length - 1) });
  const file = path.join(OUT, `frame-${sceneId}.png`);
  fs.writeFileSync(file, canvas.toBuffer('image/png'));
  console.log(file);
}

const frameArg = process.argv.indexOf('--frame');
if (frameArg > 0) await renderOneFrame(process.argv[frameArg + 1]);
else if (SHEET) await renderSheet();
else await renderVideo();
