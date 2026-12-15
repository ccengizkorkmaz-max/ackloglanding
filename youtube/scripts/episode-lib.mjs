/**
 * Bölüm (episode) dosyalarını yükler ve doğrular. Biçim: youtube/scripts/episodes/README.md
 */
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath, pathToFileURL } from 'url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const REPO = path.resolve(HERE, '../..');
export const EPISODES_DIR = path.join(HERE, 'episodes');

export const LONG_TYPES = ['title', 'section', 'bullets', 'table', 'law', 'steps', 'code', 'event', 'mcp', 'stats', 'cta'];
export const SHORT_TYPES = ['hook', 'point', 'list', 'code', 'mcp', 'cta'];

export function episodeDir(id) {
  return path.join(REPO, 'youtube/output/episodes', id);
}

export function listEpisodes() {
  return fs.readdirSync(EPISODES_DIR).filter((f) => f.endsWith('.mjs')).map((f) => f.replace(/\.mjs$/, '')).sort();
}

export async function loadEpisode(id) {
  const file = path.join(EPISODES_DIR, `${id}.mjs`);
  if (!fs.existsSync(file)) throw new Error(`Bölüm bulunamadı: ${file}`);
  const mod = await import(`${pathToFileURL(file).href}?v=${fs.statSync(file).mtimeMs}`);
  const ep = mod.default;
  validateEpisode(ep, id);
  return ep;
}

// Yapısal hataları render'dan önce yakalar. `forRender` ise doldurulmamış mcp sahnelerine izin vermez.
export function validateEpisode(ep, id, { forRender = false } = {}) {
  const errors = [];
  if (ep.id !== id) errors.push(`id "${ep.id}" dosya adıyla aynı değil (${id})`);
  if (!['long', 'short'].includes(ep.kind)) errors.push('kind long ya da short olmalı');
  if (!ep.title || ep.title.length > 100) errors.push(`başlık boş ya da 100 karakterden uzun (${ep.title?.length})`);
  const allowed = ep.kind === 'short' ? SHORT_TYPES : LONG_TYPES;
  const seen = new Set();
  for (const s of ep.scenes || []) {
    if (seen.has(s.id)) errors.push(`yinelenen sahne id: ${s.id}`);
    seen.add(s.id);
    if (!allowed.includes(s.type)) errors.push(`${s.id}: ${ep.kind} için geçersiz tip "${s.type}"`);
    if (!s.narration?.trim()) errors.push(`${s.id}: narration boş`);
    if (forRender && s.type === 'mcp' && (s.data === 'TODO' || s.query === undefined || (!s.rows && !s.textLines))) errors.push(`${s.id}: mcp verisi doldurulmamış`);
  }
  if (!ep.scenes?.length) errors.push('sahne yok');
  if (ep.kind === 'long') {
    for (const c of ep.chapters || []) if (!seen.has(c.from)) errors.push(`bölüm sahnesi yok: ${c.from}`);
  }
  if (errors.length) throw new Error(`${id}:\n - ${errors.join('\n - ')}`);
}

export function audioDuration(file) {
  const out = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', file], { encoding: 'utf8' });
  return parseFloat(out.trim());
}

// Altyazıda gösterilecek metin: [ES] duraklama işaretleri atılır.
export function subtitleText(scene) {
  return (scene.subtitle || scene.narration).replace(/\[ES\]/g, ' ').replace(/\s+/g, ' ').trim();
}

// 'now-7d' -> 'Son 7 gün' (mcp kartının başlığında).
export function periodLabel(period) {
  if (!period) return 'Son 24 saat';
  const m = String(period).match(/^now-(\d+)([hdwm])$/);
  if (!m) return String(period);
  const unit = { h: 'saat', d: 'gün', w: 'hafta', m: 'ay' }[m[2]];
  return `Son ${m[1]} ${unit}`;
}
