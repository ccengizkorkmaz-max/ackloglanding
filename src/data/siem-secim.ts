// "Yerli SIEM yazılımları" karşılaştırma ve seçim sayfasının verisi.
// Ürün bilgileri 23 Aralık 2026'da üreticilerin kendi sayfalarından, belge bilgileri TRTEST'in açık
// listesinden okundu. Ürünler alfabetik sırada; puan ve sıralama yok. Bir bilgiyi değiştirirken
// kaynağını yeniden açın ve checkedAt ile updatedAt'i güncelleyin.
// TRTEST belgeleri birer yıllık: en erken biteni 29 Ocak 2027 (Infraskope), 30 Ocak 2027 (Logsign).

export const SELECTION_PATH = '/karsilastirma/yerli-siem-yazilimlari';
export const SCORE_FILE = '/dosyalar/siem-teklif-karsilastirma-tablosu.xlsx';

export const selectionPage = {
  publishedAt: '2026-12-23',
  title: 'Yerli SIEM Yazılımları 2026: Karşılaştırma ve Seçim Rehberi',
  description:
    'Türkiye’de geliştirilen 8 SIEM, TRTEST belgeleri, yabancı SIEM’lerden farkları ve teklif alırken sorulacak 7 soru. Excel karşılaştırma tablosuyla.',
};

export const checkedAt = '23 Aralık 2026';

export const SOURCES = {
  trtest: 'https://tr-test.com.tr/Home/Certificates',
  law7545: 'https://www.mevzuat.gov.tr/mevzuatmetin/1.5.7545.pdf',
  law4734: 'https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=4734&MevzuatTur=1&MevzuatTertip=5',
  kvkk: 'https://www.kvkk.gov.tr/Icerik/2053/Yurtdisina-Aktarim',
  guide: 'https://www.cyber.gc.ca/en/guidance/using-security-information-event-management-tools-manage-cyber-security-risks-itsm80024',
  sentinelRegions: 'https://learn.microsoft.com/en-us/azure/sentinel/geographical-availability-data-residency',
  sentinelPortal: 'https://learn.microsoft.com/en-us/azure/sentinel/microsoft-sentinel-defender-portal',
  secopsRegions: 'https://cloud.google.com/terms/secops/data-residency',
  elasticRegions: 'https://www.elastic.co/docs/deploy-manage/deploy/elastic-cloud/regions',
  wazuhCloud: 'https://documentation.wazuh.com/current/cloud-service/your-environment/technical-faq.html',
  wazuh5: 'https://documentation.wazuh.com/current/release-notes/release-5-0-0.html',
  splunkLicense: 'https://help.splunk.com/en/splunk-enterprise/administer/admin-manual/10.6/manage-splunk-licenses/about-license-violations',
  qradarSaas: 'https://www.paloaltonetworks.com/services/support/end-of-life-announcements/end-of-life-summary',
  qradar76: 'https://www.ibm.com/support/pages/node/7273696',
  fortisiemLicense: 'https://docs.fortinet.com/document/fortisiem/7.6.0/user-guide/530899/license-enforcement',
  eventlog: 'https://www.manageengine.com/products/eventlog/pricing-details.html',
};

