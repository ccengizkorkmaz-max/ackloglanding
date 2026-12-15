/**
 * Uzun video kapak görseli (1280x720 JPG): bölüm dosyasındaki `thumbnail` alanından.
 *   thumbnail: { kicker: 'EVENT ID 4625', big: ['BRUTE FORCE', 'NASIL', 'YAKALANIR?'], side: '4625', accent: '#f87171' }
 *
 *   node youtube/scripts/make-thumbnail.mjs <id>   -> output/episodes/<id>/thumbnail.jpg
 */
import { createCanvas } from '@napi-rs/canvas';
import fs from 'fs';
import path from 'path';
import { loadEpisode, episodeDir } from './episode-lib.mjs';

const W = 1280;
const H = 720;
const SANS = '"Segoe UI", sans-serif';

export async function makeThumbnail(id) {
  const ep = await loadEpisode(id);
  const th = ep.thumbnail;
  if (!th) throw new Error(`${id}: thumbnail alanı yok`);
  const accent = th.accent || ep.accent || '#38bdf8';
  const side = th.side || String(th.kicker || '').split(/[\s·]+/)[0];
  const c = createCanvas(W, H);
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#020617';
  ctx.fillRect(0, 0, W, H);
  const glow = (x, y, r, col) => {
    const g = ctx.createRadialGradient(x, y, 10, x, y, r);
    g.addColorStop(0, col);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  };
  glow(980, 360, 520, `${accent}55`);
  glow(120, 80, 420, 'rgba(14,165,233,0.22)');
  ctx.strokeStyle = 'rgba(148,163,184,0.07)';
  ctx.beginPath();
  for (let x = 0; x < W; x += 48) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = 0; y < H; y += 48) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();

  // sağ: büyük konu etiketi
  if (side) {
    ctx.save();
    ctx.textAlign = 'center';
    let size = 260;
    ctx.font = `900 ${size}px ${SANS}`;
    while (ctx.measureText(side).width > 490 && size > 90) ctx.font = `900 ${(size -= 10)}px ${SANS}`;
    ctx.lineWidth = 6;
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.9;
    ctx.strokeText(side, 1010, 360 + size * 0.36);
    ctx.globalAlpha = 0.12;
    ctx.fillStyle = accent;
    ctx.fillText(side, 1010, 360 + size * 0.36);
    ctx.restore();
  }

  // sol: kicker + büyük metin
  ctx.textAlign = 'left';
  let y = 78;
  if (th.kicker) {
    ctx.font = `800 34px ${SANS}`;
    const w = ctx.measureText(th.kicker).width + 52;
    ctx.beginPath();
    ctx.roundRect(56, y, w, 62, 31);
    ctx.fillStyle = 'rgba(2,6,23,0.75)';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = accent;
    ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(th.kicker, 82, y + 43);
    y += 100;
  }
  const lines = th.big || [];
  let size = 118;
  const maxW = side ? 640 : 1160;
  const fits = (s) => {
    ctx.font = `900 ${s}px ${SANS}`;
    return lines.every((l) => ctx.measureText(l).width <= maxW) && lines.length * s * 1.02 <= H - y - 90;
  };
  while (!fits(size) && size > 56) size -= 4;
  ctx.font = `900 ${size}px ${SANS}`;
  lines.forEach((l, i) => {
    const ly = y + size * 0.9 + i * size * 1.02;
    ctx.lineWidth = 10;
    ctx.strokeStyle = 'rgba(2,6,23,0.9)';
    ctx.strokeText(l, 56, ly);
    ctx.fillStyle = i === lines.length - 1 ? accent : '#ffffff';
    ctx.fillText(l, 56, ly);
  });

  // marka
  ctx.font = `900 34px ${SANS}`;
  ctx.fillStyle = '#f8fafc';
  ctx.fillText('LOGSIEM', 56, H - 40);
  ctx.font = `700 24px ${SANS}`;
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('ACKLOG', 56 + ctx.measureText('LOGSIEM').width * 1.45 + 14, H - 42);

  const out = path.join(episodeDir(id), 'thumbnail.jpg');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, c.toBuffer('image/jpeg', 92));
  return out;
}

const id = process.argv[2];
if (id) console.log(await makeThumbnail(id));
