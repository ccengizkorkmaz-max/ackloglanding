/**
 * Official YouTube Data API v3 Uploader for LOGSIEM (@logsiem — UC227cFWQl-WMGzI0PQKJSdw)
 *
 * One-time setup:
 * 1. In Google Cloud Console -> APIs & Services -> Enable "YouTube Data API v3".
 * 2. Create OAuth 2.0 Client ID (type: Desktop App) and save JSON as:
 *      youtube/youtube-oauth-client.json
 * 3. Run:
 *      node youtube/scripts/upload-youtube.mjs --video video-01 --privacy public
 *      node youtube/scripts/upload-youtube.mjs --video short-01 --privacy public
 *    On first run, it prints a Google OAuth URL; sign in and choose the "LOGSIEM" channel,
 *    then paste the code. Token is saved locally to youtube/youtube-oauth-token.json.
 */

import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import http from 'http';

const require = createRequire(path.resolve(process.cwd(), 'package.json'));
const { google } = require('googleapis');

const CLIENT_PATH = path.resolve(process.cwd(), 'youtube/youtube-oauth-client.json');
const TOKEN_PATH = path.resolve(process.cwd(), 'youtube/youtube-oauth-token.json');
const SCOPES = ['https://www.googleapis.com/auth/youtube.upload', 'https://www.googleapis.com/auth/youtube.readonly'];
const LOOPBACK_PORT = 8787;
const REDIRECT_URI = `http://127.0.0.1:${LOOPBACK_PORT}/oauth2callback`;

const PRESETS = {
  'video-01': {
    file: 'youtube/output/video-01/video-01-acklog-mcp.mp4',
    thumbnail: 'youtube/assets/video-01-thumbnail.jpg',
    title: 'Loglarınızla Konuşun: ACKLOG MCP ile Karmaşık Sorgulara Son! (SIEM + IT Operasyon Asistanı)',
    description: `Hâlâ bir sistem hatasını ya da siber tehdidi bulmak için karmaşık SIEM sorguları ve regex'ler mi yazıyorsunuz? Artık buna gerek yok!

ACKLOG'a gelen doğrudan MCP (Model Context Protocol) desteği ile karmaşık sorgu dilleri yazmadan, konuşur gibi doğal Türkçe sorular sorarak saniyeler içinde derin analitik bilgiler alabilirsiniz.

Üstelik bu özellik ACKLOG'u sadece bir siber güvenlik aracı olmaktan çıkarıp tüm IT operasyonlarınız için güçlü bir yapay zeka asistanına dönüştürüyor:
✅ Sistem Hataları & Kök Neden Tespiti
✅ Konfigürasyon Eksikleri & Politika Dışı Kurallar
✅ Yedekleme (Backup) Başarı ve Hata Takibi
✅ CPU, Bellek ve Disk Performans Darboğazları

👉 ACKLOG MCP Detayları ve Canlı Demo: https://logsiem.com/mcp
👉 Ücretsiz Araçlar & Rehberler: https://logsiem.com

⏱️ Video Bölümleri:
00:00 Karmaşık SIEM Sorguları Devri Bitti
00:10 ACKLOG MCP (Model Context Protocol) Nedir?
00:24 Eski Yöntem vs ACKLOG MCP Karşılaştırması
00:39 Sadece Güvenlik Değil: IT Operasyon Asistanı
00:50 Örnek 1: Sistem Hataları & Kök Neden
00:58 Örnek 2: Konfigürasyon Eksikleri
01:07 Örnek 3: Yedekleme (Backup) Takibi
01:15 Örnek 4: Performans Değerleri & Darboğazlar
01:23 Sonuç: Saatlerden Saniyelere İnen Çözüm Süresi
01:32 Canlı MCP Demosu ve Abone Olun

#ACKLOG #Logsiem #MCP #ModelContextProtocol #SIEM #SiberGüvenlik #ITOperasyon #LogYönetimi #YapayZeka`,
    tags: [
      'acklog', 'acklog mcp', 'logsiem', 'model context protocol', 'siem',
      'log yönetimi', 'doğal dille log analizi', 'it operasyon asistanı',
      'siber güvenlik', 'soc', 'yedekleme log analizi', 'mttr', 'yerli siem',
    ],
    categoryId: '28', // Science & Technology
  },
  'short-01': {
    file: 'youtube/output/short-01-backup-mcp/short-01-backup-mcp.mp4',
    title: 'Başarısız Yedeklemeleri 1 Cümlede Nasıl Buldum? 😱 #ACKLOG #MCP #Shorts',
    description: `Sabah işe geldiğinizde tüm sunucuların yedekleme loglarını tek tek kontrol etmek için saatler harcamayın!

ACKLOG MCP (Model Context Protocol) ile karmaşık sorgular yazmadan sadece konuşur gibi sorun:
"Dün gece başarısız olan yedeklemeleri ve neden düştüklerini özetle."

1 saniyeden kısa sürede kök neden ve çözüm önerisi önünüzde! 🚀

👉 Canlı ACKLOG MCP Demosu: https://logsiem.com/mcp

#ACKLOG #Logsiem #MCP #SIEM #ITOperasyon #Backup #Yedekleme #SiberGüvenlik #Shorts`,
    tags: [
      'acklog', 'acklog mcp', 'logsiem', 'yedekleme', 'backup hatası',
      'siem', 'it operasyon', 'mcp', 'model context protocol', 'shorts', 'siber güvenlik',
    ],
    categoryId: '28',
  },
};

