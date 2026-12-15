# Bölüm (episode) dosyaları

Her video bir `.mjs` dosyasıdır: `export default { ... }`. Ses (`make-audio.mjs`), görüntü
(`render-episode.mjs`) ve YouTube metni (`episode-meta.mjs`) aynı dosyadan üretilir.

Adlar: uzun video `wNN-<konu>` (ör. `w01-5651-loglama`), Shorts `sNNa-<konu>` ve `sNNb-<konu>`
(NN = içerik planındaki hafta). Kimlik aynı zamanda UTM kampanyası ve çıktı klasörüdür.

## Üst düzey alanlar

```js
export default {
  id: 'w01-5651-loglama',
  kind: 'long',                  // 'long' = 1920x1080, 'short' = 1080x1920
  week: 1,
  publishDate: '2026-12-22',     // plan: uzun video salı, Shorts perşembe ve cumartesi
  title: '5651 Loglama 2026: ...',            // en çok 100 karakter; anahtar kelime başta
  landing: 'https://logsiem.com/wiki/5651-log-yonetimi-rehberi', // logsiem.com'da VAR olan sayfa
  secondary: { label: '5651 Kontrol Listesi', url: 'https://logsiem.com/araclar/5651-checklist' },
  description: `İlk paragraf ...\n\n{{LINKS}}\n\n{{CHAPTERS}}\n\n{{SOURCES}}`, // yer tutucular derlemede dolar
  hashtags: '#5651 #LogYönetimi #ACKLOG #Logsiem',
  tags: ['5651 loglama', '...'],                 // 10-15 etiket, küçük harf
  pinnedComment: 'Sabitlenecek yorum metni (UTM linki derlemede eklenir).',
  thumbnail: { kicker: '5651 · 2026', big: ['KİMLER', 'ZORUNLU?'], accent: '#f59e0b' }, // yalnız uzun video
  chapters: [{ from: '<sahne id>', title: 'Giriş' }, ...], // yalnız uzun video; en az 3, ilk sahneden başlar, her biri >= 10 sn
  sources: [{ label: '5651 sayılı Kanun (mevzuat.gov.tr)', url: 'https://...' }],
  terms: ['KVKK', 'BTK'],        // seslendirmede geçen kısaltma ve yabancı terimler (okunuş kontrolü için)
  scenes: [ ... ],
};
```

## Sahne tipleri

Her sahnede `id` (benzersiz, `01-giris` gibi), `type`, `narration` zorunludur. `subtitle` yalnız
altyazı seslendirmeden farklı yazılacaksa verilir. Sahnenin süresi seslendirmesinin süresidir;
bir sahne 6-45 saniye (yaklaşık 15-110 kelime) olmalı. Uzun metinli bir konuyu birden çok sahneye böl.

Uzun video (1920x1080):

| type | alanlar | sınırlar |
|---|---|---|
| `title` | `badge`, `headline`, `subline` | açılış kancası; headline en çok 60 karakter |
| `section` | `index` ('01'), `headline`, `subline?` | bölüm geçiş kartı, kısa (6-12 sn) |
| `bullets` | `badge?`, `headline`, `items: [{ text, sub? }]` | en çok 5 madde; text <= 60, sub <= 90 karakter |
| `table` | `badge?`, `headline`, `columns: []`, `rows: [[]]`, `note?` | en çok 4 sütun, 6 satır; hücre <= 40 karakter |
| `law` | `source` ('5651 sayılı Kanun · Madde 5'), `quote`, `note?` | quote <= 300 karakter, mevzuattan birebir |
| `steps` | `badge?`, `headline`, `steps: [{ title, text }]` | en çok 5 adım; title <= 40, text <= 90 |
| `code` | `badge?`, `headline`, `lang` ('fortios', 'powershell', 'text'), `lines: []`, `note?` | en çok 12 satır, satır <= 70 karakter |
| `event` | `badge?`, `headline`, `fields: [{ key, value, hl? }]`, `note?` | olay kaydının anatomisi; en çok 8 alan |
| `mcp` | `question`, `want`, `period` | GERÇEK ACKLOG verisi; ayrıntı aşağıda |
| `stats` | `badge?`, `headline`, `stats: [{ value, label }]` | tam 3 kart; value <= 10 karakter |
| `cta` | `headline`, `url` ('logsiem.com/...'), `subline` | son sahne |

Shorts (1080x1920): `hook` (`badge`, `headline`), `point` (`headline`, `text`), `list`
(`headline`, `items: []`, en çok 4), `code` (en çok 8 satır, satır <= 34 karakter), `mcp`, `cta`.
Shorts 35-55 saniye (yaklaşık 90-130 kelime), 5-8 sahne; ilk sahne ilk 2 saniyede merak uyandırır.

