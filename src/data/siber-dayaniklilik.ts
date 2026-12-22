// Siber Dayanıklılık Yönetmeliği (taslak) sayfasının verisi.
// Madde numaraları Siber Güvenlik Başkanlığının 18 Kasım 2026'da görüşe açtığı taslak PDF'ten okundu.
// Yönetmelik Resmî Gazete'de yayımlanınca: regulationStatus'ü güncelleyin, bütün maddeleri
// nihai metinle karşılaştırın (numaralar ve süreler değişebilir) ve updatedAt ekleyin.

export const REGULATION_PATH = '/regulasyon/siber-dayaniklilik-yonetmeligi';
export const SPEC_FILE = '/dosyalar/siem-log-yonetimi-teknik-sartname-taslagi.docx';

export const regulationPage = {
  publishedAt: '2026-12-22',
  title: 'Siber Dayanıklılık Yönetmeliği: Log ve SIEM Yükümlülükleri',
  description:
    'Siber Dayanıklılık Yönetmeliği taslağı loglar için ne istiyor? 2 yıl saklama, 12 saatte bildirim, merkezi izleme. Madde madde tablo ve kontrol listesi.',
};

export const regulationStatus = {
  label: 'Taslak, yürürlükte değil',
  checkedAt: '22 Aralık 2026',
};

export const SOURCES = {
  draft: 'https://cdn.siberguvenlik.gov.tr/public/news/siber-dayaniklilik-yonetmeligi.pdf',
  announcement: 'https://siberguvenlik.gov.tr/haberler/detay/dayaniklilik-yonetmeligi',
  law: 'https://www.mevzuat.gov.tr/mevzuatmetin/1.5.7545.pdf',
  sectors: 'https://siberguvenlik.gov.tr/haberler/detay/siber_guvenlik_kurulu_toplandi',
  sectorsAnalysis: 'https://mbkaya.com/siber-guvenlik-kurulu-kritik-altyapi-sektorleri/',
};

/** Siber Güvenlik Kurulunun 5 Mayıs 2026'da belirlediği 15 kritik altyapı sektörü. */
export const criticalSectors = [
  'Dijital Altyapılar', 'Dijital Hizmetler', 'Elektronik Haberleşme', 'Enerji', 'Finans',
  'Gıda ve Tarım', 'İmalat Sanayii', 'Kamu Hizmetleri', 'Medya ve Kriz İletişimi', 'Posta ve Kargo',
  'Sağlık', 'Savunma Sanayii', 'Su Yönetimi', 'Ulaştırma', 'Uzay',
];

export const groupRows = [
  {
    group: 'Herkes',
    who: 'Siber uzayda faaliyet gösteren bütün kurumlar, şirketler ve kişiler (md. 2)',
    logs: 'Log saklama maddesi (md. 42) bu gruba yazılmamış. Olayı gecikmeden bildirmek (md. 27) ve Başkanlık isterse log vermek (md. 19) zorunlu.',
    when: 'Yayımlandığı gün',
  },
  {
    group: 'Kurumsal SOME yükümlüleri',
    who: 'Başkanlığın siber olay müdahale ekibi (SOME) kurmasını istediği kuruluşlar. Kritik sektörde olmayanlar da seçilebilir (md. 28).',
    logs: 'Logları en az 2 yıl, değişikliğe karşı korunmuş ve yedekli saklamak (md. 42). Olayı 12 saat içinde bildirmek (md. 33).',
    when: 'Yayımdan 6 ay sonra',
  },
  {
    group: 'Kamu kurumları',
    who: 'Bütün kamu kurum ve kuruluşları (md. 71)',
    logs: 'SOME yükümlüleriyle aynı. Ayrıca bilgi güvenliği yönetim sistemi (BGYS) belgesi.',
    when: 'Yayımdan 6 ay sonra, belge için 1 yıl',
  },
  {
    group: 'Kritik altyapıya sahip kuruluşlar',
    who: 'Kritik sektörlerde Başkanlığın md. 6 ölçütleriyle belirlediği kuruluşlar',
    logs: 'Yukarıdakilerin hepsi. Ek olarak merkezi log toplama, olay ilişkilendirme, alarm ve otomatik müdahale (md. 62); logların Türkiye’de tutulması (md. 58).',
    when: 'Ek yükümlülükler yayımdan 1 yıl sonra',
  },
];

