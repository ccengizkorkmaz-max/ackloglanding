// Hafta 1 (uyumluluk) · Shorts
// Dayanak: 5651 sayılı Kanun madde 2 (toplu kullanım sağlayıcı tanımı) ve madde 7/2;
// İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik (RG 11.04.2017/30035) madde 3 (e) ve madde 4.
export default {
  id: 's01b-misafir-wifi-5651',
  kind: 'short',
  week: 1,
  publishDate: '2026-12-26',
  title: 'Misafirlere Wi-Fi veriyorsanız 5651 #Shorts',
  landing: 'https://logsiem.com/wiki/wi-fi-misafir-kullanici-loglama-cozumleri',
  secondary: { label: '5651 Kontrol Listesi', url: 'https://logsiem.com/araclar/5651-checklist' },
  description: `Misafirlerinize Wi-Fi veriyorsanız 5651 sayılı Kanunun tanımıyla toplu kullanım sağlayıcısınız: "Kişilere belli bir yerde ve belli bir süre internet ortamı kullanım olanağı sağlayan." Yönetmeliğin 4. maddesi üç şey istiyor: içerik filtreleme sistemi, erişim kayıtlarını iki yıl saklamak ve kamuya açık alanlarda kullanıcıları SMS ve benzeri yöntemlerle tanımlamak.

{{LINKS}}

{{SOURCES}}`,
  hashtags: '#5651 #WiFi #ACKLOG #Shorts',
  tags: [
    'misafir wifi 5651',
    'otel wifi loglama',
    'kafe wifi 5651',
    'hotspot loglama',
    'sms doğrulama wifi',
    'toplu kullanım sağlayıcı',
    '5651 loglama',
    'erişim kayıtları',
    'acklog',
    'logsiem',
    'shorts',
  ],
  pinnedComment: "Misafir Wi-Fi için hangi kayıtları nereden toplayacağınızı anlatan rehber logsiem.com'da.",
  sources: [
    { label: '5651 sayılı Kanun, madde 2 ve 7 (mevzuat.gov.tr)', url: 'https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=5651&MevzuatTur=1&MevzuatTertip=5' },
    { label: 'İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik, Resmî Gazete 11.04.2017, sayı 30035', url: 'https://www.resmigazete.gov.tr/eskiler/2017/04/20170411-3.htm' },
  ],
  terms: ['ACKLOG', 'logsiem.com', 'Wi-Fi', 'IP', 'MAC', 'NAT', 'DHCP', 'firewall', 'hotspot'],
  scenes: [
    {
      id: '01-hook',
      type: 'hook',
      badge: 'OTEL · KAFE · RESTORAN',
      headline: "Misafir Wi-Fi'ınız 5651 kapsamında",
      narration: "Misafirlerinize ücretsiz Wi-Fi mı veriyorsunuz? O zaman 5651'in tanımına göre siz de bir toplu kullanım sağlayıcısınız.",
    },
    {
      id: '02-tanim',
      type: 'point',
      headline: 'Tanım geniş',
      text: 'Kişilere belli bir yerde ve belli bir süre internet ortamı kullanım olanağı sağlayan. (5651, madde 2)',
      narration: 'Kanunun tanımı: Kişilere belli bir yerde ve belli bir süre internet kullanım olanağı sağlayan. Ücret almanız gerekmiyor.',
    },
    {
      id: '03-uc-yukumluluk',
      type: 'list',
      headline: 'Yönetmelik, madde 4',
      items: ['İçerik filtreleme sistemi', 'Erişim kayıtları, iki yıl', 'SMS ve benzeri ile kullanıcı tanımlama'],
      narration:
        'Yönetmeliğin dördüncü maddesi üç şey istiyor: içerik filtreleme sistemi, erişim kayıtlarını iki yıl saklamak ve kamuya açık alanlarda kullanıcıları kısa mesaj ve benzeri yöntemlerle tanımlamak.',
    },
    {
      id: '04-erisim-kaydi',
      type: 'point',
      headline: 'Erişim kaydı',
      text: "İç IP, kullanım zamanı, MAC adresi, hedef IP, NAT'ta gerçek IP ve port",
      narration: "Erişim kaydı; iç IP adresi, kullanım zamanı, MAC adresi, hedef IP ve NAT'ta verilen gerçek IP ile porttan oluşur.",
    },
    {
      id: '05-ipucu',
      type: 'point',
      headline: 'Pratik ipucu',
      text: 'DHCP, firewall ve hotspot kayıtları aynı saate eşitlenmezse birleştirilemez.',
      narration: 'Pratik ipucu: DHCP, firewall ve hotspot cihazlarının saatleri aynı kaynağa eşitlenmezse, bu kayıt parçalarını birbirine bağlayamazsınız.',
    },
    {
      id: '06-cta',
      type: 'cta',
      headline: 'Misafir Wi-Fi loglama rehberi',
      url: 'logsiem.com/wiki/wi-fi-misafir-kullanici-loglama-cozumleri',
      subline: 'ACKLOG: logları toplar, 5651 için imzalar',
      narration: "Rehber logsiem.com'da. ACKLOG bu logları kaynağı ve biçimi ne olursa olsun toplar ve 5651 için imzalar.",
    },
  ],
};
