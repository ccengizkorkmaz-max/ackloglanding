// LinkedIn karuselini HTML'den PDF'e ve sayfa sayfa PNG önizlemeye çevirir.
// Kullanım: node linkedin/scripts/render-carousel.mjs linkedin/li01-5651 [dosya-adi.pdf]
// Çıktı: <klasör>/out/<dosya-adi>.pdf ve <klasör>/out/slide-N.png (1080×1350)
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = path.resolve(process.argv[2] || '.');
const pdfName = process.argv[3] || 'carousel.pdf';
const html = path.join(dir, 'carousel.html');
if (!fs.existsSync(html)) throw new Error('carousel.html yok: ' + html);
const out = path.join(dir, 'out');
fs.mkdirSync(out, { recursive: true });

const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe']
  .find((p) => fs.existsSync(p));
if (!chrome) throw new Error('Chrome ya da Edge bulunamadı');

// Kullanıcının açık tarayıcısına karışmamak için ayrı profil
const base = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
  `--user-data-dir=${path.join(os.tmpdir(), 'li-carousel-chrome')}`];
const url = pathToFileURL(html).href;
const run = (args) => execFileSync(chrome, [...base, ...args], { stdio: 'pipe' });

// Önce her sayfanın PNG'si; PDF bu PNG'lerden yapılır, böylece PDF kontrol edilen önizlemeyle birebir aynıdır.
const n = (fs.readFileSync(html, 'utf8').match(/<section class="slide/g) || []).length;
for (let i = 1; i <= n; i++) {
  run(['--window-size=1080,1350', `--screenshot=${path.join(out, `slide-${i}.png`)}`, `${url}?p=${i}`]);
}
const pages = path.join(out, 'pages.html');
fs.writeFileSync(pages, `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${(fs.readFileSync(html, 'utf8').match(/<title>([^<]*)<\/title>/) || [])[1] || ''}</title>
<style>@page{size:1080px 1350px;margin:0}html,body{margin:0;padding:0}img{display:block;width:1080px;height:1350px;break-after:page}</style></head><body>
${Array.from({ length: n }, (_, i) => `<img src="slide-${i + 1}.png">`).join('\n')}
</body></html>`);
run(['--no-pdf-header-footer', `--print-to-pdf=${path.join(out, pdfName)}`, pathToFileURL(pages).href]);
fs.unlinkSync(pages);
console.log(`ok: ${pdfName} + ${n} PNG -> ${out}`);