/** Yerli SIEM ürünleri, alfabetik. scope ve deploy üreticinin kendi anlatımının özeti. */
export const domesticProducts: { name: string; maker: string; scope: string; deploy: string; href: string }[] = [
  {
    name: 'ACKLOG',
    maker: 'BTRİSK',
    scope: 'SIEM, SOAR ve log yönetimi tek üründe. 5651 imzalama, MCP ile yapay zekâ erişimi.',
    deploy: 'Kendi sunucunuz ya da bulut ortamınız',
    href: 'https://acklog.com/siem/',
  },
  {
    name: 'CSIEM (CryptoSIM)',
    maker: 'CRYPTTECH',
    scope: 'SIEM. SOAR (SOAIR) ve log yönetimi (CRYPTOLOG) ailedeki ayrı ürünler.',
    deploy: 'Kendi altyapınız',
    href: 'https://www.crypttech.com/',
  },
  {
    name: 'Infraskope SIEM+',
    maker: 'Karmasis',
    scope: 'SIEM. Ajanlı ya da ajansız toplama. Kurumsal ve 5651 olmak üzere iki sürüm.',
    deploy: 'Sayfasında yazmıyor',
    href: 'https://karmasis.com/urunlerimiz/infraskope-siem/',
  },
  {
    name: 'LogAlarm SUITE',
    maker: 'Ankara Donanım Yazılım',
    scope: 'SIEM, davranış analizi (UEBA), tehdit istihbaratı, yapay zekâ ajanları, uyum paketleri.',
    deploy: 'Kendi sunucunuz, hibrit ya da yerli özel bulut',
    href: 'https://www.logalarm.com.tr/',
  },
  {
    name: 'Logsign',
    maker: 'İnnotim Yazılım',
    scope: 'SIEM, UEBA, tehdit istihbaratı, olay tespiti ve müdahale tek platformda.',
    deploy: 'Sayfasında yazmıyor',
    href: 'https://www.logsign.com/why-logsign/',
  },
  {
    name: 'OrianaSIEM',
    maker: 'Oriana Teknoloji',
    scope: 'SIEM. Log yönetimi (OrianaLOG) ailedeki ayrı ürün.',
    deploy: 'Kendi sunucunuz; öbür seçenekleri sorun',
    href: 'https://www.oriana.tech/siem',
  },
  {
    name: 'PONIVA XDR',
    maker: 'PONA Teknoloji',
    scope: 'SIEM, XDR ve SOAR; UEBA, uç nokta ajanı, 5651 için imza zinciri.',
    deploy: 'Kurum içinde çalışan sanal makine',
    href: 'https://www.pona.com.tr/cozumler/xdr/',
  },
  {
    name: 'scopSOC',
    maker: 'MAY Siber',
    scope: 'SIEM ve güvenlik operasyon merkezi platformu; olay yönetimi, sistem izleme, SOAR entegrasyonu.',
    deploy: 'Sayfasında yazmıyor',
    href: 'https://www.maysiber.com/urunler/scop-soc/',
  },
];

/** TRTEST'in açık listesindeki SIEM belgeleri. Seviye belgede yazdığı gibi; sıralama anlamı yüklemeyin. */
export const trtestRows = [
  { product: 'Infraskope V26', no: 'SIEM-26/01', level: 'B', valid: '29.01.2026 – 29.01.2027', id: 423 },
  { product: 'LogAlarm V2', no: 'SIEM-26/03', level: 'A', valid: '16.03.2026 – 16.03.2027', id: 436 },
  { product: 'Logsign v6.4', no: 'SIEM-26/02', level: 'C', valid: '30.01.2026 – 30.01.2027', id: 424 },
  { product: 'OrianaSIEM V1', no: 'SIEM-26/04', level: 'A', valid: '16.03.2026 – 16.03.2027', id: 435 },
];