export const logRequirements = [
  {
    topic: 'Hangi işlemler?',
    article: 'md. 42/2',
    rule: 'Başarılı ve başarısız bütün erişim denemeleri, yetki kullanımı, ayar ve sistem durumu değişiklikleri, hatalar.',
    practice: 'Yalnız firewall logu yetmez. Domain controller, sunucu, veritabanı, uygulama ve ağ cihazı loglarını da toplayın.',
  },
  {
    topic: 'Hangi ayrıntı?',
    article: 'md. 42/2',
    rule: 'İşlemi kimin, hangi sistemde, ne zaman, hangi yöntemle yaptığı geriye dönük görülebilmeli.',
    practice: 'Ortak “admin” hesabı bu soruya yanıt vermez. Kişiye özel hesap kullanın (md. 37).',
  },
  {
    topic: 'Ne kadar süre?',
    article: 'md. 42/3',
    rule: 'En az 2 yıl, güvenli ortamda ve yedekli.',
    practice: 'Diski 2 yıla göre hesaplayın. Eski loglar arşive gidebilir ama istendiğinde geri açılabilmeli.',
  },
  {
    topic: 'Nasıl korunacak?',
    article: 'md. 42/3',
    rule: 'Değiştirme, silme ve yetkisiz erişime karşı kriptografik yöntem veya zaman damgası.',
    practice: 'İmza ve hash değişikliği ortaya çıkarır, silmeyi engellemez. Ayrı bir arşiv ve dar yetki de gerekir.',
  },
  {
    topic: 'Yönetici hesapları',
    article: 'md. 42/3',
    rule: 'Yönetici hesaplarının ve log sisteminin kendi logları ek önlemle korunacak.',
    practice: 'Sistem yöneticisi, kendi işlemlerinin logunu silememeli.',
  },
  {
    topic: 'Saat',
    article: 'md. 44',
    rule: 'Bütün sistemler aynı güvenilir zaman kaynağını kullanacak, sapma olursa tespit edilip bildirilecek.',
    practice: 'NTP kaynağını tekleştirin. Saati kayan cihazın logu olay sırasını bozar.',
  },
  {
    topic: 'Sistem odası girişleri',
    article: 'md. 46/2',
    rule: 'Kartlı geçiş logları da md. 42 koşullarıyla saklanacak. Kamera görüntüsü için süre en az 1 yıl.',
    practice: 'Geçiş kontrol sistemini de log kaynağı olarak ekleyin.',
  },
];

export const compare5651 = [
  { topic: 'Kimi bağlar?', old: 'Başkalarına internet kullandıran yerler (toplu kullanım sağlayıcı)', next: 'Kurumsal SOME yükümlüleri, kamu, kritik altyapı' },
  { topic: 'Hangi kayıt?', old: 'İnternet erişimi: iç IP, zaman, MAC adresi, hedef IP, NAT’ta gerçek IP ve port', next: 'Sunucu, veritabanı, uygulama ve ağ üzerindeki kullanıcı ve sistem işlemleri' },
  { topic: 'Süre', old: '2 yıl', next: 'En az 2 yıl' },
  { topic: 'Koruma', old: 'Ticari sağlayıcılar için günlük bütünlük değeri', next: 'Kriptografik yöntem veya zaman damgası, ayrıca yedek' },
  { topic: 'Durum', old: 'Yürürlükte', next: 'Taslak' },
];

export const monitoringMap = [
  { rule: 'Merkezi log kaydı toplama', product: 'Log yönetimi', article: 'md. 62/1' },
  { rule: 'Olay sınıflandırma ve ilişkilendirme, alarm', product: 'SIEM', article: 'md. 62/1' },
  { rule: 'Gelişmiş ağ ve uç nokta tehdit tespiti', product: 'NDR ve EDR', article: 'md. 62/1' },
  { rule: 'Otomatik müdahale, izolasyon ve orkestrasyon', product: 'SOAR', article: 'md. 62/2 ve 62/3' },
  { rule: 'Tehdit istihbaratının bu sistemlere bağlanması', product: 'Tehdit istihbaratı akışı', article: 'md. 62/5' },
];

export const reportingSteps = [
  {
    time: '12 saat',
    article: 'md. 33/1',
    what: 'İlk bildirim: eldeki bilgi ve teknik veriler',
    logs: 'Olayı ilk gösteren alarm, etkilenen sistem ve hesaplar',
  },
  {
    time: '72 saat',
    article: 'md. 33/2',
    what: 'Güncel durum: ilk değerlendirme, tehdit göstergeleri, alınan önlemler',
    logs: 'Şüpheli IP, alan adı ve hash listesi; aynı izlerin başka sistemlerde aranması',
  },
  {
    time: '1 ay',
    article: 'md. 33/5',
    what: 'Ayrıntılı rapor: etki, kök neden, önlemler, saldırganın zaman çizelgesi',
    logs: 'İlk girişten tespite kadar olayların sırası. Bu ancak loglar geriye dönük duruyorsa çıkar.',
  },
];

