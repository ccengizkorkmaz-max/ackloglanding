export default {
  id: 'w08-siem-alirken-7-soru',
  kind: 'long',
  week: 8,
  publishDate: '2027-02-09',
  title: 'SIEM Alırken Sorulacak 7 Soru: EPS, Lisans, Saklama Süresi, Yerli Ürün',
  landing: 'https://logsiem.com/araclar/eps-hesaplayici',
  secondary: { label: 'Demo Talebi', url: 'https://logsiem.com/demo-talep' },
  description: `SIEM tekliflerini karşılaştırırken neye bakmalısınız? Üreticiden bağımsız bu rehberde yedi soruyu ele alıyoruz: EPS nedir ve nasıl ölçülür, EPS, günlük hacim (GB/gün) ve cihaz bazlı lisans modelleri, sıcak ve soğuk saklama ile kaba depolama hesabı, log kaynakları ve ayrıştırma emeği, tespit içeriği ve alarm ayarı, kurum içi ve bulut kurulum ile KVKK madde 9 (yurt dışına aktarım), destek ve kamu ihalelerinde yerli malı ile yerli yazılım fiyat avantajı (4734 madde 63). Sonunda toplam sahip olma maliyeti tablosu, deneme kurulumu (PoC) kontrol listesi ve gerçek bir ACKLOG ortamında canlı EPS ölçümü var.

{{LINKS}}

{{CHAPTERS}}

{{SOURCES}}`,
  hashtags: '#SIEM #EPS #KVKK #ACKLOG #Logsiem',
  tags: [
    'siem nasıl seçilir',
    'siem satın alma',
    'siem lisans modelleri',
    'eps nedir',
    'eps hesaplama',
    'siem fiyatları',
    'log saklama süresi',
    'kvkk yurt dışına aktarım',
    'yerli siem',
    'siem poc',
    'toplam sahip olma maliyeti',
    'acklog',
    'logsiem',
  ],
  pinnedComment:
    'SIEM seçerken sizin için en zor soru hangisiydi? EPS değerinizi hesaplamak için sitemizdeki EPS hesaplayıcıyı kullanabilirsiniz.',
  thumbnail: { kicker: 'SIEM SATIN ALMA REHBERİ', big: ['ALMADAN ÖNCE', '7 SORU'], accent: '#22c55e' },
  chapters: [
    { from: '01-giris', title: 'Giriş: SIEM alırken 7 soru' },
    { from: '02-s1-eps', title: 'Soru 1-2: EPS ve lisans modeli' },
    { from: '08-s3-saklama', title: 'Soru 3: Saklama süresi, depolama ve KVKK' },
    { from: '12-s4-kaynak', title: 'Soru 4-5: Log kaynakları ve tespit içeriği' },
    { from: '16-s6-kurulum', title: 'Soru 6-7: Kurum içi mi bulut mu, destek ve yerli ürün' },
    { from: '21-s8-tco', title: 'Toplam maliyet ve PoC kontrol listesi' },
    { from: '24-mcp-eps', title: 'ACKLOG ile canlı EPS ölçümü' },
  ],
  sources: [
    {
      label: '6698 sayılı Kişisel Verilerin Korunması Kanunu, madde 3, 4 ve 9 (mevzuat.gov.tr)',
      url: 'https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=6698&MevzuatTur=1&MevzuatTertip=5',
    },
    {
      label: '4734 sayılı Kamu İhale Kanunu, madde 63/c (yerli yazılım ürününe yüzde 15 fiyat avantajı mecburi) ve 63/e (mevzuat.gov.tr)',
      url: 'https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=4734&MevzuatTur=1&MevzuatTertip=5',
    },
  ],
  terms: [
    'ACKLOG',
    'MCP',
    'SIEM',
    'EPS',
    'Events Per Second',
    'node',
    'UEBA',
    'SOAR',
    'KVKK',
    'firewall',
    'syslog',
    'API',
    'Windows',
    'WMI',
    'NetFlow',
    'M365',
    'Google Workspace',
    'ISO',
  ],
  scenes: [
    {
      id: '01-giris',
      type: 'title',
      badge: 'SIEM SATIN ALMA REHBERİ',
      headline: 'SIEM alırken sorulacak 7 soru',
      subline: 'EPS, lisans, saklama süresi, KVKK ve yerli ürün',
      narration:
        'Bir SIEM teklifi aldınız, belki üç tane. Biri EPS\'e göre fiyatlıyor, biri günlük gigabayta göre, biri cihaz sayısına göre. Hangisi sizin için doğru? Bu videoda üreticiden bağımsız yedi soru soracağız: EPS, lisans modeli, saklama süresi, log kaynakları, tespit içeriği, kurulum yeri ve destek. Sonunda da toplam maliyeti ve bir deneme kurulumunun kontrol listesini çıkaracağız.',
    },
    {
      id: '02-s1-eps',
      type: 'section',
      index: '01',
      headline: 'Soru 1: Kaç EPS üretiyorum?',
      subline: 'Events Per Second',
      narration:
        'Birinci soru: Kaç EPS, yani Events Per Second üretiyorum? Bütün boyutlandırma bu sayıyla başlar.',
    },
    {
      id: '03-eps-nedir',
      type: 'bullets',
      badge: 'EPS',
      headline: 'EPS nedir, ortalaması nasıl bulunur?',
      items: [
        { text: 'EPS = saniyedeki olay sayısı', sub: 'Bir log satırı çoğu zaman bir olaydır' },
        { text: 'Ortalama EPS = günlük olay / 86.400', sub: 'Örnek: günde 8.640.000 olay = ortalama 100 EPS' },
        { text: 'Tepe EPS ortalamadan yüksektir', sub: 'Mesai başı, yedek saati, saldırı anı' },
        { text: 'Kaynak türü fark eder', sub: 'Firewall ve etki alanı denetleyicileri genellikle en çok log üretenlerdir' },
      ],
      narration:
        'EPS, saniyede gelen olay sayısıdır; bir log satırı çoğu zaman bir olaydır. Ortalamayı bulmak kolay: günlük olay sayısını 86.400\'e, yani bir gündeki saniye sayısına bölün. Günde 8.640.000 olay, ortalama 100 EPS eder. Ama sistemi ortalamaya göre değil, tepeye göre boyutlandırın: mesai başında herkes oturum açarken, yedek saatinde ya da bir saldırı anında EPS ortalamanın birkaç katına çıkabilir. Kaynak türü de fark eder; firewall ve etki alanı denetleyicileri genellikle en çok log üreten kaynaklardır.',
    },
    {
      id: '04-eps-olcum',
      type: 'steps',
      badge: 'EPS',
      headline: 'EPS\'i tahminle değil, ölçümle bulun',
      steps: [
        { title: 'Kaynakları listeleyin', text: 'Firewall, sunucu, etki alanı denetleyicisi, ağ cihazı, uygulama: kaçar tane?' },
        { title: 'Birkaç gün örnekleyin', text: 'Her türden birkaç kaynağın günlük olay sayısını gerçek loglardan sayın.' },
        { title: 'Ortalama ve tepeyi bulun', text: 'Günlük toplamı 86.400\'e bölün; en yoğun saatin değerini ayrıca not edin.' },
        { title: 'Büyüme payı ekleyin', text: 'Yeni kaynaklar ve daha ayrıntılı denetim ayarları EPS\'i artırır.' },
        { title: 'Deneme kurulumunda doğrulayın', text: 'Tahmininizi, deneme kurulumunda ölçülen değerle karşılaştırın.' },
      ],
      narration:
        'EPS\'i tahminle değil, ölçümle bulun. Önce kaynaklarınızı türüne göre listeleyin. Sonra her türden birkaç kaynağın birkaç günlük gerçek olay sayısını çıkarın. Ortalamayı hesaplayın, en yoğun saati ayrıca not edin. Büyüme payı ekleyin: yeni kaynaklar ve daha ayrıntılı denetim ayarları EPS\'i artırır. En sonda bu tahmini, deneme kurulumunda ölçülen değerle karşılaştırın. İlk hesap için sitemizdeki EPS hesaplayıcıyı kullanabilirsiniz.',
    },
    {
      id: '05-s2-lisans',
      type: 'section',
      index: '02',
      headline: 'Soru 2: Lisans neye göre ölçülüyor?',
      narration:
        'İkinci soru: Lisans neye göre ölçülüyor? Aynı ortam, farklı modellerde çok farklı fiyatlanabilir.',
    },
    {
      id: '06-lisans-modelleri',
      type: 'table',
      badge: 'LİSANS',
      headline: 'Üç yaygın lisans modeli',
      columns: ['Model', 'Neyi sayar', 'Dikkat edin'],
      rows: [
        ['EPS', 'Saniyedeki olay', 'Tepe aşımında ne oluyor?'],
        ['Günlük hacim (GB/gün)', 'Günde alınan veri', 'Ham mı, sıkıştırılmış mı?'],
        ['Cihaz / node', 'Log gönderen kaynak', 'Çok log üreten cihaz da tek sayılır'],
      ],
      narration:
        'Üç yaygın model var. EPS modelinde saniyedeki olay sayısı lisanslanır; sorulacak soru, tepe aşımında ne olduğudur. Günlük hacim modelinde günde alınan gigabayt sayılır; ölçülen hacmin ham mı, sıkıştırılmış mı olduğunu netleştirin. Cihaz ya da node modelinde log gönderen kaynak sayılır; çok log üreten bir firewall da tek cihazdır. Hiçbiri kendi başına iyi ya da kötü değildir; sizin log profilinize uyanı seçin ve her teklifi aynı ortam varsayımıyla hesaplatın.',
    },
    {
      id: '07-lisans-sorular',
      type: 'bullets',
      badge: 'LİSANS',
      headline: 'Teklifte mutlaka sorun',
      items: [
        { text: 'Limit aşılırsa ne olur?', sub: 'Loglar düşer mi, kuyruğa mı alınır, ek ücret mi çıkar?' },
        { text: 'Kalıcı lisans mı, abonelik mi?', sub: 'Yıllık bakım ve yenileme bedeli teklifte yazılı mı?' },
        { text: 'Hangi modüller dahil?', sub: 'Korelasyon, UEBA, SOAR, raporlama ayrı mı fiyatlanıyor?' },
        { text: 'Test ortamı ve ikinci kurulum', sub: 'Ayrıca lisans gerektiriyor mu?' },
        { text: 'Büyüme fiyatı', sub: 'Ek kapasitenin birim fiyatı bugünden yazılsın' },
      ],
      narration:
        'Teklifte şunları mutlaka sorun. Limit aşılırsa ne oluyor: loglar düşüyor mu, kuyruğa mı alınıyor, ek ücret mi çıkıyor? Lisans kalıcı mı, abonelik mi; yıllık bakım ve yenileme bedeli yazılı mı? Korelasyon, UEBA, SOAR ve raporlama fiyata dahil mi? Test ortamı ya da ikinci bir kurulum ayrıca lisans istiyor mu? Ve büyüdüğünüzde ek kapasitenin birim fiyatını bugünden yazılı alın.',
    },
    {
      id: '08-s3-saklama',
      type: 'section',
      index: '03',
      headline: 'Soru 3: Logları ne kadar, nerede saklayacağım?',
      subline: 'Saklama süresi ve depolama',
      narration:
        'Üçüncü soru: Logları ne kadar süre ve nerede saklayacağım? Depolama, toplam maliyetin en çok gözden kaçan kalemlerinden biridir.',
    },
    {
      id: '09-depolama',
      type: 'code',
      badge: 'DEPOLAMA',
      headline: 'Kaba depolama hesabı',
      lang: 'text',
      lines: [
        'Örnek: 1.000 EPS, olay başına ortalama 500 bayt',
        '',
        '1.000 x 500 bayt     = 500 KB / saniye',
        '500 KB x 86.400 sn   = 43,2 GB / gün (ham)',
        '43,2 GB x 365 gün    ≈ 15,8 TB / yıl (ham)',
        '',
        'Sıkıştırma ve indeks payı ürüne göre değişir;',
        'üreticiden kendi loglarınızla ölçüm isteyin.',
      ],
      note: 'Ondalık birimler: 1 GB = 1.000.000.000 bayt',
      narration:
        'Kaba bir hesap yapalım. Bin EPS ve olay başına ortalama 500 bayt varsayalım. Bu, saniyede 500 kilobayt, günde yaklaşık 43 gigabayt, yılda yaklaşık 16 terabayt ham veri eder. Gerçek disk ihtiyacı sıkıştırmaya ve indekse göre üründen ürüne değişir; bu yüzden üreticiden, kendi loglarınızla ölçülmüş bir rakam isteyin. Olay boyutu da bir varsayımdır: bir Windows olayı ile bir firewall satırının boyutu aynı değildir.',
    },
    {
      id: '10-sicak-soguk',
      type: 'bullets',
      badge: 'SAKLAMA',
      headline: 'Sıcak ve soğuk saklama',
      items: [
        { text: 'Sıcak katman', sub: 'Hızlı arama ve korelasyon; daha pahalı disk' },
        { text: 'Soğuk katman ya da arşiv', sub: 'Ucuz depolama; aramadan önce geri yükleme gerekebilir' },
        { text: 'Geri yükleme süresi', sub: 'Bir yıl önceki logu bulmak ne kadar sürüyor, ek ücret var mı?' },
        { text: 'Bütünlük', sub: 'Arşiv imzalanıyor mu, değiştirilmediği kanıtlanabiliyor mu?' },
      ],
      narration:
        'Saklamayı iki katmanda düşünün. Sıcak katman hızlı arama ve korelasyon içindir, diski daha pahalıdır. Soğuk katman ya da arşiv ucuzdur, ama aramadan önce geri yükleme gerekebilir. Teklifte iki katmanın sürelerini ayrı ayrı yazdırın ve bir yıl önceki bir logu bulmanın ne kadar sürdüğünü sorun. Arşivin bütünlüğünü de sorun: dosyalar imzalanıyor mu, değiştirilmedikleri kanıtlanabiliyor mu?',
    },
    {
      id: '11-kvkk-saklama',
      type: 'law',
      source: 'KVKK (6698 sayılı Kanun) · Madde 4/2-d',
      quote: 'İlgili mevzuatta öngörülen veya işlendikleri amaç için gerekli olan süre kadar muhafaza edilme.',
      note: 'Madde 3: kişisel veri, kimliği belirli veya belirlenebilir gerçek kişiye ilişkin her türlü bilgidir.',
      narration:
        'Süreyi belirlerken iki yönü birden düşünün. Bazı düzenlemeler logları belli bir süre saklamanızı ister. Öte yandan KVKK\'ya göre kişisel veri, kimliği belirli ya da belirlenebilir gerçek kişiye ilişkin her türlü bilgidir; loglardaki kullanıcı adları da bu kapsama girebilir. Kanunun dördüncü maddesi bu verilerin, ilgili mevzuatta öngörülen ya da işlendikleri amaç için gerekli olan süre kadar saklanmasını ister. Yani hem alt sınırı hem üst sınırı yazılı bir politikaya bağlayın.',
    },
    {
      id: '12-s4-kaynak',
      type: 'section',
      index: '04',
      headline: 'Soru 4: Kaynaklarımı toplayıp ayrıştırabiliyor mu?',
      narration:
        'Dördüncü soru: Benim log kaynaklarımı toplayıp doğru alanlara ayırabiliyor mu?',
    },
    {
      id: '13-kaynaklar',
      type: 'bullets',
      badge: 'KAYNAKLAR',
      headline: 'Toplama ve ayrıştırma',
      items: [
        { text: 'Kaynak listenizi verin', sub: 'Firewall, etki alanı denetleyicisi, sunucular, veritabanı, bulut, uygulamalar' },
        { text: 'Toplama yöntemi', sub: 'Ajan mı, syslog mu, API mi? Her kaynak için ayrı sorun' },
        { text: 'Hazır ayrıştırıcı', sub: 'Sizin cihaz modeliniz ve sürümünüz için mi, genel bir şablon mu?' },
        { text: 'Özel uygulama logları', sub: 'Ayrıştırmayı kim yazacak, ne kadar sürecek, ücretli mi?' },
        { text: 'Susan kaynak', sub: 'Bir kaynaktan log gelmezse uyarı üretiyor mu?' },
      ],
      narration:
        'Üreticiye kendi kaynak listenizi verin ve her biri için ayrı cevap isteyin. Bu kaynak nasıl toplanıyor: ajanla mı, syslog ile mi, API ile mi? Hazır ayrıştırıcı sizin cihaz modeliniz ve sürümünüz için mi, yoksa genel bir şablon mu? Kendi yazdığınız uygulamaların logları için ayrıştırmayı kim yazacak, ne kadar sürecek, ücretli mi? Ayrıştırılmayan log çoğu zaman yalnız metin olarak aranır, alanlara dayalı kurallarda kullanılamaz. Son olarak, bir kaynak sustuğunda sistem sizi uyarıyor mu?',
    },
    {
      id: '14-s5-tespit',
      type: 'section',
      index: '05',
      headline: 'Soru 5: Tespit içeriği ve alarm ayarı',
      narration:
        'Beşinci soru: Hazır tespit içeriği ne kadar işe yarar ve alarmları kim ayarlayacak?',
    },
    {
      id: '15-tespit',
      type: 'bullets',
      badge: 'TESPİT',
      headline: 'Kural sayısı değil, kapsam',
      items: [
        { text: 'Ne tespit ediyor?', sub: 'Kural sayısı yerine senaryo listesi isteyin' },
        { text: 'Kendi kuralınızı yazabiliyor musunuz?', sub: 'Gerçek zamanlı ve zamanlanmış kural, korelasyon' },
        { text: 'Alarm yağmuru', sub: 'Eşikleme ve gruplama var mı? Günde kaç alarm bekleniyor?' },
        { text: 'Bildirim kanalları', sub: 'E-posta, SMS, mesajlaşma, iş takip sistemi' },
        { text: 'İnce ayarı kim yapacak?', sub: 'Sizin ekibiniz mi, üretici mi, iş ortağı mı?' },
      ],
      narration:
        'Hazır kural sayısı etkileyici görünür, ama asıl soru neyi tespit ettiğidir. Kural sayısı yerine senaryo listesi isteyin: kaba kuvvet denemesi, yetkili bir gruba üye ekleme, mesai dışı erişim gibi. Kendi kuralınızı yazabildiğinizi, gerçek zamanlı ve zamanlanmış kural desteğini kontrol edin. Alarm yağmuru, ekibin alarmlara güvenini hızla tüketir; eşikleme ve gruplama olup olmadığını sorun. Ve en önemlisi: kuralların ince ayarını kim yapacak, sizin ekibiniz mi, üretici mi?',
    },
    {
      id: '16-s6-kurulum',
      type: 'section',
      index: '06',
      headline: 'Soru 6: Kendi sunucunuz mu, bulut mu?',
      subline: 'Loglarınız nerede duruyor?',
      narration:
        'Altıncı soru: SIEM kendi veri merkezinizde mi çalışacak, bulutta mı? Ve loglarınız fiziksel olarak nerede duracak?',
    },
    {
      id: '17-kurum-ici-bulut',
      type: 'table',
      badge: 'KURULUM YERİ',
      headline: 'Kurum içi ve bulut',
      columns: ['', 'Kendi sunucunuz', 'Bulut (SaaS)'],
      rows: [
        ['Verinin yeri', 'Siz belirlersiniz', 'Sağlayıcının bölgesi'],
        ['Donanım ve bakım', 'Sizde', 'Sağlayıcıda'],
        ['Ölçekleme', 'Donanım ekleyerek', 'Abonelik değişikliğiyle'],
        ['Log gönderimi', 'Yerel ağ üzerinden', 'İnternet üzerinden'],
        ['Yurt dışına aktarım', 'Mimarinize bağlı', 'Bölge yurt dışıysa madde 9'],
      ],
      narration:
        'Kurum içi kurulumda verinin nerede duracağına siz karar verirsiniz; donanım ve bakım sizdedir. Bulut hizmetinde donanım sağlayıcıdadır, ölçekleme daha kolaydır, ama loglarınız sağlayıcının seçtiği bölgede durur ve internet üzerinden gönderilir. Teklifte verinin hangi ülkede tutulacağını, yedeklerin nerede olduğunu ve destek ekibinin verinize hangi ülkeden eriştiğini yazılı olarak sorun. Kurum içi kurulumda da üreticiye uzaktan destek erişimi verecekseniz aynı soru geçerlidir.',
    },
    {
      id: '18-kvkk-yurt-disi',
      type: 'law',
      source: 'KVKK (6698 sayılı Kanun) · Madde 9/1',
      quote:
        'Kişisel veriler, 5 inci ve 6 ncı maddelerde belirtilen şartlardan birinin varlığı ve aktarımın yapılacağı ülke, ülke içerisindeki sektörler veya uluslararası kuruluşlar hakkında yeterlilik kararı bulunması halinde, veri sorumluları ve veri işleyenler tarafından yurt dışına aktarılabilir.',
      note: 'Madde 9, 7499 sayılı Kanunla 2024\'te değiştirildi. Standart sözleşme, imzadan itibaren beş iş günü içinde Kuruma bildirilir.',
      narration:
        'Loglar yurt dışında tutulacaksa KVKK\'nın dokuzuncu maddesi devreye girer; bu madde 2024\'te değişti. Yurt dışına aktarım, arızi istisnalar dışında, ya aktarımın yapılacağı ülke hakkında bir yeterlilik kararına ya da kanunda sayılan uygun güvencelerden birine bağlıdır. Bu güvencelerden biri Kurulca ilan edilen standart sözleşmedir; imzalanırsa beş iş günü içinde Kuruma bildirilmesi gerekir. Bulut teklifinde bu sürecin nasıl işleyeceğini sağlayıcıyla birlikte netleştirin.',
    },
    {
      id: '19-s7-destek',
      type: 'section',
      index: '07',
      headline: 'Soru 7: Destek ve yerli ürün',
      narration:
        'Yedinci soru: Sorun çıktığında kim, hangi dilde ve ne kadar sürede yanıt verecek? Yerli ürün sizin için ne ifade ediyor?',
    },
    {
      id: '20-destek-yerli',
      type: 'bullets',
      badge: 'DESTEK',
      headline: 'Destek ve yerel varlık',
      items: [
        { text: 'Yanıt süresi yazılı mı?', sub: 'Kritik arızada ilk yanıt ve çözüm hedefi sözleşmede olsun' },
        { text: 'Türkçe ve yerinde destek', sub: 'Kim müdahale ediyor: üretici mi, iş ortağı mı?' },
        { text: 'Güncelleme ve yol haritası', sub: 'Yeni kaynak desteği ve kurallar ne sıklıkla geliyor?' },
        { text: 'Kamu ihalesi: yerli malı', sub: '4734 madde 63/c: mal alımında yüzde 15\'e kadar fiyat avantajı sağlanabilir' },
        { text: 'Yerli yazılım: yüzde 15 mecburi', sub: 'Yerli yazılım ürünü teklif edene zorunlu; yerli malı belgesini isteyin' },
      ],
      narration:
        'Destekte iki şeyi yazılı isteyin: kritik bir arızada ilk yanıt süresi ve çözüm hedefi. Türkçe ve yerinde destek veren kim, üretici mi, iş ortağı mı? Güncellemeler ve yeni kaynak desteği ne sıklıkla geliyor? Kamu kurumuysanız bir de yerli malı konusu var: 4734 sayılı Kamu İhale Kanunu\'nun altmış üçüncü maddesine göre mal alımı ihalelerinde yerli malı teklif edenlere yüzde 15\'e kadar fiyat avantajı sağlanabilir. Yerli yazılım ürünü teklif edenlere ise yüzde 15 fiyat avantajı sağlanması mecburidir; SIEM bir yazılım ürünü olduğu için bu kurala özellikle bakın. Avantajı talep eden teklifte yerliliği, yerli malı belgesiyle isteyin.',
    },
    {
      id: '21-s8-tco',
      type: 'section',
      index: '08',
      headline: 'Toplam maliyet ve deneme kurulumu',
      narration:
        'Yedi sorunun cevabını topladınız. Şimdi bunları toplam sahip olma maliyetine ve bir deneme kurulumuna çevirelim.',
    },
    {
      id: '22-tco',
      type: 'table',
      badge: 'TOPLAM MALİYET',
      headline: 'Toplam sahip olma maliyeti',
      columns: ['Kalem', 'Sorulacak'],
      rows: [
        ['Lisans ya da abonelik', 'Üç ve beş yıllık toplam'],
        ['Donanım ve depolama', 'Sıcak ve soğuk katman, yedek'],
        ['Bakım ve yenileme', 'Yıllık oran ve artış koşulu'],
        ['Kurulum ve entegrasyon', 'Ayrıştırıcı yazımı dahil mi?'],
        ['İnsan', 'Kural, alarm ve bakım için kaç kişi?'],
        ['Eğitim', 'Ekip için kaç gün, kaç kişi?'],
      ],
      narration:
        'Toplam maliyeti en az üç yıl için hesaplayın. Lisans ya da abonelik bedelinin yanına donanımı ve iki katmanlı depolamayı, yıllık bakım ve yenileme oranını, kurulum ve entegrasyon hizmetini ekleyin. Sık unutulan kalem insandır: kuralları ayarlayacak, alarmlara bakacak ve sistemi güncel tutacak ekibin zamanı. Eğitimi de unutmayın. İlk yıl ucuz görünen bir teklif, üç yılın sonunda pahalıya gelebilir. Teklifleri ancak bu tabloyu doldurduktan sonra karşılaştırın.',
    },
    {
      id: '23-poc',
      type: 'steps',
      badge: 'PoC',
      headline: 'Deneme kurulumu (PoC) kontrol listesi',
      steps: [
        { title: 'Gerçek kaynaklarla kurun', text: 'Firewall, etki alanı denetleyicisi ve en az bir özel uygulama logu.' },
        { title: 'EPS ve depolamayı ölçün', text: 'Tahmininizi ölçülen EPS ve günlük disk kullanımıyla karşılaştırın.' },
        { title: 'Bir logu siz ayrıştırın', text: 'Üreticiye bırakmadan, arayüzde kendiniz deneyin.' },
        { title: 'Senaryoları tetikleyin', text: 'Kaba kuvvet, yetkili gruba ekleme, susan kaynak: alarm geliyor mu?' },
        { title: 'Arama ve raporu deneyin', text: 'Bir ay önceki bir olayı ne kadar sürede buluyorsunuz?' },
      ],
      narration:
        'Deneme kurulumunda kendi ortamınızı kullanın. Bir: Gerçek kaynaklarla kurun; firewall, etki alanı denetleyicisi ve en az bir özel uygulama logu. İki: EPS\'i ve günlük disk kullanımını ölçün, tahmininizle karşılaştırın. Üç: Bir logun ayrıştırmasını üreticiye bırakmadan kendiniz yapın. Dört: Senaryoları siz tetikleyin; kaba kuvvet denemesi, yetkili gruba ekleme, bir kaynağı susturma. Alarm geliyor mu? Beş: Bir ay önceki bir olayı arayın ve ne kadar sürede bulduğunuzu not edin.',
    },
    {
      id: '24-mcp-eps',
      type: 'mcp',
      question: 'ACKLOG şu an saniyede kaç olay işliyor? Kuyrukta bekleyen var mı?',
      want: 'system_status metrikleri: anlık ve ortalama EPS, pipeline kuyruğu ve gecikme durumu, son 24 saatte işlenen olay sayısı; gerekirse system_nodes ile disk kullanımı',
      period: 'now-24h',
      tool: 'system_status',
      query: '',
      resultTitle: 'Şu an saniyede 745 olay · kuyruk boş',
      columns: ['Aşama', 'Olay / saniye'],
      rows: [
        ['Ham log girişi (Rawlog)', '745'],
        ['Ayrıştırma (Parsed)', '735'],
        ['Kural eşleştirme (Matcher)', '572'],
        ['İndeksleme (Indexed)', '563'],
        ['Bekleyen kuyruk (alarm, iletim)', '0'],
      ],
      insight: 'Son 24 saat: 40 kaynaktan 43,3 milyon log, ortalama saniyede 501 olay. Disk %78 dolu.',
      dataNote: 'Negmar · 14 Ara 2026 15:37 · system_status + system_nodes',
      narration:
        'Ölçümün nasıl göründüğüne bakalım. Gerçek bir ACKLOG ortamına MCP ile soruyoruz: şu an saniyede kaç olay işleniyor, kuyrukta bekleyen var mı? Ham log girişi şu an saniyede yedi yüz kırk beş olay ve kuyrukta bekleyen yok. Son yirmi dört saatte kırk kaynaktan kırk üç milyon log gelmiş; bu da ortalama saniyede beş yüz olay demek. Anlık değerle ortalamanın farkına dikkat: Mesai saatinde EPS yükselir, gece düşer. Deneme kurulumunda bu soruyu her gün sorun ve çıkan sayıyı tekliflerdeki EPS ya da günlük hacim limitiyle yan yana koyun.',
    },
    {
      id: '25-acklog',
      type: 'bullets',
      badge: 'ACKLOG',
      headline: 'ACKLOG\'u denerken',
      items: [
        { text: 'Tek ISO kalıbından kurulum', sub: 'Tek sunucu ya da küme; yaklaşık yarım saat' },
        { text: 'Kaynağı ne olursa olsun toplar', sub: 'Windows\'ta ajansız (WMI); syslog, NetFlow, dosya, veritabanı, M365' },
        { text: 'Kodsuz ayrıştırma', sub: 'Grok, regex, JSON, XML, CSV kuralları ham log üzerinde test edilir' },
        { text: 'Kurallar ve eşikleme', sub: 'Gerçek zamanlı ve zamanlanmış kurallar; alarm yağmuruna karşı eşikleme' },
        { text: 'Kaynak susarsa alarm', sub: 'Bir kaynaktan log gelmezse ACKLOG alarm üretir' },
      ],
      narration:
        'Bu listeyi ACKLOG ile denemek isterseniz: ACKLOG tek bir ISO kalıbından, tek sunucuya ya da kümeye yaklaşık yarım saatte kurulur. Windows\'ta ajan gerektirmeden WMI ile; syslog, NetFlow, dosya, veritabanı, M365 ve Google Workspace kaynaklarından log toplar. Ayrıştırma kurallarını kod yazmadan arayüzde kurar, ham log üzerinde test edersiniz. Gerçek zamanlı ve zamanlanmış kurallar eşiklemeyle çalışır; bir kaynaktan log gelmezse alarm üretilir.',
    },
    {
      id: '26-cta',
      type: 'cta',
      headline: 'EPS\'inizi hesaplayın',
      url: 'logsiem.com/araclar/eps-hesaplayici',
      subline: 'Deneme kurulumu için: logsiem.com/demo-talep',
      narration:
        'İlk adım olarak EPS\'inizi hesaplayın; hesaplayıcının bağlantısı açıklamada. Deneme kurulumu isterseniz demo talep formu da orada. Bu yedi sorudan hangisi sizin için en zoruydu, yorumlarda yazın.',
    },
  ],
};