export const foreignProducts: { name: string; deploy: string; pricing: string; note: string; href: string; linkText: string }[] = [
  {
    name: 'Elastic Security',
    deploy: 'Kendi sunucunuz ya da Elastic Cloud',
    pricing: 'Sunucu belleği; bulutta alınan ve saklanan GB',
    note: 'Bulut bölgeleri arasında Türkiye yok.',
    href: SOURCES.elasticRegions,
    linkText: 'Bölge listesi',
  },
  {
    name: 'FortiSIEM',
    deploy: 'Donanım, sanal makine ya da bulut',
    pricing: 'Cihaz ve EPS ya da günlük GB',
    note: 'EPS lisansın 1,1 katını aşar ve birikmiş hak biterse fazla olaylar kaydedilmez.',
    href: SOURCES.fortisiemLicense,
    linkText: 'Lisans kuralı',
  },
  {
    name: 'Google Security Operations',
    deploy: 'Yalnız bulut',
    pricing: 'Alınan veri',
    note: 'Bulut bölgeleri arasında Türkiye yok.',
    href: SOURCES.secopsRegions,
    linkText: 'Bölge listesi',
  },
  {
    name: 'IBM QRadar',
    deploy: 'Kendi sunucunuz',
    pricing: 'EPS ve ağ akışı ya da sunucu sayısı',
    note: 'Bulut sürümü 14 Nisan 2026’da kapandı. Kendi sunucunuza kurulan ürün sürüyor: 7.6 sürümü 30 Haziran 2026’da çıktı.',
    href: SOURCES.qradar76,
    linkText: 'IBM yaşam döngüsü',
  },
  {
    name: 'ManageEngine EventLog Analyzer',
    deploy: 'Kendi sunucunuz',
    pricing: 'Log kaynağı sayısı',
    note: 'Liste fiyatı açık: 10 kaynak için yıllık 795 dolar.',
    href: SOURCES.eventlog,
    linkText: 'Fiyat listesi',
  },
  {
    name: 'Microsoft Sentinel',
    deploy: 'Yalnız bulut',
    pricing: 'Alınan GB',
    note: 'Bulut bölgeleri arasında Türkiye yok. 31 Mart 2027’den sonra yalnız Defender portalından yönetilecek.',
    href: SOURCES.sentinelRegions,
    linkText: 'Bölge listesi',
  },
  {
    name: 'Splunk Enterprise Security',
    deploy: 'Kendi sunucunuz ya da Splunk Cloud',
    pricing: 'Günlük GB, işlem gücü ya da etkinlik',
    note: 'Günlük 100 GB’tan küçük lisansta 60 günde 45 aşım uyarısı aramayı kapatır.',
    href: SOURCES.splunkLicense,
    linkText: 'Lisans kuralı',
  },
  {
    name: 'Wazuh',
    deploy: 'Kendi sunucunuz ya da Wazuh Cloud',
    pricing: 'Yazılım ücretsiz ve açık kaynak; emek sizde',
    note: '5.0 sürümü 15 Aralık 2026’da çıktı. 4.x kurulumu yerinde yükseltilmiyor: yeni kurulum yapılıp veri taşınıyor, özel kurallar yeniden yazılıyor.',
    href: SOURCES.wazuh5,
    linkText: 'Sürüm notu',
  },
];

export const situationRows = [
  {
    situation: 'Kamu ihalesiyle alıyorsunuz',
    pick: 'Yerli',
    why: 'Yerli yazılım ürünü teklif edene %15 fiyat avantajı zorunlu (4734 md. 63/c). Yerli malı belgesi gerekir.',
  },
  {
    situation: 'Kamu kurumu ya da kritik altyapısınız',
    pick: 'Yerli ya da kendi sunucunuza kurulan',
    why: 'Kanun yerli ve milli ürüne öncelik verir (7545 md. 4/1-d). Yönetmelik taslağı kritik altyapı loglarının Türkiye’de kalmasını ister (md. 58).',
  },
  {
    situation: '5651 kaydını da aynı sistemden istiyorsunuz',
    pick: 'Çoğu zaman yerli',
    why: 'Log imzalama ve zaman damgası Türkiye’ye özgü bir ihtiyaç. Ürünün içinde mi, ayrı yazılım mı, sorun.',
  },
  {
    situation: 'Sistemleriniz Microsoft bulutunda, loglar yurt dışında durabilir',
    pick: 'Microsoft Sentinel’i de değerlendirin',
    why: 'Sunucu kurmazsınız. Fatura log hacmiyle büyür; kişisel veri için KVKK md. 9’a uymanız gerekir.',
  },
  {
    situation: 'Birkaç ülkede tek güvenlik merkezi kuruyorsunuz',
    pick: 'Çoğu zaman yabancı',
    why: 'O ülkelerde destek veren iş ortağı ve dil seçeneği daha önemli hâle gelir.',
  },
  {
    situation: 'Lisans bütçeniz yok, Linux ve kural yazmayı bilen ekibiniz var',
    pick: 'Wazuh gibi açık kaynak',
    why: 'Yazılım ücretsizdir; kurulum, kural, yükseltme ve arıza sizin işiniz olur.',
  },
  {
    situation: 'Yalnız 5651 kaydı tutmanız gerekiyor',
    pick: 'SIEM değil, log yönetimi',
    why: 'Korelasyon ve alarm kullanmayacaksanız SIEM için ödemeyin.',
  },
];

