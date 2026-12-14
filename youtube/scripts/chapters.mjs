/**
 * YouTube bölüm zamanlarını ses manifest'inden üretir: seslendirme değişince zamanlar kendiliğinden güncellenir.
 * YouTube kuralları: ilk bölüm 00:00, en az 3 bölüm, her bölüm en az 10 sn. Aksi hâlde hata verir.
 *
 *   chapters: [{ from: '<sahne id>', title: '...' }, ...]  (video script'inde)
 */
import fs from 'fs';

const MIN_SEC = 10;
const stamp = (sec) => {
  const t = Math.floor(sec);
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
};

export function buildChapters(manifestPath, chapters) {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const start = Object.fromEntries(manifest.scenes.map((s) => [s.id, s.startTime]));
  const last = manifest.scenes.at(-1);
  const videoEnd = last.startTime + last.speechDuration; // render -shortest ile son sözcükte biter

  if (chapters.length < 3) throw new Error('YouTube en az 3 bölüm ister');
  if (start[chapters[0].from] !== 0) throw new Error('İlk bölüm ilk sahneden (00:00) başlamalı');

  return chapters
    .map((c, i) => {
      const from = start[c.from];
      if (from === undefined) throw new Error(`Bölüm sahnesi bulunamadı: ${c.from}`);
      const to = i + 1 < chapters.length ? start[chapters[i + 1].from] : videoEnd;
      if (to - from < MIN_SEC) {
        throw new Error(`"${c.title}" ${(to - from).toFixed(1)} sn: YouTube her bölüm için en az ${MIN_SEC} sn ister`);
      }
      return `${stamp(from)} ${c.title}`;
    })
    .join('\n');
}
