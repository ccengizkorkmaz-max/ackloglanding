// Hafta 1 (uyumluluk) · uzun video
// Yasal dayanak: 5651 sayılı Kanun (mevzuat.gov.tr, 7590 sayılı Kanunla 31.07.2026 değişiklikleri işlenmiş metin),
// İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik (RG 11.04.2017/30035),
// 7590 sayılı Kanun (RG 31.07.2026/33326, madde 26-27), 5326 sayılı Kabahatler Kanunu madde 17/7.
// Yayından önce: Siber Güvenlik Başkanlığının yeni bir toplu kullanım yönetmeliği yayımlayıp yayımlamadığını kontrol et.
export default {
  id: 'w01-5651-loglama',
  kind: 'long',
  week: 1,
  publishDate: '2026-12-22',
  title: '5651 Loglama 2026: Kimler Zorunlu, Cezası Ne, Loglar Nasıl Tutulur?',
  landing: 'https://logsiem.com/wiki/5651-log-yonetimi-rehberi',
  secondary: { label: '5651 Kontrol Listesi', url: 'https://logsiem.com/araclar/5651-checklist' },
  description: `5651 sayılı Kanun kapsamında internet erişim kayıtlarını kimler tutmak zorunda, kayıtlar kaç yıl saklanır, kurala uymayana ne olur? Bu videoda soruları birincil kaynaklardan, yani Kanun, İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik ve Resmî Gazete'den cevaplıyoruz.

Temmuz 2026'da yürürlüğe giren 7590 sayılı Kanunla 5651'deki yetki Siber Güvenlik Başkanlığına geçti; Başkanlık yeni ikincil düzenleme çıkarana kadar mevcut yönetmelik uygulanıyor. Videoda bu değişikliği, erişim kaydının yönetmelikteki tanımını (iç IP, zaman, MAC, hedef IP, NAT'ta gerçek IP ve port), iki yıllık saklama yükümlülüğünü ve ticari işletmelere uygulanan yaptırım basamaklarını anlatıyoruz. Ardından bu kayıtların DHCP, firewall ve hotspot sistemlerinden sahada nasıl toplanacağını ve "bu IP o saatte kimdeydi?" tatbikatını gösteriyoruz. Son bölümde ACKLOG'a MCP ile gerçek verisi üzerinden soru soruyoruz.

Bu video hukuki görüş değildir; kendi durumunuz için hukuk danışmanınıza da danışın.

{{LINKS}}

{{CHAPTERS}}

{{SOURCES}}`,
  hashtags: '#5651 #LogYönetimi #ACKLOG #Logsiem',
  tags: [
    '5651 loglama',
    '5651 sayılı kanun',
    '5651 log tutma',
    'toplu kullanım sağlayıcı',
    'erişim kayıtları',
    'log saklama süresi',
    '5651 ceza',
    'misafir wifi loglama',
    'hotspot 5651',
    'log imzalama',
    'siber güvenlik başkanlığı',
    'acklog',
    'logsiem',
  ],
  pinnedComment:
    "5651 için kendi ağınızda hangi kayıtların eksik olduğunu görmek isterseniz kontrol listesi ve ayrıntılı rehber logsiem.com'da. Sorularınızı yorumlara yazın; yönetmelik değişirse açıklamayı güncelleyeceğiz.",
  thumbnail: { kicker: '5651 · 2026', big: ['KİMLER', 'ZORUNLU?'], accent: '#f59e0b' },
  chapters: [
    { from: '01-giris', title: 'Giriş ve kaynaklar' },
    { from: '03-bolum-2026', title: "2026'da ne değişti?" },
    { from: '06-bolum-kimler', title: 'Kimler zorunlu?' },
    { from: '09-bolum-kayit', title: 'Hangi kayıtlar, kaç yıl saklanır?' },
    { from: '14-bolum-ceza', title: 'Cezası ne?' },
    { from: '17-bolum-nasil', title: 'Loglar sahada nasıl tutulur?' },
    { from: '22-acklog', title: 'ACKLOG ile 5651 ve canlı sorgu' },
  ],
  sources: [
    { label: '5651 sayılı Kanun, güncel metin (mevzuat.gov.tr)', url: 'https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=5651&MevzuatTur=1&MevzuatTertip=5' },
    { label: 'İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik, Resmî Gazete 11.04.2017, sayı 30035', url: 'https://www.resmigazete.gov.tr/eskiler/2017/04/20170411-3.htm' },
    { label: '7590 sayılı Kanun, Resmî Gazete 31.07.2026, sayı 33326 (madde 26 ve 27)', url: 'https://www.resmigazete.gov.tr/eskiler/2026/07/20260731-2.htm' },
    { label: '5326 sayılı Kabahatler Kanunu, madde 17 (mevzuat.gov.tr)', url: 'https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=5326&MevzuatTur=1&MevzuatTertip=5' },
  ],
  terms: ['ACKLOG', 'LOGSIEM', 'logsiem.com', 'MCP', 'Wi-Fi', 'IP', 'MAC', 'NAT', 'DHCP', 'NTP', 'firewall', 'hotspot', 'hash', 'SHA-256', 'syslog', 'NetFlow', 'TÜBİTAK Kamu SM', 'Windows'],
  scenes: [
    {
      id: '01-giris',
      type: 'title',
      badge: '5651 · 2026',
      headline: '5651 Loglama: Kimler Zorunlu, Cezası Ne?',
      subline: 'Kanun, yönetmelik ve sahada log tutmanın doğru yolu',
      narration:
        "Misafirlerinize Wi-Fi açıyorsanız, bir internet kafe işletiyorsanız ya da bir yerde insanlara internet sağlıyorsanız, 5651 sayılı Kanun sizi doğrudan ilgilendiriyor. Bu videoda üç soruyu birincil kaynaklardan cevaplıyoruz: Kimler zorunlu, hangi kayıtlar kaç yıl saklanır, kurala uymayana ne olur? Sonra bu kayıtları sahada nasıl tutacağınızı adım adım göstereceğiz.",
    },
    {
      id: '02-kaynaklar',
      type: 'bullets',
      badge: 'Kaynaklar',
      headline: 'Bu videonun dayandığı metinler',
      items: [
        { text: '5651 sayılı Kanun', sub: 'Madde 2 tanımlar, madde 7 toplu kullanım sağlayıcıların yükümlülükleri' },
        { text: 'Toplu Kullanım Sağlayıcıları Yönetmeliği', sub: 'Resmî Gazete, 11 Nisan 2017, sayı 30035' },
        { text: '7590 sayılı Kanun', sub: 'Resmî Gazete, 31 Temmuz 2026, sayı 33326' },
        { text: '5326 sayılı Kabahatler Kanunu', sub: 'Madde 17: idari para cezalarının yıllık güncellenmesi' },
      ],
      narration:
        "Önce kaynaklarımız. Dayanağımız 5651 sayılı Kanun ve 2017'de yayımlanan İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik. 2026'daki değişiklik için Resmî Gazete'deki 7590 sayılı Kanunu okuduk. Bu video hukuki görüş değil; kendi durumunuz için hukuk danışmanınıza da danışın.",
    },
    {
      id: '03-bolum-2026',
      type: 'section',
      index: '01',
      headline: "2026'da ne değişti?",
      subline: '5651 artık Siber Güvenlik Başkanlığının alanında',
      narration: 'İlk durak, 2026. Çünkü bu yıl 5651 sayılı Kanunda yetkili kurum değişti ve bunu bilmeden yapılan her okuma eksik kalır.',
    },
    {
      id: '04-yetki-degisti',
      type: 'bullets',
      badge: '7590 sayılı Kanun · Madde 27',
      headline: 'Yetki Siber Güvenlik Başkanlığına geçti',
      items: [
        { text: 'Kabul 24 Temmuz, yürürlük 31 Temmuz 2026', sub: '5651\'deki "Kurum" ibareleri "Başkanlık" olarak değiştirildi' },
        { text: 'Başkanlık: Siber Güvenlik Başkanlığı', sub: '5651 madde 2\'ye eklenen (v) bendi' },
        { text: 'İzin bilgisi artık Başkanlığa bildiriliyor', sub: 'Mülki amir, ticari işletmelere verilen izni otuz gün içinde bildirir (madde 7)' },
        { text: 'Trafik bilgisi tanımı genişledi', sub: 'Madde 2: "port bilgisi" ifadesinin önüne "kaynak ve hedef" eklendi' },
      ],
      narration:
        "24 Temmuz 2026'da kabul edilen ve 31 Temmuz'da Resmî Gazete'de yayımlanan 7590 sayılı Kanun, 5651'deki görevleri Bilgi Teknolojileri ve İletişim Kurumundan Siber Güvenlik Başkanlığına taşıdı. Ticari amaçlı toplu kullanım sağlayıcılara verilen izinler de artık mülki amir tarafından otuz gün içinde bu Başkanlığa bildiriliyor. Ayrıca kanundaki trafik bilgisi tanımına kaynak ve hedef port ifadesi eklendi.",
    },
    {
      id: '05-gecis-hukmu',
      type: 'law',
      source: '7545 sayılı Siber Güvenlik Kanunu · Geçici Madde 2',
      quote:
        'Bu maddeyi ihdas eden Kanunla Siber Güvenlik Başkanlığına devredilen görev ve yetkiler bakımından Siber Güvenlik Başkanlığı tarafından ikincil düzenlemeler çıkarılana kadar mevcut düzenlemelerin uygulanmasına devam olunur (…)',
      note: '7590 sayılı Kanunun 26. maddesiyle eklendi. Eski düzenlemelerdeki Kurum atıfları Siber Güvenlik Başkanlığına yapılmış sayılır.',
      narration:
        "Peki 2017 yönetmeliği hâlâ geçerli mi? 7590 sayılı Kanun, Siber Güvenlik Kanununa bir geçiş hükmü ekledi: Başkanlık yeni ikincil düzenlemeleri çıkarana kadar mevcut düzenlemeler uygulanmaya devam ediyor. Yani bugün uyacağınız kurallar, 2017 yönetmeliğindeki kurallar. Bu videoyu hazırlarken yeni bir toplu kullanım yönetmeliğine rastlamadık; yayımlanırsa açıklamayı güncelleyeceğiz.",
    },
    {
      id: '06-bolum-kimler',
      type: 'section',
      index: '02',
      headline: 'Kimler zorunlu?',
      subline: 'Toplu kullanım sağlayıcı kimdir?',
      narration: 'İkinci soru: Bu yükümlülükler kimi kapsıyor? Cevap, çoğu işletmenin sandığından daha geniş; önce kanunun tanımına bakalım.',
    },
    {
      id: '07-tanim',
      type: 'law',
      source: '5651 sayılı Kanun · Madde 2, birinci fıkra, (i) bendi',
      quote: 'Toplu kullanım sağlayıcı: Kişilere belli bir yerde ve belli bir süre internet ortamı kullanım olanağı sağlayanı,',
      note: 'Yönetmelik (madde 3) aynı tanımı "gerçek ve tüzel kişiler" diye açar.',
      narration:
        'Kanunun tanımı tek cümle: Kişilere belli bir yerde ve belli bir süre internet ortamı kullanım olanağı sağlayan, toplu kullanım sağlayıcıdır. Yönetmelik bunu gerçek ve tüzel kişiler diye açıyor; yani şahıs da olabilir, şirket ya da kurum da. Tanımda ücret, sektör, işletme büyüklüğü ya da kullanıcı sayısı şartı yok. Ölçüt basit: Bir yerde, bir süreliğine, başkalarına internet veriyor musunuz?',
    },
    {
      id: '08-iki-grup',
      type: 'table',
      badge: 'Yönetmelik · Madde 3, 4, 5',
      headline: 'İki grup, iki ayrı yükümlülük listesi',
      columns: ['Konu', 'Toplu kullanım sağlayıcı', 'Ticari amaçla toplu kullanım'],
      rows: [
        ['Kim?', 'Belli yerde, belli süre internet veren', 'Ücretli internet salonu ve benzerleri'],
        ['Yükümlülük maddesi', 'Madde 4', 'Madde 5'],
        ['İzin belgesi', 'Kanunda aranmıyor', 'Mülki idare amirinden'],
        ['Erişim kayıtları', 'İki yıl', 'İki yıl'],
        ['Bütünlük değeri', 'Ayrıca sayılmamış', 'Her gün kaydedilir, iki yıl'],
      ],
      note: 'Ticari tanımı yönetmeliğin madde 3 (l) bendindedir.',
      narration:
        'Yönetmelik iki grup tanımlıyor. Birincisi genel grup: Tanım gereği, misafirine Wi-Fi açan otel, kafe ya da restoran gibi belli bir yerde belli bir süre internet veren herkes. İkincisi ticari amaçla toplu kullanım sağlayıcılar; yönetmeliğin tarifiyle internet salonu ve benzeri umuma açık yerlerde ücret karşılığı internet verenler. İkinci grubun yükü daha ağır: İzin belgesi alır, mülki idare amirliğindeki denetleme komisyonu tarafından denetlenir ve kayıtlarının bütünlüğünü her gün kanıtlamak zorundadır.',
    },
    {
      id: '09-bolum-kayit',
      type: 'section',
      index: '03',
      headline: 'Hangi kayıtlar, kaç yıl?',
      subline: 'Yönetmeliğin "erişim kayıtları" tanımı',
      narration: 'Üçüncü soru: Tam olarak neyi kaydedeceksiniz ve ne kadar saklayacaksınız? Yönetmelik ikisini de açıkça yazıyor.',
    },
    {
      id: '10-erisim-kaydi',
      type: 'bullets',
      badge: 'Yönetmelik · Madde 3, (e) bendi',
      headline: 'Erişim kaydı beş parçadan oluşur',
      items: [
        { text: 'İç ağda dağıtılan IP adresi', sub: 'Hangi cihaza hangi iç IP verildi' },
        { text: 'Kullanıma başlama ve bitiş zamanı', sub: 'İç IP o cihazda ne zaman başladı, ne zaman bitti' },
        { text: 'Cihazın MAC adresi', sub: 'Yönetmelikteki adıyla "tekil ağ cihaz numarası"' },
        { text: 'Hedef IP adresi', sub: 'Kullanıcının bağlandığı adres' },
        { text: "NAT'ta kullanıcıya tahsis edilen gerçek IP ve port", sub: 'Dış IP adresini portlarla paylaştıran ağlar için' },
      ],
      narration:
        "Yönetmelik erişim kaydını tek tek sayıyor. İç ağınızda dağıtılan IP adresi; bu adresin kullanılmaya başlandığı ve bittiği zaman; o adresi kullanan cihazın MAC adresi; kullanıcının bağlandığı hedef IP adresi. Son madde kolayca atlanır: Dış IP adresini portlar aracılığıyla kullanıcılara paylaştırıyorsanız, yani NAT yapıyorsanız, kullanıcıya düşen gerçek IP ve port bilgisini de kaydetmeniz gerekiyor.",
    },
    {
      id: '11-saklama-suresi',
      type: 'law',
      source: 'Toplu Kullanım Sağlayıcıları Yönetmeliği · Madde 4',
      quote:
        'İnternet toplu kullanım sağlayıcılarının yükümlülükleri şunlardır: a) Konusu suç oluşturan içeriklere erişimi önleyici tedbirleri almak amacıyla içerik filtreleme sistemini kullanmak. b) Erişim kayıtlarını elektronik ortamda kendi sistemlerine kaydetmek ve iki yıl süre ile saklamak.',
      note: '(c) bendi: Kamuya açık alanlarda internet verenler, kullanıcıları SMS ve benzeri yöntemlerle tanımlayacak sistemleri kurar.',
      narration:
        'Süre net: Erişim kayıtları elektronik ortamda, kendi sistemlerinizde iki yıl saklanır. Aynı madde iki yükümlülük daha getiriyor. Suç oluşturan içeriğe erişimi önlemek için içerik filtreleme sistemi kullanmak. Ve kamuya açık alanlarda internet veriyorsanız, kullanıcıları kısa mesaj ve benzeri yöntemlerle tanımlayacak bir sistem kurmak. Kafelerde telefonunuza kod gönderen giriş ekranlarının dayanağı bu bent.',
    },
    {
      id: '12-ticari-ek',
      type: 'bullets',
      badge: 'Yönetmelik · Madde 5',
      headline: 'Ticari işletmelere ek yükler',
      items: [
        { text: 'Mülki idare amirinden izin belgesi' },
        { text: 'İçerik filtresi ve güvenli internet hizmeti', sub: 'Filtre aktif ve güncel tutulur, devre dışı kalması önlenir' },
        { text: 'Erişim sağlayıcıdan sabit IP', sub: 'Değişiklik on beş gün içinde mülki idare amirliğine bildirilir' },
        { text: 'Erişim kayıtları iki yıl' },
        { text: 'Bütünlüğü teyit eden değer, her gün', sub: 'Doğruluk, bütünlük ve gizliliği teyit eden değer de iki yıl saklanır' },
      ],
      narration:
        'Ticari işletmeler için liste uzuyor. İzin belgesi, içerik filtresinin yanında güvenli internet hizmeti, sabit IP adresi ve iki yıllık kayıt. Bir de kritik bir ek var: Kayıtların doğruluğunu, bütünlüğünü ve gizliliğini teyit eden değer her gün kaydedilecek ve o da iki yıl saklanacak. Log imzalama dediğimiz uygulamanın açık dayanağı bu bent.',
    },
    {
      id: '13-kim-ne-kadar',
      type: 'table',
      headline: 'Kim, neyi, ne kadar saklar?',
      columns: ['Kim', 'Ne', 'Süre', 'Dayanak'],
      rows: [
        ['Toplu kullanım sağlayıcı', 'Erişim kayıtları', 'İki yıl', 'Yönetmelik, madde 4'],
        ['Ticari toplu kullanım', 'Kayıt ve bütünlük değeri', 'İki yıl', 'Yönetmelik, madde 5'],
        ['Yer sağlayıcı (barındırma)', 'Trafik bilgisi', '1 ile 2 yıl arası *', 'Kanun, madde 5'],
        ['Erişim sağlayıcı', 'Trafik bilgisi', '6 ay ile 2 yıl arası *', 'Kanun, madde 6'],
      ],
      note: '* Kesin süreyi kanun değil, ilgili yönetmelik belirler.',
      narration:
        'Kayıt tutma yükü yalnız toplu kullanım sağlayıcıda değil. Kanun, barındırma hizmeti veren yer sağlayıcılara trafik bilgisini bir ile iki yıl arasında; kullanıcılarına internet erişimi sağlayan erişim sağlayıcılara altı ay ile iki yıl arasında saklama yükümlülüğü veriyor; kesin süreyi yönetmelik belirliyor. Toplu kullanım tarafında ise cevap tek: iki yıl.',
    },
    {
      id: '14-bolum-ceza',
      type: 'section',
      index: '04',
      headline: 'Cezası ne?',
      subline: 'Yaptırımlar kime, nasıl uygulanır?',
      narration: 'Dördüncü soru, en çok merak edilen: Kurala uymazsanız ne olur ve yaptırım tam olarak kime uygulanır?',
    },
    {
      id: '15-yaptirim',
      type: 'steps',
      badge: 'Kanun madde 7 · Yönetmelik madde 7 ve 11',
      headline: 'Ticari işletmede yaptırım basamakları',
      steps: [
        { title: 'İlk ihlal', text: 'Mülki idare amiri yazılı olarak uyarır' },
        { title: 'İhlal sürerse', text: 'Üç güne kadar kapatma' },
        { title: 'İhlal tekrarlanırsa', text: 'İdari para cezası, Kabahatler Kanunu usulüyle' },
        { title: 'İzinsiz açılan işyeri', text: 'Tutanakla mühürlenerek resen kapatılır' },
      ],
      narration:
        'Kanunun yedinci maddesi, ticari amaçla toplu kullanım sağlayıcılar için mülki amire uyarma, idari para cezası ya da üç güne kadar faaliyeti durdurma yetkisi veriyor. Yönetmelik bunu basamaklandırıyor: İlk ihlalde yazılı uyarı, ihlal sürerse üç güne kadar kapatma, tekrarında idari para cezası. İzin almadan açılan işyeri ise mühürlenip kapatılıyor. Tutar vermiyoruz: Kabahatler Kanunu gereği idari para cezaları her yıl yeniden değerleme oranıyla artırılıyor ve 2026 için resmî bir tutar ilanı bulamadık.',
    },
    {
      id: '16-ticari-olmayan',
      type: 'law',
      source: '5651 sayılı Kanun · Madde 7, fıkra 2',
      quote:
        'Ticari amaçla olup olmadığına bakılmaksızın bütün internet toplu kullanım sağlayıcılar, konusu suç oluşturan içeriklere erişimin engellenmesi ve kullanıma ilişkin erişim kayıtlarının tutulması hususlarında yönetmelikle belirlenen tedbirleri almakla yükümlüdür.',
      note: 'Aynı maddenin yaptırım fıkrası (fıkra 4) ticari amaçla toplu kullanım sağlayıcıları sayar.',
      narration:
        'Peki ticari değilseniz? Yedinci maddenin ikinci fıkrası açık: Ticari olsun olmasın bütün toplu kullanım sağlayıcılar erişim kayıtlarını tutmakla yükümlü. Yaptırım fıkrası ise ticari işletmeleri sayıyor. Bunu rahatlama sebebi saymayın: Bir gün ağınızdaki bir IP adresi sorulduğunda kayıt yoksa, o işlemin hangi cihazdan çıktığını gösteremezsiniz.',
    },
    {
      id: '17-bolum-nasil',
      type: 'section',
      index: '05',
      headline: 'Loglar sahada nasıl tutulur?',
      subline: 'DHCP, firewall, hotspot ve saat',
      narration: 'Şimdi sahaya inelim. Yönetmelik bir ürün ya da yöntem dayatmıyor, ne kaydedileceğini söylüyor; nasıl kaydedeceğiniz size kalıyor.',
    },
    {
      id: '18-kaynak-cihazlar',
      type: 'table',
      headline: 'Erişim kaydının parçaları nereden gelir?',
      columns: ['Kayıt alanı', 'Tipik kaynak', 'Dikkat'],
      rows: [
        ['İç IP, MAC, başlangıç ve bitiş', 'DHCP sunucusu', 'Kira (lease) kayıtları açık olsun'],
        ['Hedef IP', 'Firewall trafik logu', 'İzin verilen trafik de loglansın'],
        ["NAT'ta gerçek IP ve port", 'Firewall NAT logu', 'Çevrilen kaynak port kayıtta olsun'],
        ['Kullanıcı tanımlama', 'Hotspot giriş ekranı', 'Kamuya açık alanlarda SMS ile'],
        ['Zaman', 'NTP ile eşitlenmiş saat', 'Bütün cihazlar aynı zaman kaynağında'],
      ],
      narration:
        "Pratikte bu alanlar birkaç kaynaktan gelir. İç IP, MAC adresi ve kullanım zamanı genellikle DHCP sunucusunun kayıtlarında. Hedef IP adresi ve NAT ile verilen gerçek IP ve port, firewall'un trafik ve NAT loglarında; bunun için yalnız engellenen değil, izin verilen trafiğin de loglanması gerekir. Kamuya açık alanlarda kullanıcı tanımlama, kısa mesajla doğrulama yapan hotspot sisteminden gelir. Hepsini birbirine bağlayan şey saattir: Bütün cihazlar NTP ile aynı zaman kaynağına eşitlenmeli.",
    },
    {
      id: '19-tatbikat',
      type: 'steps',
      badge: 'Tatbikat',
      headline: 'Asıl test: Bu IP o saatte kimdeydi?',
      steps: [
        { title: 'Soru gelir', text: 'Şu dış IP ve port, şu tarih ve saatte kimdeydi?' },
        { title: 'NAT kaydı', text: 'Dış IP ve porttan iç IP adresine inin' },
        { title: 'DHCP kaydı', text: 'İç IP adresinden o saatteki MAC adresine inin' },
        { title: 'Hotspot oturumu', text: 'Kamuya açık ağda MAC adresinden kullanıcı tanımlamaya inin' },
        { title: 'Kanıt', text: 'Kayıtların değişmediğini bütünlük değeriyle gösterin' },
      ],
      narration:
        'Uyumluluğun gerçek testi şu soru: Şu dış IP adresi ve port, şu tarihte, şu saatte kimdeydi? Cevap bir zincir. NAT kaydından iç IP adresine, DHCP kaydından o saatteki MAC adresine, kamuya açık bir ağdaysanız oradan hotspot oturumuna inersiniz. Zincirin bir halkası eksikse, örneğin NAT kayıtları tutulmuyorsa, soru cevapsız kalır. Son halka kanıt: Kayıtların sonradan değiştirilmediğini gösterebilmek. Bu tatbikatı yılda birkaç kez, aylar önceki bir tarih için yapın.',
    },
    {
      id: '20-sik-hatalar',
      type: 'bullets',
      badge: 'Sahadan',
      headline: 'Zinciri koparan beş hata',
      items: [
        { text: 'Yalnız engellenen trafiği loglamak', sub: 'Hedef IP için izin verilen trafik de kayıtta olmalı' },
        { text: 'NAT port bilgisini atlamak', sub: 'Tek dış IP arkasındaki cihazlar birbirinden ayrılamaz' },
        { text: 'Cihaz saatlerini eşitlememek', sub: 'DHCP ve firewall kayıtları aynı ana oturmaz' },
        { text: 'Logu yalnız cihazın üzerinde tutmak', sub: 'Cihaz değişince ya da sıfırlanınca kayıt da gider' },
        { text: 'Susan kaynağı fark etmemek', sub: 'Boşluk ancak kayıt istendiğinde ortaya çıkar' },
      ],
      narration:
        "Sahada zinciri koparan tipik hatalar şunlar. Firewall'da yalnız engellenen trafiği loglamak; oysa hedef IP için izin verilen trafik gerekir. NAT port bilgisini atlamak; tek dış IP arkasındaki yüzlerce cihaz birbirinden ayrılamaz. Cihaz saatlerini eşitlememek. Logu yalnız cihazın kendi belleğinde tutmak; cihaz değişince kayıt da gider. Ve bir kaynağın log göndermeyi bıraktığını fark etmemek; bu boşluk çoğu zaman ancak bir kayıt istendiğinde fark edilir.",
    },
    {
      id: '21-iki-yil',
      type: 'bullets',
      headline: 'İki yıl boyunca sağlam saklamak',
      items: [
        { text: 'Kendi sisteminizde, elektronik ortamda', sub: 'Yönetmeliğin ifadesi: "kendi sistemlerine kaydetmek"' },
        { text: 'Her gün için bütünlük değeri', sub: 'Günlük dosyaların hash değerini üretin ve ayrıca saklayın' },
        { text: 'Zaman damgası, mümkünse', sub: 'Kaydın o tarihte var olduğunu üçüncü bir taraf kanıtlar' },
        { text: 'Gizliliği koruyun', sub: 'Okuma yetkisini sınırlayın, kayıtlara erişimi de loglayın' },
        { text: 'Kapasiteyi baştan hesaplayın', sub: 'İki yıllık hacim için disk ve arşiv planı' },
      ],
      narration:
        'Saklama tarafında birkaç alışkanlık işinizi kolaylaştırır. Kayıtları kendi sisteminizde, elektronik ortamda tutun. Her günün kaydı için bir bütünlük değeri, yani hash üretin; ticari işletmeler için bu zaten yönetmeliğin istediği şey. Mümkünse zaman damgasıyla kaydın o tarihte var olduğunu kanıtlayın. Okuma yetkisini sınırlayın, çünkü yönetmelik gizliliği de sayıyor. Ve iki yıllık hacmi baştan hesaplayın; disk dolunca en eski kaydı silen bir sistem, kuralı sessizce çiğner.',
    },
    {
      id: '22-acklog',
      type: 'bullets',
      badge: 'ACKLOG',
      headline: 'ACKLOG bu zincirde ne yapar?',
      items: [
        { text: 'Kaynak ve biçim ne olursa olsun toplar', sub: "Syslog, NetFlow, dosya, veritabanı; Windows'ta ajan gerekmez" },
        { text: 'Bir kaynaktan log gelmezse alarm üretir', sub: 'Susan DHCP sunucusu ya da firewall fark edilir' },
        { text: 'Kodsuz ayrıştırma', sub: 'Grok, regex, JSON kuralları arayüzde kurulur, ham log üzerinde denenir' },
        { text: '5651 imzalama', sub: 'Kendi imzası ve SHA-256 hash; TÜBİTAK Kamu SM zaman damgası isteğe bağlı' },
      ],
      narration:
        "LOGSIEM'in geliştirdiği ACKLOG bu zincirin toplama ve kanıt tarafını üstleniyor. Firewall, DHCP ya da hotspot; kaynak ve biçim ne olursa olsun logları topluyor, syslog ve NetFlow dahil. Bir kaynaktan log gelmezse alarm üretiyor; boşluğu iki yıl sonra değil, kaynak sustuğunda fark ediyorsunuz. Ayrıştırma kurallarını kod yazmadan arayüzde kurup ham log üzerinde deniyorsunuz. 5651 için log dosyalarını kendi imzasıyla imzalıyor ve SHA-256 hash değeri hesaplıyor. TÜBİTAK Kamu SM zaman damgası isteğe bağlı; kendi hesabınızla kullanıyorsunuz.",
    },
    {
      id: '23-mcp-kaynaklar',
      type: 'mcp',
      question: 'Son 24 saatte log göndermeyen kaynak var mı? Varsa en son ne zaman log geldi?',
      want: 'NodeName bazında son 24 saatteki log sayısı ve son log zamanı; en az log gönderen ya da hiç göndermeyen kaynaklar',
      period: 'now-24h',
      tool: 'acklog_search',
      query: 'NodeName=* | agg count, max(EventTime) as SonLog by NodeName | sort SonLog',
      resultTitle: "46 tanımlı kaynaktan 8'i son 24 saatte log göndermedi",
      columns: ['Kaynak', 'Tür', 'Son log'],
      rows: [
        ['FW_ISKENDERUN', 'FortiGate', '30 günde hiç yok'],
        ['FW_ODAK_MADEN', 'FortiGate', '30 günde hiç yok'],
        ['EFLOW', 'Windows', '30 günde hiç yok'],
        ['LOGO_MANAGE', 'Windows', '30 günde hiç yok'],
        ['TOHUMFON_APP', 'Uygulama', '30 günde hiç yok'],
        ['MENGINE', 'Windows', '01.12.2026 22:57'],
        ['SECURE_GATEWAY', 'Windows', '01.12.2026 22:57'],
        ['TRAPPOT', 'Btrisk Trappot', '10.12.2026 11:14'],
      ],
      insight: "İki şube firewall'undan 30 gündür tek log yok: o şubelerin erişim kaydı ACKLOG'da yok.",
      dataNote: 'Negmar · 14 Ara 2026 · list_log_sources + acklog_search',
      narration:
        "Şimdi gerçek bir ACKLOG ortamına MCP üzerinden soralım: Son 24 saatte log göndermeyen kaynak var mı? Yanıt düşündürücü. Tanımlı 46 kaynaktan 8'i son 24 saatte tek kayıt göndermemiş. Bunların ikisi şube firewall'u ve otuz gündür hiç log yok; yani o şubelerin erişim kayıtları ACKLOG'a hiç ulaşmamış. İki Windows sunucusu da 1 Aralık gecesinden beri sessiz. Cihazlar kapatılmış da olabilir; ama bunu bir kayıt istendiğinde değil, bugün öğrenmek istersiniz.",
    },
    {
      id: '24-mcp-hedefler',
      type: 'mcp',
      question: 'Son 24 saatte dışarıya en çok bağlantı açan iç IP adresleri hangileri?',
      want: 'Firewall trafik loglarında SourceIP bazında bağlantı sayısı ve farklı DestinationIP sayısı, ilk 10; NAT kaynak IP ve port alanları varsa bir örnek satır',
      period: 'now-24h',
      tool: 'acklog_search',
      query: 'NodeName=FW* type=traffic action!=deny DestinationIPCountryName!=Reserved | agg count, dc(DestinationIP) as Hedef by SourceIP | sort - count | size 5',
      resultTitle: 'İç IP, hedef IP ve NAT çıkışı kayıtta',
      columns: ['İç IP', 'Cihaz', 'Bağlantı', 'Farklı hedef'],
      rows: [
        ['192.168.1.220', 'srv-ngmdc02', '507.471', '281'],
        ['172.16.75.101', 'envanterde yok', '135.014', '3.710'],
        ['192.168.1.172', 'srv-bnkaktarim', '97.770', '270'],
        ['192.168.1.235', 'srv-izleyici', '88.297', '195'],
        ['172.16.2.112', 'cli-vardiyat', '61.743', '869'],
      ],
      insight: 'NAT örneği: 172.16.55.42:7547, dışarıya 170.84.253.222:64399 olarak çıkmış (transip, transport).',
      dataNote: 'Negmar · 13-14 Ara 2026 · cihaz adları run_discovery_query',
      narration:
        "İkinci soru erişim kaydının içeriğine dair: Son 24 saatte dışarıya en çok bağlantı açan iç IP adresleri hangileri? Listenin başında ikinci etki alanı denetleyicisi var; yarım milyonu aşan bağlantının neredeyse tamamı DNS sorgusu, yani beklenen bir tablo. İkinci sıradaki adres ise üç bin yedi yüz on farklı hedefe gitmiş ve envanterde adı yok; ayrıca bakılmaya değer. Kayıtlarda NAT alanları da dolu: İç IP ve portun dışarıya hangi gerçek IP ve portla çıktığı yazıyor. Yönetmeliğin istediği zincirin firewall halkası tam. MCP araçları yalnız veri okuyor, ACKLOG'da hiçbir ayarı değiştirmiyor.",
    },
    {
      id: '25-ozet',
      type: 'bullets',
      badge: 'Özet',
      headline: '5651 için beş adım',
      items: [
        { text: 'Ağınız toplu kullanım tanımına giriyor mu?' },
        { text: 'Erişim kaydı: iç IP, zaman, MAC, hedef IP, NAT portu' },
        { text: 'İki yıl, kendi sisteminizde, bütünlüğü kanıtlı' },
        { text: 'Kamuya açık alanda SMS ile kullanıcı tanımlama' },
        { text: 'Yılda birkaç kez "bu IP kimdeydi?" tatbikatı' },
      ],
      narration:
        'Toparlayalım. Ağınızın toplu kullanım tanımına girip girmediğine bakın. Erişim kaydında iç IP, zaman, MAC adresi, hedef IP ve NAT portu eksiksiz olsun. Kayıtları iki yıl, kendi sisteminizde ve bütünlüğünü kanıtlayarak saklayın. Kamuya açık alanda kullanıcıyı kısa mesajla tanımlayın. Ve yılda birkaç kez, bu IP kimdeydi tatbikatını yapın.',
    },
    {
      id: '26-cta',
      type: 'cta',
      headline: '5651 rehberi ve kontrol listesi',
      url: 'logsiem.com/wiki/5651-log-yonetimi-rehberi',
      subline: 'Kontrol listesi: logsiem.com/araclar/5651-checklist',
      narration:
        "Ayrıntılı 5651 rehberi ve kontrol listesi logsiem.com'da; bağlantılar açıklamada. ACKLOG ile kendi loglarınızı nasıl toplayıp imzalayacağınızı görmek isterseniz aynı adresten demo isteyebilirsiniz. Bir sonraki videoda Windows'un 4625 olayıyla başarısız oturum açmaları okuyacağız. Abone olmayı unutmayın.",
    },
  ],
};