export const documentRows = [
  {
    doc: 'TRTEST SIEM belgesi',
    issuer: 'TRTEST',
    shows: 'Ürünün belirli bir sürümünün TRTEST-TSGK-SIEM-02 kriterine göre denendiğini. Bir yıl geçerli.',
    ask: 'Teklif edilen sürüm, belgedeki sürüm mü?',
  },
  {
    doc: 'Yerli malı belgesi',
    issuer: 'Sanayi ve ticaret odaları',
    shows: 'İhalede yerli ürün fiyat avantajının dayanağını (4734 md. 63/e). Bir yıl geçerli.',
    ask: 'İhale tarihinde geçerli mi?',
  },
  {
    doc: 'Siber Güvenlik Başkanlığı yetkisi',
    issuer: 'Siber Güvenlik Başkanlığı',
    shows: 'Kamu ve kritik altyapıya satış için aranacak yetkiyi (7545 md. 7/1-c).',
    ask: `${checkedAt} itibarıyla yayımlanmış bir yetkili üretici listesi bulamadık. “Yetkiliyiz” diyenden belgesini isteyin.`,
  },
];

export const questions: { title: string; ask: string; why: string; link?: { href: string; text: string } }[] = [
  {
    title: 'Saniyede kaç olay (EPS) üretiyoruz?',
    ask: 'Teklif ortalamaya göre mi, en yoğun saate göre mi hazırlandı?',
    why: 'Ortalama EPS, günlük olay sayısının 86.400’e bölümüdür. Boyutu en yoğun saate göre seçin; tahmin yerine birkaç günlük gerçek logu sayın.',
    link: { href: '/araclar/eps-hesaplayici', text: 'EPS hesaplayıcı' },
  },
  {
    title: 'Lisans neye göre, aşınca ne oluyor?',
    ask: 'Sınır aşılırsa log mu düşer, arama mı kapanır, ek fatura mı gelir?',
    why: 'EPS, günlük GB, cihaz ve kaynak sayısı doğrudan karşılaştırılamaz. Aşım kuralını sözleşmeye yazdırın.',
  },
  {
    title: 'Logları ne kadar, nerede saklayacağız?',
    ask: 'Hızlı aranan loglar kaç gün, arşiv kaç yıl? Arşivden geri yükleme ne kadar sürer?',
    why: '1.000 EPS ve olay başına 500 bayt, sıkıştırmadan önce günde 43 GB, yılda yaklaşık 16 TB eder.',
    link: { href: '/araclar/log-retention-hesaplayici', text: 'Saklama hesaplayıcı' },
  },
  {
    title: 'Bizim kaynaklarımızı okuyabiliyor mu?',
    ask: 'Hazır ayrıştırıcı bizim model ve sürümümüz için mi? Özel uygulamamızınkini kim, kaç güne yazacak?',
    why: 'Alanlarına ayrılmamış log aranır ama kurala bağlanamaz. Kendi cihaz listenizi verip satır satır yanıt isteyin.',
  },
  {
    title: 'Neyi tespit ediyor?',
    ask: 'Hazır kural sayısını değil, senaryo listesini istiyoruz. İnce ayarı kim yapacak?',
    why: 'Yüzlerce hazır kural, ayarlanmazsa kimsenin bakmadığı alarm yığınına döner.',
    link: { href: '/siem-use-cases', text: 'Senaryo örnekleri' },
  },
  {
    title: 'Nerede çalışacak?',
    ask: 'Loglar, yedekler ve destek erişimi Türkiye’de mi kalıyor?',
    why: 'Yurt dışındaki bulut, loglardaki kişisel veriler için yurt dışına aktarım demektir. Standart sözleşme imzalanırsa 5 iş günü içinde KVKK’ya bildirilir.',
  },
  {
    title: 'Arıza çıkınca kim bakacak?',
    ask: 'Yanıt süresi sözleşmede yazıyor mu? Türkçe ve yerinde destek kimden gelecek?',
    why: 'Destek saatini, sürüm yükseltmeyi ve sözleşme bitince loglarınızı nasıl geri alacağınızı da yazdırın.',
  },
];