function parseArgs() {
  const args = process.argv.slice(2);
  const get = (flag, def) => {
    const i = args.indexOf(flag);
    return i >= 0 && args[i + 1] ? args[i + 1] : def;
  };
  return {
    preset: get('--video', 'video-01'),
    privacy: get('--privacy', 'public'),
    code: get('--code', ''),
  };
}

async function authorize(cliCode) {
  if (!fs.existsSync(CLIENT_PATH)) {
    throw new Error(
      `OAuth client file not found at ${CLIENT_PATH}.\n` +
      `Create a Desktop App OAuth Client in Google Cloud Console (YouTube Data API v3 enabled) and save it there.`
    );
  }
  const creds = JSON.parse(fs.readFileSync(CLIENT_PATH, 'utf8'));
  const { client_secret, client_id } = creds.installed || creds.web;
  const oAuth2Client = new google.auth.OAuth2(client_id, client_secret, REDIRECT_URI);

  if (fs.existsSync(TOKEN_PATH)) {
    oAuth2Client.setCredentials(JSON.parse(fs.readFileSync(TOKEN_PATH, 'utf8')));
    return oAuth2Client;
  }

  let code = cliCode;
  if (!code) {
    const authUrl = oAuth2Client.generateAuthUrl({
      access_type: 'offline',
      scope: SCOPES,
      prompt: 'consent',
    });

    code = await new Promise((resolve, reject) => {
      const server = http.createServer((req, res) => {
        try {
          const u = new URL(req.url, `http://127.0.0.1:${LOOPBACK_PORT}`);
          if (u.pathname === '/oauth2callback') {
            const authCode = u.searchParams.get('code');
            const err = u.searchParams.get('error');
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            if (authCode) {
              res.end('<h2>LOGSIEM YouTube Yetkilendirme Basarili!</h2><p>Bu sekmeyi kapatabilirsiniz.</p>');
              server.close();
              resolve(authCode);
            } else {
              res.end(`<h2>Yetkilendirme Hatasi: ${err || 'Bilinmeyen hata'}</h2>`);
              server.close();
              reject(new Error(`OAuth error: ${err}`));
            }
          }
        } catch (e) {
          server.close();
          reject(e);
        }
      });
      server.listen(LOOPBACK_PORT, '127.0.0.1', () => {
        const readyFile = path.resolve(process.cwd(), 'youtube/output/oauth-ready.txt');
        fs.mkdirSync(path.dirname(readyFile), { recursive: true });
        fs.writeFileSync(readyFile, `LISTENING ${REDIRECT_URI} ${new Date().toISOString()}\n`, 'utf8');
        console.log('\n=== LOGSIEM YOUTUBE OAUTH URL ===');
        console.log(authUrl);
        console.log(`Waiting for Google OAuth redirect on ${REDIRECT_URI} ...\n`);
      });
    });
  }

  const { tokens } = await oAuth2Client.getToken(code);
  oAuth2Client.setCredentials(tokens);
  fs.writeFileSync(TOKEN_PATH, JSON.stringify(tokens, null, 2));
  console.log('Saved OAuth token to', TOKEN_PATH);
  return oAuth2Client;
}

async function main() {
  const { preset, privacy, code } = parseArgs();
  const cfg = PRESETS[preset];
  if (!cfg) throw new Error(`Unknown preset "${preset}". Use: ${Object.keys(PRESETS).join(', ')}`);

  const auth = await authorize(code);
  const youtube = google.youtube({ version: 'v3', auth });

  // Verify target channel
  const ch = await youtube.channels.list({ part: ['snippet'], mine: true });
  const channelTitle = ch.data.items?.[0]?.snippet?.title;
  const channelId = ch.data.items?.[0]?.id;
  console.log(`Authenticated channel: ${channelTitle} (${channelId})`);

  const videoPath = path.resolve(process.cwd(), cfg.file);
  console.log(`Uploading ${videoPath} (${privacy})...`);
  const res = await youtube.videos.insert({
    part: ['snippet', 'status'],
    requestBody: {
      snippet: {
        title: cfg.title,
        description: cfg.description,
        tags: cfg.tags,
        categoryId: cfg.categoryId,
        defaultLanguage: 'tr',
        defaultAudioLanguage: 'tr',
      },
      status: {
        privacyStatus: privacy,
        selfDeclaredMadeForKids: false,
      },
    },
    media: {
      body: fs.createReadStream(videoPath),
    },
  });

  const videoId = res.data.id;
  console.log(`Uploaded! URL: https://www.youtube.com/watch?v=${videoId}`);

  if (cfg.thumbnail) {
    const thumbPath = path.resolve(process.cwd(), cfg.thumbnail);
    if (fs.existsSync(thumbPath)) {
      try {
        await youtube.thumbnails.set({
          videoId,
          media: { body: fs.createReadStream(thumbPath) },
        });
        console.log('Custom thumbnail uploaded successfully!');
      } catch (e) {
        console.log('Thumbnail upload skipped (may require phone verification):', e.message);
      }
    }
  }
}

main().catch((err) => {
  console.error('UPLOAD_ERROR:', err?.response?.data || err.message);
  process.exit(1);
});