### `mcp` sahnesi

ACKLOG'a MCP ile sorulan bir soru ve gerçek yanıtı. Senaryo yazarı yalnızca şunları verir:

```js
{ id: '14-mcp-demo', type: 'mcp',
  question: 'Son 7 günde en çok başarısız oturum açılan hesaplar hangileri?', // ekranda görünen Türkçe soru
  want: 'TargetUserName ve kaynak IP bazında 4625 sayısı, ilk 5', // ne gösterilmeli (sorguyu biz yazarız)
  period: 'now-7d',
  narration: 'Sonuçlara göre ...',  // sonucu bilmeden genel yaz; gerçek veriyle güncellenecek
  data: 'TODO' }
```

Sorguyu, tabloyu ve sonuca göre seslendirmeyi üretim sırasında ACKLOG'dan (acklog-negmar) gelen
gerçek veriyle biz dolduruyoruz. Veriler maskelenmez.

## Yazım kuralları

- Türkçe, TDK yazımı, "siz" diliyle; sade, pratik, abartısız. Satış dili değil, bilgi önce.
- Seslendirmede kısaltma yazma: "madde 7" (md. 7 değil), "yüzde 90", "örneğin". Para: "lira".
- ACKLOG adı her videoda hem söylenir hem ekranda yazılı görünür. Ürün hakkında yalnız aşağıdaki
  tablodaki (acklog.com'da yazan) yetenekler söylenir. Geliştirici adı gerekiyorsa: LOGSIEM.
- Yasal bilgi (süre, ceza, yükümlü) yalnızca birincil kaynaktan (mevzuat.gov.tr, btk.gov.tr, Resmî
  Gazete) ve `sources` alanına yazılarak verilir. Her yıl değişen tutarlar (idari para cezası)
  için 2026 tutarı resmî kaynakta bulunamıyorsa tutar söylenmez.
- Teknik bilgi (Event ID alanları, FortiGate komutları) Microsoft Learn / Fortinet Docs ile
  doğrulanır ve `sources`'a yazılır.
- Her uzun videoda: 1-2 `mcp` sahnesi, ACKLOG'un bu konuda ne yaptığını anlatan 1-2 sahne, sonda `cta`.
- Uydurma müşteri, rakam, süre ya da ekran yok.

## ACKLOG: söylenebilecekler (kaynak acklog.com)

- Log toplama: kaynağı ve biçimi ne olursa olsun toplar; Windows'ta ajan gerekmez (WMI); syslog,
  NetFlow, dosya, veritabanı, M365, Google Workspace; bir kaynaktan log gelmezse alarm üretir.
- Kodsuz ayrıştırma: Grok, regex, JSON, XML, CSV kuralları arayüzde kurulur, ham log üzerinde test edilir.
- SIEM kuralları: gerçek zamanlı ve zamanlanmış kurallar, alarm yağmurunu önleyen eşikleme;
  e-posta, SMS, Slack, Teams, Jira bildirimleri.
- SOAR: playbook'lar görsel editörde kurulur, canlıya almadan önce denenir.
- 5651 imzalama: log dosyalarını kendi imzasıyla imzalar, SHA-256 hash hesaplar; TÜBİTAK Kamu SM
  zaman damgası isteğe bağlıdır, müşterinin kendi hesabıyla kullanılır.
- Yapay zekâ analizleri: ilgili logları ve varlık envanterini kendisi sorgular; "Ask Now" raporu
  birkaç dakikada; zamanlanmış analizler; her bulgu sorgusuna bağlı.
- MCP: araçlar yalnız veri okur, ACKLOG'da ayar değiştirmez; anahtar süreli, IP kısıtlı, tek
  tıkla iptal; her çağrı loglanır. Araç adları: acklog_search, run_discovery_query, get_llm_report.
- Varlık keşfi: loglardan pasif keşif; ağ taraması ve LDAP ile aktif keşif.
- UEBA / anomali: Isolation Forest, DBSCAN, K-Means, One-Class SVM.
- Kurulum: tek ISO kalıbından, tek sunucu veya küme; yaklaşık yarım saat.
- SÖYLENMEZ: %99,9 doğruluk, 0 ms gecikme, petabayt ölçek, HA, 500+ hazır kural, Yerli Malı
  Belgesi, DMO kataloğu, 4,8 puan, "15 dakikada kurulum", rakiplerle EPS/maliyet karşılaştırması.