export const penalties = [
  { act: 'Yetkililerin istediği bilgi, belge veya veriyi vermemek (kamu kurumları hariç)', law: '7545 md. 16/1', result: '1 yıldan 3 yıla kadar hapis ve 500 günden 1.500 güne kadar adli para cezası' },
  { act: 'Mevzuattaki tedbirleri almamak, olayı ya da zafiyeti gecikmeden bildirmemek', law: '7545 md. 16/10', result: '1 milyon TL’den 10 milyon TL’ye kadar idari para cezası' },
  { act: 'Sistemleri denetime açık tutmamak', law: '7545 md. 16/11', result: '100 bin TL’den 1 milyon TL’ye kadar; ticari şirketlerde yıllık brüt satışın %5’ine kadar' },
];

export const steps = [
  { title: 'Grubunuzu tahmin edin', text: 'Kamu kurumuysanız cevap belli. 15 kritik sektörden birindeyseniz kritik altyapı ya da SOME yükümlüsü sayılabileceğinizi varsayın.' },
  { title: 'Log kaynaklarını listeleyin', text: 'Domain controller, firewall, VPN, sunucu, veritabanı, iş uygulaması, bulut hizmeti, kartlı geçiş. Yanına “log geliyor mu?” sütunu açın.' },
  { title: '2 yıllık diski hesaplayın', text: 'Günlük log miktarını ölçün, 730 günle çarpın, sıkıştırmayı ve yedeği ekleyin.' },
  { title: 'Bütünlüğü kanıtlayın', text: 'Log dosyalarını imzalayın, kopyasını ayrı bir sunucuda tutun ve bir dosyayla doğrulama denemesi yapın.' },
  { title: 'Yönetici hesaplarını izleyin', text: 'Yönetici girişleri, yetki değişiklikleri ve log silme için alarm kurun.' },
  { title: '12 saatlik bildirimi prova edin', text: 'Bir senaryo seçin. İlk bildirimi kimin yazacağını, kime göndereceğini ve logları kimin çıkaracağını bir kez deneyin.' },
];

export type ReadinessGroup = 'diger' | 'some' | 'kamu' | 'kritik';

export const readinessGroups: { id: ReadinessGroup; label: string }[] = [
  { id: 'kritik', label: 'Kritik altyapı' },
  { id: 'kamu', label: 'Kamu kurumu' },
  { id: 'some', label: 'Kurumsal SOME yükümlüsü' },
  { id: 'diger', label: 'Bilmiyorum / diğer' },
];

/** min: maddenin geçerli olduğu en düşük kademe. 0 herkes, 1 SOME ve kamu, 2 kritik altyapı. */
export const readinessItems: { id: string; min: 0 | 1 | 2; article: string; text: string }[] = [
  { id: 'bildirim', min: 0, article: 'md. 27', text: 'Bir siber olayı Başkanlığa kimin bildireceği belli.' },
  { id: 'talep', min: 0, article: 'md. 19', text: 'Başkanlık log isterse istenen dönemi çıkarıp verebiliyoruz.' },
  { id: 'yedek', min: 0, article: 'md. 26', text: 'Önemli verilerin düzenli yedeği alınıyor.' },
  { id: 'kaynak', min: 1, article: 'md. 42/2', text: 'Sunucu, veritabanı, uygulama ve ağ cihazlarının logları toplanıyor.' },
  { id: 'olay', min: 1, article: 'md. 42/2', text: 'Başarısız girişler, yetki kullanımı ve ayar değişiklikleri de loglanıyor.' },
  { id: 'sure', min: 1, article: 'md. 42/3', text: 'Loglar en az 2 yıl saklanıyor ve yedekleniyor.' },
  { id: 'imza', min: 1, article: 'md. 42/3', text: 'Loglar imza, hash veya zaman damgasıyla korunuyor.' },
  { id: 'yonetici', min: 1, article: 'md. 42/3', text: 'Yönetici hesaplarının logları ek önlemle korunuyor.' },
  { id: 'saat', min: 1, article: 'md. 44', text: 'Bütün sistemler aynı zaman kaynağını kullanıyor.' },
  { id: 'oda', min: 1, article: 'md. 46', text: 'Sistem odası giriş çıkış logları da 2 yıl saklanıyor.' },
  { id: 'on-iki', min: 1, article: 'md. 33/1', text: 'İlk olay bildirimini 12 saat içinde çıkarabiliriz.' },
  { id: 'cizelge', min: 1, article: 'md. 33/5', text: 'Saldırının başlangıcından tespitine kadar zaman çizelgesi çıkarabiliriz.' },
  { id: 'merkezi', min: 2, article: 'md. 62/1', text: 'Loglar tek merkezde toplanıyor, ilişkilendiriliyor ve alarm üretiyor.' },
  { id: 'otomatik', min: 2, article: 'md. 62/2', text: 'Otomatik müdahale adımlarımız var ve yılda en az bir kez deneniyor.' },
  { id: 'istihbarat', min: 2, article: 'md. 62/5', text: 'Tehdit istihbaratı log sistemimize bağlı.' },
  { id: 'yurtici', min: 2, article: 'md. 58', text: 'Loglar ve yedekleri Türkiye’de duruyor.' },
  { id: 'yapay-zeka', min: 2, article: 'md. 61', text: 'Loglar kamuya açık yapay zekâ modellerine gönderilmiyor, kendi modelimize de maskelenerek veriliyor.' },
];

