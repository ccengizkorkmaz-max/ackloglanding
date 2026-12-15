// Hafta 1 (uyumluluk) · Shorts
// Dayanak: İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik (RG 11.04.2017/30035) madde 3, 4, 5;
// 7590 sayılı Kanun (RG 31.07.2026) madde 26 (7545 geçici madde 2) ve madde 27.
export default {
  id: 's01a-5651-saklama-suresi',
  kind: 'short',
  week: 1,
  publishDate: '2026-12-24',
  title: "5651'de loglar kaç yıl saklanır? #Shorts",
  landing: 'https://logsiem.com/regulasyon/5651-log-saklama-sureleri',
  secondary: { label: '5651 Kontrol Listesi', url: 'https://logsiem.com/araclar/5651-checklist' },
  description: `5651 kapsamında toplu kullanım sağlayıcılar erişim kayıtlarını elektronik ortamda, kendi sistemlerinde iki yıl saklar (İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik, madde 4). Erişim kaydı: iç IP, kullanım zamanı, MAC adresi, hedef IP ve NAT'ta kullanıcıya verilen gerçek IP ile port. Ticari işletmeler, kayıtların bütünlüğünü teyit eden değeri de her gün kaydedip iki yıl saklar (madde 5). Temmuz 2026'dan beri yetki Siber Güvenlik Başkanlığında; yeni düzenleme çıkana kadar mevcut yönetmelik uygulanıyor.

{{LINKS}}

{{SOURCES}}`,
  hashtags: '#5651 #LogYönetimi #ACKLOG #Shorts',
  tags: [
    '5651 log saklama süresi',
    '5651 kaç yıl',
    '5651 loglama',
    'erişim kayıtları',
    'toplu kullanım sağlayıcı',
    'log saklama',
    'log imzalama',
    'acklog',
    'logsiem',
    'shorts',
  ],
  pinnedComment: "Kayıtlarınızın iki yılı gerçekten kapsadığını kontrol etmek için 5651 kontrol listesi logsiem.com'da.",
  sources: [
    { label: 'İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik, Resmî Gazete 11.04.2017, sayı 30035', url: 'https://www.resmigazete.gov.tr/eskiler/2017/04/20170411-3.htm' },
    { label: '7590 sayılı Kanun, Resmî Gazete 31.07.2026, sayı 33326', url: 'https://www.resmigazete.gov.tr/eskiler/2026/07/20260731-2.htm' },
    { label: '5651 sayılı Kanun, güncel metin (mevzuat.gov.tr)', url: 'https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=5651&MevzuatTur=1&MevzuatTertip=5' },
  ],
  terms: ['ACKLOG', 'logsiem.com', 'IP', 'MAC', 'NAT', 'SHA-256', 'hash'],
  scenes: [
    {
      id: '01-hook',
      type: 'hook',
      badge: '5651 · 2026',
      headline: 'Loglar kaç yıl saklanır?',
      narration: "5651'e göre internet erişim kayıtlarını kaç yıl saklamanız gerekiyor? Bir yıl mı, iki yıl mı? Cevap yönetmelikte açıkça yazıyor.",
    },
    {
      id: '02-iki-yil',
      type: 'point',
      headline: 'İki yıl',
      text: 'Erişim kayıtları elektronik ortamda, kendi sistemlerinizde iki yıl saklanır. (Yönetmelik, madde 4)',
      narration:
        'İki yıl. İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmeliğe göre, kişilere belli bir yerde internet veren herkes erişim kayıtlarını elektronik ortamda, kendi sistemlerinde iki yıl saklar.',
    },
    {
      id: '03-erisim-kaydi',
      type: 'list',
      headline: 'Erişim kaydı ne içerir?',
      items: ['İç IP ve kullanım zamanı', 'Cihazın MAC adresi', 'Hedef IP adresi', "NAT'ta gerçek IP ve port"],
      narration:
        "Erişim kaydı da tanımlı: iç IP adresi ve kullanım zamanı, cihazın MAC adresi, hedef IP adresi ve NAT yapıyorsanız kullanıcıya verilen gerçek IP ile port.",
    },
    {
      id: '04-ticari',
      type: 'point',
      headline: 'İnternet salonlarına ek kural',
      text: 'Kayıtların bütünlüğünü teyit eden değer her gün kaydedilir, o da iki yıl saklanır. (Madde 5)',
      narration: 'İnternet salonu gibi ticari işletmelerde, kayıtların bütünlüğünü teyit eden değer de her gün kaydedilip iki yıl saklanıyor.',
    },
    {
      id: '05-2026',
      type: 'point',
      headline: '2026 notu',
      text: 'Yetki Siber Güvenlik Başkanlığına geçti; yeni düzenleme çıkana kadar mevcut yönetmelik uygulanır.',
      narration: 'Not: Temmuz 2026 itibarıyla yetki Siber Güvenlik Başkanlığında; yeni düzenleme çıkana kadar bu yönetmelik uygulanıyor.',
    },
    {
      id: '06-cta',
      type: 'cta',
      headline: '5651 saklama süreleri',
      url: 'logsiem.com/regulasyon/5651-log-saklama-sureleri',
      subline: 'ACKLOG: 5651 imzalama ve SHA-256 hash',
      narration: "Ayrıntılar ve kontrol listesi logsiem.com'da. ACKLOG, 5651 için log dosyalarını imzalıyor ve SHA-256 hash değerini hesaplıyor.",
    },
  ],
};