export const costRows = [
  { item: 'Lisans ya da abonelik', ask: '3 yıllık toplam; yenileme artışı neye bağlı, hangi para birimi?' },
  { item: 'Sunucu ve disk', ask: 'Hızlı disk, arşiv ve yedek birlikte' },
  { item: 'Bakım ve destek', ask: 'Yıllık oran, ilk yıl dahil mi?' },
  { item: 'Kurulum ve ayrıştırıcı yazımı', ask: 'Kaç kaynak dahil, fazlası kaç gün?' },
  { item: 'Eğitim', ask: 'Kaç kişi, kaç gün?' },
  { item: 'İşletecek kişiler', ask: 'Haftada kaç saat? Çoğu teklifte yazmaz ama en büyük kalem olabilir.' },
];

export const trialSteps = [
  { title: 'Gerçek kaynak bağlayın', text: 'Firewall, domain controller ve kendi yazdırdığınız bir uygulama. Örnek veriyle yapılan gösteri yetmez.' },
  { title: 'EPS ve diski ölçün', text: 'Bir hafta sonunda ölçülen değeri tekliftekiyle karşılaştırın.' },
  { title: 'Bir logu kendiniz ayrıştırın', text: 'Üretici ekrana dokunmadan. Kaç dakika sürdü, not edin.' },
  { title: 'Üç alarm tetikleyin', text: 'Art arda yanlış şifre, yönetici grubuna kullanıcı ekleme, bir kaynağın susması.' },
  { title: 'Eski bir olayı bulun', text: 'Bir hafta önceki tek bir girişi arayın. Arşivden geri yüklemeyi de deneyin.' },
  { title: 'Raporu müdürünüze gösterin', text: 'Okuyan anlıyor mu? Denetimde sunacağınız rapor bu olacak.' },
];

export const fitYes = [
  'SIEM, SOAR ve log yönetimini ayrı ayrı almak istemiyorsanız',
  'Loglar kendi sunucunuzda kalacaksa',
  '5651 imzalamayı aynı üründen bekliyorsanız',
  'Yeni bir log kaynağını kod yazmadan, kendi ekibinizle tanıtmak istiyorsanız',
  'Loglarınızı bir yapay zekâ asistanına sormak istiyorsanız (MCP)',
];

export const fitNo = [
  'Uç nokta (EDR), ağ tespiti (NDR) ya da ayrıcalıklı hesap yönetimi (PAM) arıyorsanız: bunlar ayrı ürünlerdir',
  'Sunucusunu üreticinin işlettiği hazır bir bulut hizmeti istiyorsanız: ACKLOG sizin ortamınıza kurulur',
  'Tek firewall’unuz var ve yalnız 5651 kaydı tutacaksanız: daha basit bir log yönetimi ürünü yeter',
];

/** Seçici: işaretlenen durum, teklife yazılacak maddeyi açar. */
export const needs: { id: string; label: string; clause: string }[] = [
  { id: 'ihale', label: 'Kamu ihalesiyle alacağız', clause: 'İhale tarihinde geçerli yerli malı belgesi teklifle birlikte sunulacak.' },
  { id: 'kritik', label: 'Kamu ya da kritik altyapıyız', clause: 'Loglar, yedekler ve yönetim bileşenleri Türkiye’de, bizim belirlediğimiz ortamda çalışacak.' },
  { id: '5651', label: '5651 kaydını da tutacak', clause: 'Log imzalama ürünün içinde olacak; zaman damgasının ücretli olup olmadığı teklifte yazacak.' },
  { id: 'kvkk', label: 'Loglarda kişisel veri var', clause: 'Saklama süresi kaynak bazında ayarlanacak; süresi dolan log silinecek; kim hangi loga baktı, kaydı tutulacak.' },
  { id: 'buyume', label: 'Log hacmimiz hızla artıyor', clause: 'Sınır aşılınca log kaybolmayacak; ek kapasitenin birim fiyatı bugünden yazılacak.' },
  { id: 'ekip', label: 'Küçük bir BT ekibiyiz', clause: 'Kurulum, ilk kuralların ince ayarı ve ilk üç ayın alarm gözden geçirmesi teklife dahil olacak.' },
  { id: 'ozel', label: 'Kendi yazdığımız uygulamalar var', clause: 'Özel uygulama logları için ayrıştırıcıyı kendi ekibimiz de arayüzden yazabilecek.' },
  { id: 'gecis', label: 'Başka bir SIEM’den geçeceğiz', clause: 'Eski logların nasıl okunacağı, kuralların nasıl taşınacağı ve iki sistemin kaç hafta birlikte çalışacağı yazılacak.' },
];

