/**
 * Bir bölümün YouTube yükleme bilgilerini üretir: başlık, açıklama (UTM'li linkler, bölümler,
 * kaynaklar, hashtag), etiketler, sabitlenecek yorum, yayın tarihi.
 *
 *   node youtube/scripts/episode-meta.mjs <id>      -> youtube/output/upload/<id>.json
 *   node youtube/scripts/episode-meta.mjs --all
 */
import fs from 'fs';
import path from 'path';
import { loadEpisode, listEpisodes, episodeDir, REPO } from './episode-lib.mjs';
import { utm } from './utm.mjs';
import { buildChapters } from './chapters.mjs';

const DEMO = 'https://logsiem.com/demo-talep';

export async function buildMeta(id) {
  const ep = await loadEpisode(id);
  const short = ep.kind === 'short';
  const medium = short ? 'shorts' : 'video';
  const link = (url, content = 'description') => utm(url, { campaign: id, medium, content });

  const links = [`👉 ${ep.landingLabel || 'Detaylı bilgi'}: ${link(ep.landing)}`];
  if (ep.secondary) links.push(`👉 ${ep.secondary.label}: ${link(ep.secondary.url)}`);
  if (ep.landing !== DEMO && ep.secondary?.url !== DEMO) links.push(`🎯 Canlı ACKLOG demosu: ${link(DEMO)}`);

  const manifest = path.join(episodeDir(id), 'audio', 'manifest.json');
  const chapters = !short && ep.chapters?.length && fs.existsSync(manifest) ? `⏱️ Bölümler:\n${buildChapters(manifest, ep.chapters)}` : '';
  const sources = ep.sources?.length ? `📚 Kaynaklar:\n${ep.sources.map((s) => `• ${s.label}: ${s.url}`).join('\n')}` : '';

  let d = ep.description || '';
  const fill = (key, value) => {
    if (d.includes(`{{${key}}}`)) d = d.replace(`{{${key}}}`, value);
    else if (value) d += `\n\n${value}`;
  };
  fill('LINKS', links.join('\n'));
  fill('CHAPTERS', chapters);
  fill('SOURCES', sources);
  d = d.replace(/\n{3,}/g, '\n\n').trim();
  if (ep.hashtags) d += `\n\n${ep.hashtags}`;
  if (d.length > 5000) throw new Error(`${id}: açıklama ${d.length} karakter (YouTube sınırı 5000)`);

  const out = path.join(episodeDir(id), `${id}.mp4`);
  return {
    id,
    kind: ep.kind,
    publishDate: ep.publishDate,
    file: path.relative(REPO, out).replace(/\\/g, '/'),
    thumbnail: short ? null : `youtube/output/episodes/${id}/thumbnail.jpg`,
    title: ep.title,
    description: d,
    tags: ep.tags || [],
    pinnedComment: ep.pinnedComment ? `${ep.pinnedComment}\n👉 ${link(ep.landing, 'pinned_comment')}` : null,
  };
}

const args = process.argv.slice(2);
if (args.length) {
  const ids = args.includes('--all') ? listEpisodes().filter((x) => !x.startsWith('zz-')) : args;
  fs.mkdirSync(path.join(REPO, 'youtube/output/upload'), { recursive: true });
  for (const id of ids) {
    const meta = await buildMeta(id);
    fs.writeFileSync(path.join(REPO, 'youtube/output/upload', `${id}.json`), JSON.stringify(meta, null, 2));
    console.log(`${id}: ${meta.title} (${meta.description.length} karakter)`);
  }
}