export const groupTier: Record<ReadinessGroup, 0 | 1 | 2> = { diger: 1, some: 1, kamu: 1, kritik: 2 };

/** Sayfada görünen şartname maddeleri. Tamamı public'teki Word dosyasında; madde değişirse o dosyayı da güncelleyin. */
export const specClauses: { text: string; basis: string }[] = [
  { text: 'Sistem; sunucu, veritabanı, uygulama, ağ ve güvenlik cihazlarından log toplayacaktır.', basis: 'md. 42/2' },
  { text: 'Başarılı ve başarısız erişimler, yetki kullanımı, ayar değişiklikleri ve hatalar aranabilir alanlar hâlinde tutulacaktır.', basis: 'md. 42/2' },
  { text: 'Loglar en az 2 (iki) yıl saklanacak, arşivlenen loglar geri yüklenip yeniden aranabilecektir.', basis: 'md. 42/3' },
  { text: 'Log dosyaları hash ve elektronik imza veya zaman damgasıyla korunacak, bütünlük doğrulaması arayüzden yapılabilecektir.', basis: 'md. 42/3' },
  { text: 'Yönetici hesaplarının ve sistemin kendi işlem logları ayrı yetkiyle korunacaktır.', basis: 'md. 42/3' },
  { text: 'Kullanıcılar yalnız yetkili oldukları kaynakların loglarını görebilecektir.', basis: 'md. 37 ve 42/3' },
  { text: 'Sistem farklı kaynaklardan gelen olayları gerçek zamanlı ilişkilendirip alarm üretecektir.', basis: 'md. 62/1' },
  { text: 'Alarmlar için onay adımı içeren otomatik müdahale akışları tanımlanabilecektir.', basis: 'md. 62/2-4' },
  { text: 'Loglar, yedekler ve yönetim bileşenleri Türkiye’de, idarenin belirlediği ortamda çalışacaktır.', basis: 'md. 58' },
  { text: 'Yapay zekâ özellikleri kapatılabilecek, log içeriği idarenin onayı olmadan dış servise gönderilmeyecek, modele verilecek loglar maskelenebilecektir.', basis: 'md. 61/2 ve 61/5' },
];

export const productMap: { need: string; article: string; answer: string; status: 'var' | 'yok' }[] = [
  { need: 'Sunucu, veritabanı, uygulama ve ağ logunu toplama', article: 'md. 42/1-2', status: 'var', answer: 'Syslog, WMI, dosya, veritabanı ve API ile toplar. Windows’a ajan kurulmaz.' },
  { need: 'Değişikliğe karşı koruma', article: 'md. 42/3', status: 'var', answer: 'Log dosyasını SHA-256 hash ve zaman bilgisiyle imzalar. İstenirse TÜBİTAK Kamu SM zaman damgası eklenir.' },
  { need: '2 yıl saklama ve yedek', article: 'md. 42/3', status: 'var', answer: 'Süreyi siz belirlersiniz. Eski loglar ayrı bir arşiv sunucusuna aktarılır, gerekince geri yüklenip aranır.' },
  { need: 'Kim hangi logu görür?', article: 'md. 42/3', status: 'var', answer: 'Her log kaynağına rol atanır; kullanıcı yalnız izinli olduğu kaynakları görür.' },
  { need: 'İlişkilendirme ve alarm', article: 'md. 62/1', status: 'var', answer: 'Gerçek zamanlı ve zamanlanmış korelasyon kuralları çalıştırır.' },
  { need: 'Otomatik müdahale', article: 'md. 62/2-3', status: 'var', answer: 'Dahili SOAR alarmı vaka kaydına çevirir ve müdahale akışını çalıştırır. Kritik adım analistin onayını bekler.' },
  { need: 'Verinin Türkiye’de kalması', article: 'md. 58', status: 'var', answer: 'Kendi sunucunuza kurulur.' },
  { need: 'Uç nokta ve ağ tehdit tespiti (EDR, NDR)', article: 'md. 62/1', status: 'yok', answer: 'Ayrı ürün gerekir. ACKLOG bu ürünlerin loglarını toplar.' },
  { need: 'Yönetici oturumlarının ekran kaydı', article: 'md. 55/4', status: 'yok', answer: 'Ayrıcalıklı hesap yönetimi (PAM) ürünü gerekir.' },
  { need: 'Sızma testi, BGYS, çok faktörlü doğrulama', article: 'md. 29, 34', status: 'yok', answer: 'Log yönetimi bunların yerini tutmaz.' },
];