export const selectionFaqs = [
  {
    question: 'En iyi yerli SIEM hangisi?',
    answer:
      'Her kuruma uyan tek bir ürün yok. Önce loglarınızın nerede duracağını, sistemi kimin işleteceğini ve üç yıllık bütçenizi netleştirin. Sonra iki ya da üç ürünü kendi loglarınızla en az iki hafta deneyin. Üreticilerin sitelerindeki “en hızlı”, “lider” gibi ifadeler sizin log kaynaklarınızda ne olacağını göstermez.',
  },
  {
    question: 'Yerli SIEM ürünleri hangileri?',
    answer:
      'Türkiye’de geliştirilen başlıca SIEM’ler alfabetik sırayla ACKLOG, CSIEM (CryptoSIM), Infraskope SIEM+, LogAlarm, Logsign, OrianaSIEM, PONIVA XDR ve scopSOC. FortiLogger, SonLogger, Berqnet ve Labris LOG da yerlidir ama SIEM değil, log kaydı ve 5651 tarafındadır.',
  },
  {
    question: 'TRTEST belgeli SIEM’ler hangileri?',
    answer:
      'TRTEST’in açık listesinde 23 Aralık 2026’da dört geçerli SIEM belgesi vardı: Infraskope V26 (B seviye), LogAlarm V2 (A seviye), Logsign v6.4 (C seviye) ve OrianaSIEM V1 (A seviye). Belgeler bir yıl geçerlidir. Teklif aldığınız gün listeyi TRTEST’in sitesinden yeniden kontrol edin.',
  },
  {
    question: 'Kamu kurumları yerli SIEM almak zorunda mı?',
    answer:
      '7545 sayılı Siber Güvenlik Kanunu yerli ve milli ürünlerin öncelikle tercih edileceğini söyler (md. 4/1-d). Ayrıca kamu kurumları ve kritik altyapıların ürünleri Başkanlıkça yetkilendirilmiş ve belgelendirilmiş üreticilerden almasını ister (md. 7/1-c). Mal alımı ihalesinde yerli yazılım ürününe %15 fiyat avantajı tanınması zorunludur (4734 md. 63/c). Yani yabancı ürün adıyla yasaklanmıyor, ama yerli ürün açıkça öne geçiyor.',
  },
  {
    question: 'QRadar bitti mi?',
    answer:
      'Hayır. Biten, bulut sürümü: QRadar on Cloud ve QRadar Suite SIEM 14 Nisan 2026’da kapandı. Kendi sunucunuza kurulan QRadar SIEM sürüyor; IBM 7.6 sürümünü 30 Haziran 2026’da çıkardı.',
  },
  {
    question: 'Ücretsiz bir SIEM yeterli olur mu?',
    answer:
      'Wazuh gibi açık kaynak ürünler lisans parası istemez, işi size bırakır: kurulum, kural yazma, yükseltme ve arıza. Linux bilen ve haftada düzenli saat ayırabilen biri varsa iyi bir başlangıçtır. 5651 imzalama ve Türkçe destek ihtiyacınızı ayrıca çözmeniz gerekir.',
  },
  {
    question: 'Yerli SIEM fiyatları ne kadar?',
    answer:
      'Bu sayfadaki yerli üreticilerin sitelerinde liste fiyatı bulamadık; fiyat log hacmine, saklama süresine ve modüllere göre teklifle veriliyor. Teklifleri karşılaştırmak için hepsine aynı EPS, aynı saklama süresi ve aynı kaynak listesini verin, üç yıllık toplamı isteyin.',
  },
  {
    question: 'SIEM mi, log yönetimi mi almalıyım?',
    answer:
      'Yalnız kayıt tutup gerektiğinde arayacaksanız log yönetimi yeter. Farklı sistemlerdeki olayları ilişkilendirip saldırı sırasında alarm almak istiyorsanız SIEM gerekir. Alarma bakacak kimse yoksa önce bunu çözün; bakılmayan alarm işe yaramaz.',
  },
];