export const regulationFaqs = [
  {
    question: 'Siber Dayanıklılık Yönetmeliği yürürlüğe girdi mi?',
    answer:
      'Hayır. Siber Güvenlik Başkanlığı taslağı 18 Kasım 2026’da görüşe açtı, görüş süresi 3 Aralık 2026’da bitti. 22 Aralık 2026 itibarıyla Resmî Gazete’de yayımlanmadı. Nihai metinde maddeler ve süreler değişebilir. Dayanağı olan 7545 sayılı Siber Güvenlik Kanunu ise Mart 2025’ten beri yürürlükte.',
  },
  {
    question: 'Taslağa göre SIEM zorunlu mu?',
    answer:
      'Taslakta SIEM kelimesi geçmez. Ancak md. 62, kritik altyapıya sahip kuruluşlardan merkezi log toplama, olay ilişkilendirme ve alarm mekanizması kurmasını ister; bu işleri yapan ürün SIEM’dir. Diğer SOME yükümlüleri için böyle bir madde yoktur, ama logları 2 yıl korumaları ve olayı 12 saatte bildirmeleri gerekir.',
  },
  {
    question: 'Loglar kaç yıl saklanacak?',
    answer:
      'Taslağın 42. maddesine göre en az 2 yıl. Loglar bu sürede kriptografik yöntem veya zaman damgasıyla korunacak ve yedeklenecek. Bir soruşturma ya da inceleme sürüyorsa kritik altyapı kuruluşları ilgili kayıtları süre dolsa bile silemeyecek (md. 64).',
  },
  {
    question: '5651 için log tutuyoruz, bu yeterli mi?',
    answer:
      'Hayır. 5651 kaydı kimin hangi IP ile internete çıktığını gösterir. Taslağın 42. maddesi sunucu, veritabanı, uygulama ve ağ cihazlarındaki işlemlerin de loglanmasını ister. 5651 için kurduğunuz imzalama ve 2 yıllık saklama düzeni iyi bir başlangıçtır.',
  },
  {
    question: 'Zaman damgası zorunlu mu?',
    answer:
      'Tek seçenek değil. Taslak “kriptografik yöntemler veya zaman damgası” der. Hash ve elektronik imza kriptografik yöntemdir. Zaman damgası, kaydın o tarihte var olduğunu bağımsız bir tarafla kanıtlar.',
  },
  {
    question: 'Şirketimiz küçük, bizi de kapsıyor mu?',
    answer:
      'Temel siber hijyen ve olay bildirimi herkesi kapsar. 2 yıllık log saklama ise SOME yükümlüleri, kamu ve kritik altyapı içindir. Başkanlık, kritik sektörde olmayan bir kuruluşa da SOME kurma yükümlülüğü getirebilir (md. 28); büyüklük tek başına güvence değildir.',
  },
  {
    question: 'Logları yurt dışındaki bir bulutta tutabilir miyiz?',
    answer:
      'Kritik altyapı kapsamındaysanız hayır. Taslağın 58. maddesi log kayıtlarının ve yedeklerinin Türkiye’de tutulmasını ister, sınır ötesi bulutta barındırmayı yasaklar. Kapsam dışındaki kuruluşlarda da loglardaki kişisel veri için KVKK’nın yurt dışına aktarım kuralları geçerlidir.',
  },
  {
    question: 'Logları yapay zekâya inceletebilir miyiz?',
    answer:
      'Kritik altyapıya sahip kuruluşlar kamuya açık yapay zekâ modellerine veri aktaramaz (md. 61/5). Kendi modellerinde de kritik veriyi ve log kayıtlarını ancak maskeleme veya anonimleştirmeden sonra kullanabilirler (md. 61/2). Diğer kuruluşlar için taslakta böyle bir yasak yok; KVKK yine geçerlidir.',
  },
];
