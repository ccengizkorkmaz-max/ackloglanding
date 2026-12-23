export const regulationArticles = {
  "5651-sayili-kanun-log-tutma-suresi": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-22",
    title: "5651 Log Tutma ve Saklama Süresi: 2 Yıl Kuralı (2026)",
    description: "5651'e göre loglar ne kadar saklanır? Toplu kullanım sağlayıcılar için 2 yıl; erişim kaydının tanımı, gereken kayıt kaynakları, yaptırımlar ve 2026 değişikliği.",
    content: `
<h2>5651 Sayılı Kanuna Göre Loglar Ne Kadar Saklanır?</h2>
<p>Kısa cevap: <strong>iki yıl</strong>. İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik, toplu kullanım sağlayıcılardan erişim kayıtlarını elektronik ortamda, kendi sistemlerinde iki yıl saklamasını ister (md. 4). Ücret karşılığı hizmet veren internet salonu gibi ticari amaçlı toplu kullanım sağlayıcılar için aynı süre 5. maddede tekrarlanır. Kanun ayrıca yer sağlayıcılar için 1 ile 2 yıl, erişim sağlayıcılar için 6 ay ile 2 yıl arasında saklama öngörür; kesin süreyi ilgili yönetmelik belirler.</p>
<p>31 Temmuz 2026'da yürürlüğe giren 7590 sayılı Kanunla 5651'deki görevler Siber Güvenlik Başkanlığına geçti; yeni düzenleme çıkana kadar mevcut yönetmelikler uygulanıyor.</p>

<p>İki yıl kuralı genişleyebilir: <a href="/regulasyon/siber-dayaniklilik-yonetmeligi" class="text-blue-400 hover:underline font-bold">Siber Dayanıklılık Yönetmeliği taslağı</a>, kamu kurumlarının, SOME yükümlülerinin ve kritik altyapıların sunucu, veritabanı ve uygulama loglarını da en az iki yıl saklamasını öngörüyor. Taslak Aralık 2026 itibarıyla yürürlükte değil.</p>
<table><thead><tr><th>Kim?</th><th>Ne saklar?</th><th>Süre</th></tr></thead><tbody><tr><td>İnternet toplu kullanım sağlayıcı (çalışanına, misafirine veya müşterisine internet veren şirket, otel, hastane, okul, kafe)</td><td>Erişim kayıtları</td><td>2 yıl</td></tr><tr><td>Ticari amaçla toplu kullanım sağlayıcı (internet salonu ve benzeri)</td><td>Erişim kayıtları ile bu kayıtların doğruluğunu, bütünlüğünü ve gizliliğini teyit eden günlük değer</td><td>2 yıl</td></tr><tr><td>Erişim sağlayıcı ve yer sağlayıcı</td><td>Trafik bilgisi</td><td>Kanunda 6 ay–2 yıl ve 1–2 yıl aralığı; kesin süre yönetmelikte</td></tr></tbody></table>
<h2>"Erişim Kaydı" Tam Olarak Nedir?</h2>
<p>Yönetmelik (md. 3) erişim kaydını dört parçalı bir bilgi olarak tanımlar. Her parçanın ağda geldiği yer farklıdır:</p>
<table><thead><tr><th>Yönetmelikteki bilgi</th><th>Nereden gelir?</th></tr></thead><tbody><tr><td>İç ağda dağıtılan IP adresi, kullanıma başlama ve bitiş zamanı</td><td>DHCP sunucusu kayıtları</td></tr><tr><td>O IP adresini kullanan cihazın MAC adresi</td><td>DHCP sunucusu kayıtları</td></tr><tr><td>Hedef IP adresi</td><td>Firewall trafik kayıtları (izin verilen trafik dahil)</td></tr><tr><td>Port paylaştırma (NAT/PAT) ile kullanıcıya tahsis edilen gerçek IP ve port</td><td>Firewall NAT kayıtları (ör. FortiGate'te transip ve transport alanları)</td></tr></tbody></table>
<p>Bu parçalar birleştiğinde denetimde ya da soruşturmada sorulan asıl soru cevaplanabilir: "Şu gerçek IP adresi ve port, şu tarih ve saatte hangi cihazdaydı?" Parçalardan biri eksikse zincir kopar. Kamuya açık alanlarda internet veren toplu kullanım sağlayıcılar ayrıca kullanıcıyı SMS ve benzeri yöntemlerle tanımlayan bir sistem kurmakla yükümlüdür (md. 4/1-c); otel ve kafe Wi-Fi'lerindeki hotspot giriş kayıtları bu yüzden önemlidir.</p>
<h2>Hangi Cihazdan Hangi Kayıt Alınmalı?</h2>
<table><thead><tr><th>Kaynak</th><th>Dikkat edilecek nokta</th></tr></thead><tbody><tr><td>DHCP sunucusu</td><td>Windows DHCP sunucusunun denetim logları haftanın her günü için ayrı dosyaya yazılır ve bir hafta sonra üzerine yazılır. İki yıl saklamak için kayıtların merkeze aktarılması gerekir.</td></tr><tr><td>Firewall trafik logu</td><td>Yalnızca engellenen trafiği değil, izin verilen trafiği de içermelidir. Birçok cihazda bu ayar kural bazındadır.</td></tr><tr><td>Firewall NAT bilgisi</td><td>Tek bir dış IP adresini paylaşan ağlarda port bilgisi olmadan kişi tespit edilemez.</td></tr><tr><td>Hotspot ve kimlik doğrulama</td><td>Misafir ağlarında kullanıcının kim olduğunu gösteren tek kayıttır.</td></tr><tr><td>NTP (saat eşitleme)</td><td>Cihazların saatleri farklıysa DHCP ve firewall kayıtları birbirine bağlanamaz.</td></tr></tbody></table>
<h2>İki Yıl Nasıl Hesaplanır?</h2>
<p>Süre her kaydın oluştuğu andan başlar. Pratikte bu, sistemin her an en az son iki yılın kayıtlarını eksiksiz barındırması demektir. Disk dolunca en eski kaydı silen döngüsel yapılar bu yüzden risklidir; depolama, günlük log hacminin en az 730 katını karşılayacak şekilde planlanmalıdır. Kendi hacminizi <a href="/araclar/log-retention-hesaplayici">Log Saklama Süresi ve Disk Hesaplayıcı</a> ile hesaplayabilirsiniz.</p>
<p>Süresi dolan kayıtları sonsuza kadar tutmak da doğru değildir. Erişim kayıtları IP, MAC ve kimlik bilgisi içerdiği için kişisel veridir; KVKK, kişisel verilerin ilgili mevzuatta öngörülen veya işlendikleri amaç için gerekli süre kadar saklanmasını ister (md. 4). Saklama ve imha politikanızda bu kayıtların iki yıl dolduğunda silineceği ya da anonim hale getirileceği yazılı olmalıdır. Ayrıntılar için <a href="/regulasyon/kvkk-teknik-tedbirler-siem">KVKK teknik tedbirleri</a> sayfasına bakabilirsiniz.</p>
<h2>Denetimde Sınıfta Bırakan 3 Hata</h2>
<ul><li><strong>Süreyi Yanlış Hesaplamak:</strong> İki yıl saklanması gereken kayıtların daha erken silinmesi; örneğin disk dolunca en eski kaydı silen bir sistem kuralı sessizce çiğner.</li><li><strong>Bütünlüğü Kanıtlayamamak:</strong> Kayıtların sonradan değiştirilmediğini gösterecek günlük bir bütünlük değerinin (hash) üretilmemesi. Bu değer ticari amaçlı toplu kullanım sağlayıcılar için yönetmelikte yazılı bir şarttır; zaman damgası ise herkes için yazılı bir zorunluluk değil, güçlü bir kanıt yöntemidir.</li><li><strong>Eksik Veri Kaynağı:</strong> Sadece firewall'da engellenen trafiği tutup DHCP (IP dağıtım), izin verilen trafik ve NAT port kayıtlarını unutmak; cihaz saatlerini NTP ile eşitlememek.</li></ul>
<h2>Uymamanın Yaptırımı Nedir?</h2>
<p>Kanunun 7. maddesi, yükümlülüklerini ihlal eden <strong>ticari amaçla</strong> toplu kullanım sağlayıcılara ihlalin ağırlığına göre uyarma, idari para cezası veya üç güne kadar ticari faaliyeti durdurma yaptırımı öngörür; kararı mahalli mülki amir verir. Kanun metnindeki tutar 1.000–15.000 TL aralığıdır; idari para cezaları Kabahatler Kanunu gereği her yıl yeniden değerleme oranında güncellenir. Yönetmelik ilk ihlalde yazılı uyarı, ihlalin devamında üç güne kadar kapatma, tekrarında idari para cezası sırasını izler.</p>
<p>Kanundaki idari yaptırım hükmü ticari amaçla faaliyet gösterenlere yöneliktir. Ticari amaç taşımayan kurumlar için en somut risk, bir adli soruşturmada istenen kaydı sunamamaktır: kayıt yoksa kurum, kendi ağından yapılan bir işlemin hangi cihazdan yapıldığını gösteremez.</p>
<h2>Denetim Öncesi Checklist ve Detaylı Rehber</h2>
<p>Loglarınızın 5651'e uygun olup olmadığını kontrol etmek için <a href="/araclar/5651-checklist">5651 Uyumluluk Kontrol Listesi</a> aracımızı ücretsiz kullanabilir, kurum türüne göre kurulum adımları için <a href="/wiki/5651-log-yonetimi-rehberi">5651 Log Yönetimi ve Kurulum Rehberi</a>'ne göz atabilirsiniz.</p>
<p><strong>ACKLOG SIEM</strong>, bu süreci tamamen otomatiğe bağlar. Verilerinizi %80 sıkıştırarak <strong>5651 sayılı kanun log tutma süresi</strong> boyunca en ekonomik şekilde saklamanızı sağlar.</p>
<h2>Sıkça Sorulan Sorular</h2>
<p><strong>Soru:</strong> 5651 logları kaç yıl saklanır?<br/><strong>Cevap:</strong> İnternet toplu kullanım sağlayıcıları erişim kayıtlarını iki yıl saklamakla yükümlüdür. Süre, İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik'in 4. ve 5. maddelerinde yazılıdır.</p>
<p><strong>Soru:</strong> Şirketler 5651 kapsamında mı?<br/><strong>Cevap:</strong> Yönetmelik toplu kullanım sağlayıcıyı kişilere belli bir yerde ve belli bir süre internet kullanım olanağı sağlayan gerçek ve tüzel kişiler olarak tanımlar. Bu nedenle çalışanlarına veya misafirlerine internet sağlayan şirketler, oteller, hastaneler ve okullar genellikle kapsamda değerlendirilir.</p>
<p><strong>Soru:</strong> 5651 için sadece firewall logu yeterli mi?<br/><strong>Cevap:</strong> Hayır. Erişim kaydı; iç IP adresi, kullanım başlangıç ve bitiş zamanı, MAC adresi, hedef IP adresi ve NAT kullanılıyorsa kullanıcıya tahsis edilen gerçek IP ve port bilgisini kapsar. IP–MAC eşleşmesi için DHCP kayıtları, port bilgisi için NAT kayıtları da gerekir.</p>
<p><strong>Soru:</strong> 5651 için zaman damgası zorunlu mu?<br/><strong>Cevap:</strong> Yönetmelik, ticari amaçla toplu kullanım sağlayıcılardan kayıtların doğruluğunu, bütünlüğünü ve gizliliğini teyit eden bir değerin günlük olarak kaydedilmesini ister. Zaman damgası bu kanıtı güçlendiren yaygın bir yöntemdir, ancak toplu kullanım sağlayıcılar için yazılı bir zorunluluk değildir; Usul ve Esaslar Yönetmeliği zaman damgasını yer sağlayıcılar ve vekil sunucu hizmeti veren erişim sağlayıcılar için yazar.</p>
    `
  },
  "kvkk-log-yonetimi-zorunluluklari": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "KVKK Log Yönetimi Zorunlulukları: 72 Saat Kuralına Hazır Mısınız?",
    description: "Veri sızıntısını 72 saatte bildirmek zorundasınız. KVKK log yönetimi zorunlulukları ve teknik tedbirler rehberimizle otoritenizi koruyun.",
    content: `
      <h2><a href="/wiki/kvkk-siem-log-yonetimi-rehberi" class="text-blue-400 hover:underline font-bold">KVKK</a> Log Yönetimi Zorunlulukları ve Otorite Mesajı</h2>
      <p>
        Kişisel verilerin korunması sadece bir hukuk meselesi değil, aynı zamanda bir log yönetimi disiplinidir. <strong>KVKK log yönetimi zorunlulukları</strong>, bir veri sızıntısı anında "Ben gerekli tüm tedbirleri aldım" diyebilmeniz için yegane kanıtınızdır.
      </p>

      <h3>72 Saat Kuralı ve SIEM'in Önemi</h3>
      <p>
        KVKK Kurulu, bir veri ihlali tespit edildiğinde bunun <strong>72 saat içinde</strong> bildirilmesini şart koşar. Eğer loglarınız analiz edilmiyorsa, bir sızıntı olduğunu haftalar sonra fark edebilirsiniz. Bu da doğrudan "ihmali kusur" sayılır.
      </p>

      <ul class="list-disc pl-6 space-y-2 mb-6 text-muted-foreground">
        <li>Admin hesaplarının her hareketi izleniyor mu?</li>
        <li>Hassas verilere (TC No, İletişim vb.) kimlerin eriştiği raporlanabiliyor mu?</li>
        <li>Loglar değiştirilmeye karşı hashlenmiş mi?</li>
      </ul>

      <p>
        <strong>Kritik Öneri:</strong> KVKK uyumu için <strong>"ACKLOG KVKK Raporlama Modülü"</strong> ile tek tıklamayla kurulun istediği formatta döküman oluşturabilirsiniz.
      </p>

      <p>
        Unutmayın, <strong>KVKK log yönetimi zorunlulukları</strong> yerine getirilmediğinde karşılaşılan milyonluk cezalar, bir SIEM yatırımından çok daha maliyetlidir.
      </p>
    `
  },
  "kvkk-veri-guvenligi-rehberi-loglama": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "KVKK Veri Güvenliği Rehberi: Teknik Tedbirler İçin SIEM Şart mı?",
    description: "KVKK veri güvenliği rehberi loglama maddelerini teknik analistle birlikte inceledik. Kurulun 'iz kayıtları' maddesindeki gizli detaylar.",
    content: `
      <h2>Teknik Analiz: <a href="/wiki/kvkk-siem-log-yonetimi-rehberi" class="text-blue-400 hover:underline font-bold">KVKK</a> Veri Güvenliği Rehberi Loglama Maddeleri</h2>
      <p>
        Kurulun yayınladığı <strong>KVKK veri güvenliği rehberi loglama</strong> başlığında "İz kayıtlarının kullanıcı müdahalesi olmaksızın tutulması" ifadesi geçer. Bu, manuel log yönetiminin (excel, txt vb.) geçersiz olduğu anlamına gelir.
      </p>

      <h3>Rehberdeki 'Must-Have' Loglar</h3>
      <ol class="list-decimal pl-6 space-y-2 mb-6">
        <li>Geçersiz oturum açma denemeleri (Brute Force tespiti için).</li>
        <li>Kullanıcı yetki değişiklikleri (Privileged Access Management).</li>
        <li>Veritabanı üzerinde çalışan "Delete" ve "Update" sorguları.</li>
      </ol>

      <p><strong>Önemli Kullanım Tavsiyesi:</strong> Sitenizdeki login paneline gelen istekleri izlemek için <strong>ACKLOG Web Access Parser</strong> özelliğini kullanarak rehberdeki "Uygulama Güvenliği" maddesini de karşılayabilirsiniz.</p>

      <p>
        <strong>ACKLOG</strong>, rehberde belirtilen tüm teknik tedbirleri (şifreleme, erişim loglama, anomali tespiti) tek bir platformda toplar. <strong>KVKK veri güvenliği rehberi loglama</strong> standartlarına en hızlı uyum sağlayan yerli çözümdür.
      </p>
    `
  },
  "5651-log-imzalama-programi": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "5651 Log İmzalama Programı Seçerken Yapılan 5 Kritik Hata",
    description: "Ücretsiz 5651 log imzalama programları neden tehlikeli olabilir? Yasal geçerliliğinizi riske atan teknik yanlışlar ve doğru çözümler.",
    content: `
      <h2><a href="/wiki/5651-log-yonetimi-rehberi" class="text-blue-400 hover:underline font-bold">5651</a> Log İmzalama Programı: Profesyonel mi, Geçici mi?</h2>
      <p>
        Piyasada dolaşan birçok "ücretsiz" <strong>5651 log imzalama programı</strong>, güncel işletim sistemleriyle uyumsuz çalışabilir veya zaman damgası kredisini haber vermeden bitirebilir. Bu, siber bir olay anında elinizde imzalanmamış, yani "geçersiz" loglarla kalmanıza neden olur.
      </p>

      <h3>Yöneticilerin En Sık Yaptığı 5 Hata</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6">
        <li>Zaman damgası IP'sinin beyaz listeye (whitelist) eklenmemesi sonucu imzalamanın yapılamaması.</li>
        <li>İmzalama loglarının ayrı bir yerde yedeklenmemesi.</li>
        <li>Zaman senkronizasyonunun (NTP) bozuk olması.</li>
        <li>Sadece dosya ismine bakıp içeriğin doğrulanmaması.</li>
        <li>TÜBİTAK sertifikasının güncelliğinin takip edilmemesi.</li>
      </ul>

      <p><strong>Ücretsiz Araç Önerisi:</strong> Mevcut loglarınızın imzalı olup olmadığını kontrol etmek için <strong>"ACKLOG Signature Checker"</strong> aracımızı indirebilirsiniz.</p>

      <p>
        <strong>ACKLOG</strong>, harici bir <strong>5651 log imzalama programı</strong> ihtiyacını ortadan kaldırır. Tüm süreci çekirdek seviyesinde (kernel level) izler ve saniyelik imzalarla yasal güvencenizi garantiler.
      </p>
    `
  },
  "epdk-siber-guvenlik-yonetmeligi-loglama": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "EPDK Siber Güvenlik Yönetmeliği: Kritik Altyapılar İçin Loglama Standartları",
    description: "Enerji sektörü denetimlerine hazır mısınız? EPDK siber güvenlik yönetmeliği loglama gereksinimleri ve SCADA sistemleri izleme stratejileri.",
    content: `
      <h2>Enerji Sektörü Otoritesi: EPDK Siber Güvenlik Yönetmeliği Loglama</h2>
      <p>
        Enerji tesisleri, siber savaşın en ön cephesidir. <strong>EPDK siber güvenlik yönetmeliği loglama</strong> kriterleri, sadece BT değil, OT (Operasyonel Teknoloji) sistemlerinin de izlenmesini zorunlu kılar. Bu noktada "görmediğiniz şeyi koruyamazsınız" ilkesi geçerlidir.
      </p>

      <h3>Neden Kritik?</h3>
      <p>
        Bir elektrik santralindeki PLC cihazına yapılan yetkisiz bir erişim, sadece bir veri kaybı değil, fiziksel bir yıkım demektir. <strong>EPDK siber güvenlik yönetmeliği loglama</strong> maddeleri, her erişimin merkezi bir SIEM üzerinde analiz edilmesini şart koşar.
      </p>

      <p><strong>Case Study:</strong> Bir enerji dağıtım şirketi, dışarıdan gelen bir VPN bağlantısının anormal saatlerde SCADA ağına eriştiğini ACKLOG alarmları sayesinde tespit ederek muhtemel bir kesintiyi önledi.</p>

      <p>
        Yerli yazılımın gücüyle <strong>ACKLOG</strong>, siber vatan savunmasında EPDK uyumlu en güçlü müttefikinizdir.
      </p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Sıkça Sorulan Sorular</h3>
<p><strong>Soru:</strong> Kurulum süreci ne kadar zaman alır?<br/><strong>Cevap:</strong> Geleneksel sistemlerin aksine yeni nesil mimarilerde temel kurulum ve ilk log akışı aynı gün içinde tamamlanmaktadır.</p>
<p><strong>Soru:</strong> Her kaynaktan log alabiliyor musunuz?<br/><strong>Cevap:</strong> Evet, Firewall, Switch, Windows/Linux sunucular ve özel yazılımlardan Syslog, WMI veya Agent ile log toplanabilmektedir.</p>`
  },
  "bddk-log-yonetimi-kriterleri": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "BDDK Log Yönetimi Kriterleri: Bankacılık ve Finans Sektorü İçin Güvenlik Rehberi",
    description: "Finansal verileri korumanın altın kuralları. BDDK log yönetimi kriterleri, dolandırıcılık tespiti ve denetim hazırlık süreçleri.",
    content: `
      <h2>Finansal Otorite: BDDK Log Yönetimi Kriterleri ve Uygulama Esasları</h2>
      <p>
        Bankacılık dünyasında "izlenebilirlik" her şeydir. <strong>BDDK log yönetimi kriterleri</strong>, bir işlemin (transaction) başladığı noktadan bittiği noktaya kadar her adımın dijital olarak mühürlenmesini bekler.
      </p>

      <h3>Dolandırıcılık (Fraud) Tespiti ve Loglama</h3>
      <p>
        Sadece "dosya kaydedildi" demek yetmez. <strong>BDDK log yönetimi kriterleri</strong> gereği, bir yöneticinin (privileged user) veritabanında yaptığı manuel müdahalelerin de SIEM tarafından gerçek zamanlı fark edilmesi gerekir.
      </p>

      <ul class="list-disc pl-6 space-y-2 mb-6 text-muted-foreground">
        <li>Swift işlemleri logları.</li>
        <li>Uzaktan erişim (VPN) logları.</li>
        <li>Hassas müşteri verisi sorgulama kayıtları.</li>
      </ul>

      <p><strong>Profesyonel İpucu:</strong> Sitenizdeki finansal analiz bölümlerinde <strong>"SIEM ROI Hesaplayıcı"</strong> kullanarak yatırımın geri dönüşünü yönetiminize ispatlayabilirsiniz.</p>

      <p>
        <strong>ACKLOG</strong>, BDDK denetçilerinin istediği yüksek standartlardaki raporlama ve 10 yıla varan arşivleme kapasitesiyle finans kurumlarının en büyük yardımcısıdır.
      </p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Operasyonel SSS</h3>
<p><strong>Soru:</strong> SIEM yönetimi için ayrı bir ekip kurmak şart mı?<br/><strong>Cevap:</strong> Hem in-house yönetebilir hem de MSSP (Yönetilen Hizmetler) modeliyle 7/24 Siber Tehdit Merkezi (SOC) desteği alabilirsiniz.</p>
<p><strong>Soru:</strong> EPS lisanslamanın dezavantajı nedir?<br/><strong>Cevap:</strong> EPS bazlı modellerde kurumunuz büyüdükçe faturanız da büyür; sınırsız EPS destekleyen çözümler daha uzun vadeli ROI sunar.</p>`
  },
  "kamu-kurumlari-icin-yerli-siem-zorunlulugu": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-23",
    title: "Kamu Kurumları İçin Yerli SIEM Zorunluluğu: Milli Teknoloji Hamlesi",
    description: "Kamu kurumlarında yabancı yazılım riskleri ve yerli SIEM zorunluluğu. Cumhurbaşkanlığı genelgesi kapsamında siber güvenlik stratejileri.",
    content: `
      <h2>Milli Siber Güvenlik: Kamu Kurumları İçin Yerli SIEM Zorunluluğu Neden Şart?</h2>
      <p>
        Veri güvenliğinin sınır ötesine çıkması, bir devlet için egemenlik meselesidir. <strong>Kamu kurumları için yerli SIEM zorunluluğu</strong>, stratejik verilerin yabancı şirketlerin kontrolünden çıkarılmasını hedefler.
      </p>

      <p><a href="/regulasyon/siber-dayaniklilik-yonetmeligi" class="text-blue-400 hover:underline font-bold">Siber Dayanıklılık Yönetmeliği taslağı</a> bu konuyu yazılı hâle getiriyor: kamu kurumları ve SOME yükümlüleri siber güvenlik için öncelikle yerli ve milli ürün kullanacak (md. 28/3). Aralık 2026 itibarıyla taslak yürürlükte değil.</p>

      <p>Yerli ürünlerin listesi, TRTEST belgeleri ve hangi belgenin neyi kanıtladığı: <a href="/karsilastirma/yerli-siem-yazilimlari#belgeler" class="text-blue-400 hover:underline font-bold">yerli SIEM karşılaştırması</a>.</p>

      <h3>Neden ACKLOG?</h3>
      <p>
        Cumhurbaşkanlığı Dijital Dönüşüm Ofisi rehberine uygun olarak geliştirilen ACKLOG, <strong>kamu kurumları için yerli SIEM zorunluluğu</strong> kriterlerini sadece yasal olarak değil, teknik olarak da üst seviyede karşılar.
      </p>

      <ul class="list-disc pl-6 space-y-2 mb-6">
        <li>Açık kaynak bağımlılığı olmayan yerli çekirdek.</li>
        <li>DMO (Devlet Malzeme Ofisi) üzerinden hızlı tedarik.</li>
        <li>Milli siber güvenlik ekosistemiyle %100 entegrasyon.</li>
      </ul>

      <p>
        Kurumunuzun milli teknoloji hamlesine katkıda bulunması ve siber vatanı koruması için <strong>"ACKLOG Kamu Destek Paketi"</strong> hakkında bilgi alabilirsiniz.
      </p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Sektörel Sorular</h3>
<p><strong>Soru:</strong> KVKK ve <a href="/wiki/5651-log-yonetimi-rehberi" class="text-blue-400 hover:underline font-bold">5651</a> için logların değiştirilemezliği nasıl ispatlanıyor?<br/><strong>Cevap:</strong> Toplanan loglar TÜBİTAK tabanlı zaman damgası (Time Stamp) ve SHA-256 Hashing algoritmaları ile mühürlenir.</p>
<p><strong>Soru:</strong> Özel raporlar oluşturabilir miyiz?<br/><strong>Cevap:</strong> Sistem içindeki sürükle-bırak dashboard yöneticisiyle dilediğiniz metriği saniyeler içinde görselleştirebilirsiniz.</p>`
  },
  "5651-uyumlu-firewall-loglama": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-20",
    title: "5651 Firewall Loglama: FortiGate, Sophos, pfSense",
    description: "FortiGate, Sophos ve pfSense firewall loglarını 5651'e uygun toplama: syslog (514/TCP) yönlendirme, IP-MAC-URL ayrıştırma, günlük imza ve zaman damgası.",
    content: `
<h2>5651 Uyumlu Firewall Loglama Nasıl Yapılır?</h2>
<p>Firewall'un syslog göndermesi 5651 için ilk adımdır ama tek başına yetmez. Bir denetimde ya da soruşturmada sorulan asıl soru şudur: "Şu gerçek IP adresi ve port, şu tarih ve saatte hangi cihazdaydı?" Bu soruyu cevaplamak için firewall'dan izin verilen trafiğin ve NAT bilgisinin, DHCP sunucusundan da IP–MAC eşleşmesinin iki yıl boyunca saklanması gerekir. Bu sayfa <strong>5651 uyumlu firewall loglama</strong> için Fortinet FortiGate, Sophos Firewall ve pfSense ayarlarını adım adım anlatır. Yasal çerçevenin tamamı için <a href="/wiki/5651-log-yonetimi-rehberi">5651 loglama rehberine</a> bakabilirsiniz.</p>
<h2>5651 Bir Firewall'dan Ne İster?</h2>
<p>İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik (md. 3) erişim kaydını dört parçalı bir bilgi olarak tanımlar. Parçaların ikisi firewall'dan, ikisi DHCP sunucusundan gelir:</p>
<table><thead><tr><th>Yönetmelikteki bilgi</th><th>Nereden gelir?</th><th>Firewall tarafında dikkat</th></tr></thead><tbody><tr><td>İç ağda dağıtılan IP adresi, kullanım başlangıç ve bitiş zamanı</td><td>DHCP sunucusu kayıtları</td><td>DHCP sunucusu firewall'un kendisiyse olay kayıtları da gönderilmeli</td></tr><tr><td>O IP adresini kullanan cihazın MAC adresi</td><td>DHCP sunucusu kayıtları</td><td>Aynı kayıtta bulunur</td></tr><tr><td>Hedef IP adresi</td><td>Firewall trafik kayıtları</td><td>Yalnızca engellenen değil, izin verilen trafik de kaydedilmeli; çoğu cihazda bu ayar kural bazındadır</td></tr><tr><td>Port paylaştırma (NAT/PAT) ile kullanıcıya tahsis edilen gerçek IP ve port</td><td>Firewall NAT kayıtları</td><td>Tek bir dış IP adresini paylaşan ağlarda port bilgisi olmadan kişi tespit edilemez</td></tr></tbody></table>
<p>Kamuya açık alanlarda internet veren toplu kullanım sağlayıcılar ayrıca kullanıcıyı SMS ve benzeri yöntemlerle tanımlayan bir sistem kurmakla yükümlüdür (md. 4/1-c); otel ve kafe Wi-Fi'lerindeki hotspot giriş kayıtları bu yüzden önemlidir. Son olarak firewall, DHCP sunucusu ve SIEM'in saatleri NTP ile eşitlenmelidir; saatler farklıysa kayıtlar birbirine bağlanamaz.</p>
<h2>Fortinet FortiGate: 5651 İçin Ayarlar</h2>
<ol><li><strong>Syslog gönderimini açın:</strong> <strong>Log &amp; Report &gt; Log Settings</strong> sayfasında <strong>Remote Logging and Archiving</strong> bölümündeki <strong>Send logs to syslog</strong> seçeneğini etkinleştirip SIEM sunucusunun adresini girin.</li><li><strong>TCP'ye geçin:</strong> Port ve iletim modu CLI'dan ayarlanır. Varsayılan mod UDP'dir; kayıp istemiyorsanız <code>reliable</code> ile TCP'ye geçin.</li></ol>
<pre><code>config log syslogd setting
    set status enable
    set server "10.10.10.50"
    set port 514
    set mode reliable
end</code></pre>
<ol start="3"><li><strong>İzin verilen trafiği kaydedin:</strong> Trafik kaydı her firewall kuralında ayrı ayarlanır. İnternete çıkan kurallarda <strong>Log Allowed Traffic</strong> seçeneği <strong>All Sessions</strong> olmalıdır; aksi halde yalnızca güvenlik olayları kaydedilir.</li></ol>
<pre><code>config firewall policy
    edit 10
        set logtraffic all
    next
end</code></pre>
<ol start="4"><li><strong>NAT alanlarını kontrol edin:</strong> FortiGate trafik kayıtlarında <code>srcip</code> / <code>srcport</code> iç adresi ve portu, <code>transip</code> / <code>transport</code> NAT sonrası dışarı çıkılan IP ve portu, <code>dstip</code> / <code>dstport</code> hedefi gösterir. 5651 incelemesinin kilit alanları <code>transip</code> ve <code>transport</code>'tur.</li><li><strong>DHCP kayıtlarını gönderin:</strong> FortiGate DHCP sunucusu olarak çalışıyorsa her IP atamasını sistem olay kaydına "DHCP Ack log" (log ID 26001) olarak yazar; arayüz, MAC adresi, IP adresi, cihaz adı ve kira süresi bu kayıttadır. Olay kayıtlarının da syslog sunucusuna ulaştığını doğrulayın.</li><li><strong>Saati eşitleyin:</strong> NTP eşitlemesini ve doğru saat dilimini ayarlayın.</li></ol>
<p>Arayüz adımlarının ve alan listesinin tamamı <a href="/wiki/fortigate-log-raporlama-nasil-yapilir">FortiGate raporlama rehberinde</a>, kayıtlar SIEM'e ulaşmıyorsa yapılacak kontroller <a href="/wiki/fortigate-syslog-gonderilemedi-hatasi-cozumu">FortiGate syslog gönderilemedi</a> sayfasındadır.</p>
<h2>Sophos Firewall: 5651 İçin Ayarlar</h2>
<ol><li><strong>Syslog sunucusu ekleyin:</strong> <strong>System services &gt; Log settings</strong> sayfasında <strong>Add</strong> ile sunucuya bir ad verin, SIEM'in IP adresini veya alan adını ve portu girin. Varsayılan syslog portu UDP 514'tür. Şifreli (TLS) iletim seçecekseniz SIEM tarafında TLS açık olmalıdır; Sophos'un örnek yapılandırması bunun için 6514 portunu kullanır.</li><li><strong>Biçimi seçin:</strong> Facility ve önem düzeyini (Information) belirleyin. Biçim olarak <strong>Standard syslog protocol</strong> ya da eski <strong>Device standard</strong> biçiminden SIEM'inizin ayrıştırıcısının beklediğini seçin.</li><li><strong>Log türlerini işaretleyin:</strong> Kaydettikten sonra log ayarları tablosunda yeni sunucunun sütununda en az Firewall kayıtlarını işaretleyip uygulayın. Bu adım atlanırsa sunucuya hiçbir kayıt gitmez. En fazla beş syslog sunucusu tanımlanabilir.</li><li><strong>Kurallarda kaydı açın:</strong> İnternete çıkan her firewall kuralında <strong>Log firewall traffic</strong> seçeneği açık olmalıdır; kapalı kuralların izin verdiği trafik kaydedilmez.</li><li><strong>NAT alanlarını kontrol edin:</strong> Sophos kayıtlarında NAT sonrası kaynak IP ve port <code>src_trans_ip</code> ve <code>src_trans_port</code> alanlarındadır (bazı sürümlerin syslog belgesinde <code>tran_src_ip</code> / <code>tran_src_port</code> adıyla geçer).</li></ol>
<p>Hangi log türünün ne işe yaradığı ve gönderimin nasıl doğrulanacağı <a href="/wiki/sophos-firewall-loglarini-disari-aktarma">Sophos loglarını dışarı aktarma</a> sayfasında anlatılır.</p>
<h2>pfSense: 5651 İçin Ayarlar</h2>
<ol><li><strong>Uzak syslog'u açın:</strong> <strong>Status &gt; System Logs</strong> sayfasının <strong>Settings</strong> sekmesinde <strong>Send log messages to remote syslog server</strong> seçeneğini işaretleyin. En fazla üç uzak sunucu girilebilir; port yazılmazsa 514 kullanılır.</li><li><strong>İçeriği seçin:</strong> <strong>Remote Syslog Contents</strong> bölümünde <strong>Firewall Events</strong> ve <strong>DHCP Events</strong> seçeneklerini işaretleyin. DHCP kayıtlarında IP adresi, MAC adresi ve cihazın bildirdiği ad görünür. Misafir ağında Captive Portal kullanıyorsanız <strong>Captive Portal Events</strong> seçeneğini de ekleyin.</li><li><strong>İzin verilen trafiği kaydedin:</strong> Log ayarlarındaki varsayılan "pass" kurallarının kaydı kapalı gelir ve belgeler bunu yüksek hacim nedeniyle yalnızca kısa süreli sorun giderme için önerir. Bunun yerine internete çıkan LAN kurallarında <strong>Log</strong> seçeneğini işaretleyin.</li><li><strong>İletimi planlayın:</strong> pfSense'in yerleşik syslog servisi yalnızca UDP gönderir. TCP ya da şifreli iletim gerekiyorsa syslog-ng paketi kullanılabilir. Kayıtları şifresiz olarak WAN üzerinden göndermeyin.</li><li><strong>Biçimi seçin:</strong> Varsayılan BSD biçiminde uzak sunucuya giden mesajlarda cihaz adı bulunmaz. Birden fazla pfSense varsa syslog (RFC 5424) biçimini seçin.</li><li><strong>NAT bilgisini ayrıca düşünün:</strong> pfSense'in firewall kaydı (filterlog) kaynak ve hedef IP ile portları yazar; belgelenen alanlar arasında NAT sonrası dış IP ve port yoktur ve LAN kuralı kaydında iç IP görünür. Tek dış IP'yi paylaşan ağlarda kullanıcıya tahsis edilen dış portu hangi kayıtla göstereceğinizi kurulumdan önce planlayın.</li></ol>
<h2>Saklama, İmza ve Zaman Damgası</h2>
<ul><li><strong>İki yıl:</strong> Toplu kullanım sağlayıcılar erişim kayıtlarını iki yıl saklar (Yönetmelik md. 4 ve 5). Cihazın kendi diski bu süre için genellikle yetmez; disk dolunca en eski kaydı silen yapılar süreyi sessizce bozar. Depolamayı günlük hacmin en az 730 katına göre planlayın; kendi hacminizi <a href="/araclar/log-retention-hesaplayici">Log Saklama Süresi ve Disk Hesaplayıcı</a> ile hesaplayabilirsiniz.</li><li><strong>Günlük bütünlük değeri:</strong> Ticari amaçlı toplu kullanım sağlayıcılar (internet salonu ve benzeri), kayıtların doğruluğunu, bütünlüğünü ve gizliliğini teyit eden günlük bir değeri de saklamakla yükümlüdür.</li><li><strong>Zaman damgası:</strong> Herkes için yazılı bir zorunluluk değildir ama kayıtların sonradan değiştirilmediğini göstermenin güçlü bir yoludur. Ayrıntılar <a href="/wiki/loglarin-zaman-damgasi-ile-imzalanmasi">logların zaman damgası ile imzalanması</a> sayfasındadır.</li></ul>
<p>Sürelerin ve yaptırımların ayrıntısı için <a href="/wiki/5651-sayili-kanun-log-tutma-suresi">5651 log tutma ve saklama süresi</a> sayfasına bakabilirsiniz.</p>
<h2>ACKLOG ile Adım Adım Yapılandırma</h2>
<ol><li><strong>Syslog Yönlendirme:</strong> Cihazınızdan ACKLOG sunucusuna 514 portu (tercihen TCP) üzerinden veri gönderin.</li><li><strong>Parsing (Ayrıştırma):</strong> Loglar içindeki IP, MAC ve URL bilgilerinin ACKLOG tarafından otomatik ayrıştırıldığından emin olun.</li><li><strong>İmzalama:</strong> Log dosyalarının her gün imzalandığını ve SHA-256 hash değerinin üretildiğini kontrol edin; TÜBİTAK Kamu SM zaman damgası kullanıyorsanız damganın da alındığını doğrulayın.</li></ol>
<p>FortiGate kayıtlarında 5651 sorusunun ACKLOG karşılığı, NAT sonrası IP ve porttan iç IP adresine ulaşmaktır:</p>
<pre><code>devname=* transip=203.0.113.10 transport=40312 | table EventTime, SourceIP, SourcePort, DestinationIP, DestinationPort, transip, transport</code></pre>
<p>Bulunan iç IP adresini aynı saatteki DHCP kaydıyla eşleştirerek cihazın MAC adresine ulaşırsınız.</p>
<p><strong>Öneri:</strong> Eğer çok sayıda şubeniz varsa, <strong>"ACKLOG Branch Support"</strong> ile merkezi yönetim sağlayarak 5651 yükünü %90 azaltabilirsiniz.</p>
<p><strong>ACKLOG</strong>, tüm global markalarla (Fortigate, Sophos, PfSense vb.) tam uyumlu çalışarak <strong>5651 uyumlu firewall loglama</strong> sürecini dakikalar içinde aktif etmenizi sağlar.</p>
<h2>Sık Yapılan Hatalar</h2>
<ul><li><strong>Yalnızca engellenen trafiği kaydetmek:</strong> 5651 için izin verilen trafik gerekir; kural bazındaki kayıt ayarı açılmazsa syslog ayarı doğru olsa bile kayıt oluşmaz.</li><li><strong>DHCP kayıtlarını unutmak:</strong> Firewall kaydı iç IP'yi gösterir, cihazı göstermez. Windows DHCP sunucusunun denetim kayıtları bir hafta sonra üzerine yazıldığı için merkeze aktarılmadan iki yıl saklanamaz.</li><li><strong>NAT port bilgisini atlamak:</strong> Tek dış IP'yi paylaşan ağlarda port olmadan kişi bulunamaz.</li><li><strong>Saatleri eşitlememek:</strong> Firewall ile DHCP sunucusu arasındaki birkaç dakikalık fark eşleştirmeyi bozar.</li><li><strong>Gönderimi doğrulamamak:</strong> UDP ile giden kayıtlar ağ sorunu olduğunda sessizce kaybolur. Cihazda gördüğünüz bir bağlantının birkaç saniye içinde SIEM'de de göründüğünü düzenli olarak kontrol edin.</li></ul>
<p>Kurulumdan sonra eksik kalan noktaları <a href="/araclar/5651-checklist">5651 uyumluluk kontrol listesi</a> ile gözden geçirebilir, farklı marka firewall'lar için genel adımları <a href="/wiki/firewall-loglarini-siem-e-aktarma">firewall loglarını SIEM'e aktarma</a> sayfasında bulabilirsiniz.</p>
<h3 class="text-xl font-bold mt-8 mb-4">Sıkça Sorulan Sorular</h3>
<p><strong>Soru:</strong> 5651 için sadece firewall logu yeterli mi?<br/><strong>Cevap:</strong> Hayır. Erişim kaydı iç IP adresini, kullanım başlangıç ve bitiş zamanını, MAC adresini, hedef IP adresini ve NAT kullanılıyorsa kullanıcıya tahsis edilen gerçek IP ve portu kapsar. IP–MAC eşleşmesi için DHCP sunucusu kayıtları da toplanmalıdır.</p>
<p><strong>Soru:</strong> FortiGate 5651 loglama için hangi alanlar gerekir?<br/><strong>Cevap:</strong> Kaynak ve hedef IP ile port (srcip, srcport, dstip, dstport), zaman bilgisi ve NAT sonrası dış IP ile portu gösteren transip ve transport alanları gerekir. İzin verilen trafiğin kaydedilmesi için kurallarda set logtraffic all ayarı açık olmalıdır.</p>
<p><strong>Soru:</strong> Sophos Firewall'da syslog sunucusunu ekledim ama kayıt gelmiyor, neden?<br/><strong>Cevap:</strong> En sık neden, log ayarları tablosunda yeni sunucunun sütununda log türlerinin işaretlenmemiş olmasıdır. Ayrıca firewall kurallarında Log firewall traffic seçeneğinin açık olduğunu ve aradaki ağın syslog portuna izin verdiğini kontrol edin.</p>
<p><strong>Soru:</strong> pfSense logları 5651 için yeterli mi?<br/><strong>Cevap:</strong> Firewall Events ve DHCP Events birlikte gönderildiğinde iç IP, MAC ve hedef bilgisi elde edilir. pfSense firewall kaydında NAT sonrası dış port bulunmadığı için tek dış IP paylaşılan ağlarda bu bilgiyi gösterecek ek bir kayıt planlanmalıdır.</p>
<p><strong>Soru:</strong> KVKK ve 5651 için logların değiştirilemezliği nasıl ispatlanıyor?<br/><strong>Cevap:</strong> Toplanan loglar TÜBİTAK tabanlı zaman damgası (Time Stamp) ve SHA-256 Hashing algoritmaları ile mühürlenir.</p>
<p><strong>Soru:</strong> Özel raporlar oluşturabilir miyiz?<br/><strong>Cevap:</strong> Sistem içindeki sürükle-bırak dashboard yöneticisiyle dilediğiniz metriği saniyeler içinde görselleştirebilirsiniz.</p>`
  },
  "loglarin-zaman-damgasi-ile-imzalanmasi": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-14",
    title: "Logların Zaman Damgası ile İmzalanması: 5651'de Zorunlu mu, Nasıl Doğrulanır?",
    description: "5651 mevzuatında zaman damgası kimin için açıkça yazılı? Hash, imza ve zaman damgası arasındaki fark ve imzalı bir logun adım adım doğrulanması.",
    content: `
      <h2>Logların Zaman Damgası ile İmzalanması Ne İşe Yarar?</h2>
      <p>
        Bir denetimde ya da adli bir süreçte iki yıl önceki bir günün internet erişim kayıtları istendiğinde, dosyayı vermek yetmez; dosyanın o günden beri değişmediğini de gösterebilmeniz gerekir. <strong>Logların zaman damgası ile imzalanması</strong> tam olarak bu soruya cevap verir: kayıt o tarihte vardı ve o günden beri değişmedi.
      </p>

      <h3>Mevzuat Ne Diyor?</h3>
      <ul>
        <li><strong>5651 sayılı Kanun:</strong> 5. madde yer sağlayıcıdan, 6. madde erişim sağlayıcıdan trafik bilgilerinin doğruluğunu, bütünlüğünü ve gizliliğini sağlamasını ister; bunun yöntemini yazmaz. Kanun metninde zaman damgası ya da hash ifadesi geçmez.</li>
        <li><strong>İnternet Ortamında Yapılan Yayınların Düzenlenmesine Dair Usul ve Esaslar Hakkında Yönetmelik:</strong> 7. ve 8. maddeler, yer sağlayıcıdan ve kullanıcılarına vekil sunucu hizmeti sunan erişim sağlayıcıdan trafik bilgisinin dosya bütünlük değerlerini <strong>zaman damgası ile birlikte</strong> saklamasını ister.</li>
        <li><strong>İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik (2017):</strong> Bütün toplu kullanım sağlayıcılar erişim kayıtlarını elektronik ortamda iki yıl saklar. Ticari amaçlı olanlar ayrıca kayıtların bütünlüğünü teyit eden değeri her gün kaydeder; bu metinde zaman damgası kelimesi geçmez, değerin yöntemi de yazmaz.</li>
      </ul>
      <p>
        Bu yüzden "zaman damgası herkese zorunlu" demek metinle örtüşmez. Ama zaman damgası, kayıtların o tarihte var olduğunu bağımsız bir tarafla kanıtlamanın en güçlü yoludur. 31 Temmuz 2026'da yürürlüğe giren 7590 sayılı Kanunla 5651'deki görevler Siber Güvenlik Başkanlığına geçti; yeni ikincil düzenleme çıkana kadar mevcut yönetmelikler uygulanıyor.
      </p>

      <h3>Hash, İmza ve Zaman Damgası Farkı</h3>
      <ul>
        <li><strong>Hash:</strong> Dosyanın parmak izidir. SHA-256, dosyada tek bayt değişse tamamen değişen 64 karakterlik bir değer üretir. Tek başına yetmez; dosyayı değiştirebilen biri hash'i de yeniden hesaplayabilir.</li>
        <li><strong>İmza:</strong> Hash'i bir özel anahtarla imzalar; hash'in sonradan değiştirilmediğini ve kimin ürettiğini gösterir.</li>
        <li><strong>Zaman damgası:</strong> 5070 sayılı Elektronik İmza Kanununa göre bir elektronik sertifika hizmet sağlayıcısının verdiği, verinin o zamanda var olduğunu gösteren kayıttır. TÜBİTAK bünyesindeki Kamu SM bunlardan biridir. Süreç RFC 3161 ile işler: yalnız dosyanın hash'i gönderilir, log verisinin kendisi gönderilmez.</li>
      </ul>

      <h3>İmzalı Bir Log Nasıl Doğrulanır?</h3>
      <ol>
        <li><strong>Hash:</strong> Dosyanın bugünkü SHA-256 değeri kayıtlı değerle birebir aynı mı?</li>
        <li><strong>İmza:</strong> İmza, imzalayan sertifikanın açık anahtarıyla doğrulanıyor mu?</li>
        <li><strong>Zaman damgası:</strong> Damganın içindeki hash bu dosyaya mı ait; damganın imzası ve sertifika zinciri geçerli mi?</li>
      </ol>
      <p>
        Sonunda kısa bir tutanak tutun: hangi dosyayı, kim, ne zaman doğruladı ve sonuç ne oldu. Doğrulama başarısız olursa nedenleri için <a href="/wiki/zaman-damgasi-dogrulamasi-basarisiz-hatasi-cozumu" class="text-blue-400 hover:underline">zaman damgası doğrulaması başarısız</a> rehberimize bakın.
      </p>

      <p>
        <strong>ACKLOG</strong>, 5651 için log dosyalarını kendi imzasıyla imzalar ve SHA-256 hash değerini hesaplar. TÜBİTAK Kamu SM zaman damgası isteğe bağlıdır ve kendi Kamu SM hesabınızla kullanılır.
      </p>
      <p class="text-sm text-muted-foreground">Bu yazı hukuki görüş değildir; kendi durumunuz için hukuk danışmanınıza da danışın.</p>
    `
  },
  "kisisel-verilerin-korunmasi-kanunu-log-kayitlari": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "KVKK Kapsamında Kişisel Verilerin Korunması Kanunu Log Kayıtları Rehberi",
    description: "Şirketiniz KVKK uyumlu mu? Kişisel verilerin korunması kanunu log kayıtları tutulurken dikkat edilmesi gereken gizlilik ve güvenlik detayları.",
    content: `
      <h2>Yasal Rehber: Kişisel Verilerin Korunması Kanunu Log Kayıtları</h2>
      <p>
        Kişisel veriler şirketinizin hazinesidir. <strong>Kişisel verilerin korunması kanunu log kayıtları</strong>, bu hazineye kimlerin, ne zaman ve hangi amaçla eriştiğini gösteren dijital bekçilerdir. Kurul denetimlerinde sorulan ilk soru: "Kişisel verilere erişimleri nasıl izliyorsunuz?" olur.
      </p>

      <h3>KVKK İçin Kritik Log Tipleri</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6">
        <li><strong>Kullanıcı Yetki Hareketleri:</strong> Kim kimin yetkisini artırdı?</li>
        <li><strong>Uzaktan Erişimler:</strong> Veritabanına dışarıdan VPN ile bağlanan kim?</li>
        <li><strong>Dosya Hareketleri:</strong> Müşteri listesi kopyalandı mı, silindi mi?</li>
      </ul>

      <p><strong>SEO Magnet Önerisi:</strong> Sitenize <strong>"Kişisel Veri Risk Analiz Formu"</strong> ekleyerek kullanıcıların eksiklerini görmesini sağlayın.</p>

      <p>
        <strong>ACKLOG</strong>, özel siber güvenlik analizörleri ile <strong>kişisel verilerin korunması kanunu log kayıtları</strong> üzerinde anomali tespiti yaparak veri sızıntılarını büyümeden yakalar.
      </p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Sektörel Sorular</h3>
<p><strong>Soru:</strong> KVKK ve <a href="/wiki/5651-log-yonetimi-rehberi" class="text-blue-400 hover:underline font-bold">5651</a> için logların değiştirilemezliği nasıl ispatlanıyor?<br/><strong>Cevap:</strong> Toplanan loglar TÜBİTAK tabanlı zaman damgası (Time Stamp) ve SHA-256 Hashing algoritmaları ile mühürlenir.</p>
<p><strong>Soru:</strong> Özel raporlar oluşturabilir miyiz?<br/><strong>Cevap:</strong> Sistem içindeki sürükle-bırak dashboard yöneticisiyle dilediğiniz metriği saniyeler içinde görselleştirebilirsiniz.</p>`
  },
  "iso-27001-log-tutma-maddeleri": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "ISO 27001 Log Tutma Maddeleri: Sertifikasyon Süreçlerinde Loglama Stratejisi",
    description: "ISO 27001 belgesi alırken log yönetimi nasıl olmalı? Control A.12.4 maddesi analizi ve denetçilerin beklentileri.",
    content: `
      <h2>İnternasyonel Standart: ISO 27001 Log Tutma Maddeleri Uyum Rehberi</h2>
      <p>
        ISO 27001 sertifikası bir kurumun prestijidir. Ancak <strong>ISO 27001 log tutma maddeleri</strong> (özellikle A.12.4 denetimi) en çok uygunsuzluk (NC) çıkan bölümdür. Denetçiler sadece log tutulmasını değil, logların "güvende" tutulmasını bekler.
      </p>

      <h3>Denetçi Ne İster?</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6 text-muted-foreground">
        <li>Loglar üzerinde yetki matrisi var mı? (Herkes logları silebilir mi?)</li>
        <li>Saat senkronizasyonu tüm cihazlarda aynı mı?</li>
        <li>Log toplama hataları (örneğin bir sunucu log göndermeyi keserse) alarm veriyor mu?</li>
      </ul>

      <p><strong>Hızlı İpucu:</strong> ISO 27001 uyum sürecinde <strong>"ACKLOG Compliance Reports"</strong> kullanarak denetçiye sunacağınız dökümantasyonu 10 dakikada hazır edebilirsiniz.</p>

      <p>
        <strong>ACKLOG</strong> ile uluslararası standartlarda bir güvenliğe sahip olduğunuzu kanıtlamak çok kolay.
      </p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Sektörel Sorular</h3>
<p><strong>Soru:</strong> KVKK ve <a href="/wiki/5651-log-yonetimi-rehberi" class="text-blue-400 hover:underline font-bold">5651</a> için logların değiştirilemezliği nasıl ispatlanıyor?<br/><strong>Cevap:</strong> Toplanan loglar TÜBİTAK tabanlı zaman damgası (Time Stamp) ve SHA-256 Hashing algoritmaları ile mühürlenir.</p>
<p><strong>Soru:</strong> Özel raporlar oluşturabilir miyiz?<br/><strong>Cevap:</strong> Sistem içindeki sürükle-bırak dashboard yöneticisiyle dilediğiniz metriği saniyeler içinde görselleştirebilirsiniz.</p>`
  },
  "adli-bilisim-log-analizi": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "Adli Bilişim Log Analizi: Bir Siber Suçun Anatomisi Nasıl Çıkarılır?",
    description: "Siber olaylarda delil izleme. Adli bilişim log analizi teknikleri, timeline oluşturma ve kök neden tespiti hakkında uzman rehberi.",
    content: `
      <h2>Siber Dedektiflik: Adli Bilişim Log Analizi Teknikleri</h2>
      <p>
        Bir saldırı sonrası sistem odasına girdiğinizde "ne oldu?" sorusunun cevabı <strong>adli bilişim log analizi</strong> sürecindedir. Bu bir bulmacanın parçalarını birleştirmek gibidir. Saldırganın içeri girdiği saniyeden, izlerini temizlediği ana kadar olan "timeline" (zaman çizelgesi) loglardan çıkarılır.
      </p>

      <h3>Nasıl Yapılır?</h3>
      <p>
        <strong>Adli bilişim log analizi</strong> sırasında logların "değişmediğini" zaman damgasıyla ispatlamak ilk adımdır. Ardından korelasyon motorları sayesinde milyonlarca veri taranarak "Lateral Movement" (ağ içi yayılma) izleri bulunur.
      </p>

      <blockquote>
        <p><strong>Örnek Olay:</strong> Bir kurumda finansal veriler silindi. Manuel analizde hiçbir şey bulunamazken, ACKLOG üzerindeki korelasyon analizi ile saldırganın bir IT yöneticisinin şifresini brute-force ile ele geçirdiği sadece 45 saniyede tespit edildi.</p>
      </blockquote>

      <p>
        Güçlü bir <strong>adli bilişim log analizi</strong> için ACKLOG'un gelişmiş arama ve filtreleme motoru en büyük yardımcınızdır.
      </p>
    `
  },
  "log-imzalama-cozumleri-turkiye": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "Log İmzalama Çözümleri: Türkiye'deki En İyi Yazılımlar Arasındaki Farklar",
    description: "5651 ve KVKK uyumu için log imzalama çözümleri Türkiye pazarı analizi. Ücretli ve ücretsiz çözümlerin karşılaştırmalı tablosu.",
    content: `
      <h2>Market Analizi: Log İmzalama Çözümleri Türkiye Pazarı Ürünleri</h2>
      <p>
        Kurumlar için <strong>log imzalama çözümleri Türkiye</strong> pazarında çok çeşitlidir. Ancak her çözüm aynı hukuki korumayı sağlamaz. Bazıları sadece dosya hash'i alırken, profesyonel sistemler bu hash'i TÜBİTAK/Kamu SM üzerinden zaman damgasıyla mühürler.
      </p>

      <h3>Neye Göre Seçmelisiniz?</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6">
        <li><strong>Destek:</strong> Yerli bir teknik ekibe her an ulaşabiliyor musunuz?</li>
        <li><strong>Performans:</strong> Günlük milyonlarca logu imzalarken sistem kilitleniyor mu?</li>
        <li><strong>Mevzuat:</strong> Türk hukuk sistemine (5651) tam uyum raporları hazır mı?</li>
      </ul>

      <p><strong>Pazar Tavsiyesi:</strong> Lisanslama modellerini karşılaştırmak için sitemizdeki <strong>"TCO (Toplam Sahip Olma Maliyeti) Tablosu"</strong> aracını kullanın.</p>

      <p>
        <strong>ACKLOG</strong>, yerli ve milli imkanlarla geliştirilen en kapsamlı <strong>log imzalama çözümleri Türkiye</strong> ürünüdür.
      </p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Sıkça Sorulan Sorular</h3>
<p><strong>Soru:</strong> Kurulum süreci ne kadar zaman alır?<br/><strong>Cevap:</strong> Geleneksel sistemlerin aksine yeni nesil mimarilerde temel kurulum ve ilk log akışı aynı gün içinde tamamlanmaktadır.</p>
<p><strong>Soru:</strong> Her kaynaktan log alabiliyor musunuz?<br/><strong>Cevap:</strong> Evet, Firewall, Switch, Windows/Linux sunucular ve özel yazılımlardan Syslog, WMI veya Agent ile log toplanabilmektedir.</p>`
  },
  "resmi-gazete-log-yonetimi-tebligi": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "Resmi Gazete Log Yönetimi Tebliği: Kamu İçin Kritik Güncellemeler",
    description: "Yeni yayınlanan resmi gazete log yönetimi tebliği maddeleri ve kamu kurumları ile kritik altyapıların alması gereken acil önlemler.",
    content: `
      <h2>Yasal Güncelleme: Resmi Gazete Log Yönetimi Tebliği Ne Getiriyor?</h2>
      <p>
        Siber güvenlik dünyası durmuyor, yasalar da öyle. En son yayınlanan <strong>Resmi gazete log yönetimi tebliği</strong>, kamu kurumları ve kritik altyapı sağlayıcıları için loglama standartlarını bir üst seviyeye taşıdı. Artık sadece log toplamak değil, "akıllı log analizi" yapmak zorunlu hale geliyor.
      </p>

      <h3>Tebliğdeki Kritik Detaylar</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6 text-muted-foreground">
        <li>Log verilerinin manipülasyona karşı donanımsal güvenlik modülleriyle (HSM) korunması önerisi.</li>
        <li>Yapay zeka tabanlı anomali tespitinin teşvik edilmesi.</li>
        <li>Logların yerel veri merkezlerinde (On-prem/Local Cloud) saklanması şartı.</li>
      </ul>

      <p><strong>Magnet İçeriği:</strong> Tebliğin tam özetini ve kurumunuza etkilerini öğrenmek için <strong>"Ücretsiz Mevzuat Analiz Raporu"</strong> talebinde bulunabilirsiniz.</p>

      <p>
        <strong>ACKLOG</strong>, Resmi gazete log yönetimi tebliği güncellemelerini anlık takip ederek yazılımını her zaman yasal sınırlarda tutar.
      </p>
    `
  },
  "tib5651-log-imzalayici-indir": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "Tib5651 Log İmzalayıcı İndirmek mi? Yoksa Manuel İşlerden Kurtulmak mı?",
    description: "Tib5651 log imzalayıcı indir aramalarında karşınıza çıkan eski nesil araçlar ve modern SIEM dünyasındaki otomatik imzalama farkı.",
    content: `
      <h2>Manuelin Sonu: Tib5651 Log İmzalayıcı İndir Araması Yapanlara Önemli Not</h2>
      <p>
        Sistem yöneticileri hala <strong>Tib5651 log imzalayıcı indir</strong> diye araştırma yaparak eski nesil, manuel kullanılan imzalama araçlarını arıyorlar. Ancak modern siber güvenlikte "manuel" demek "zayıf halka" demektir. Her gün bir personelin unutmadan logları imzalamasını beklemek büyük bir siber risk yönetimi hatasıdır.
      </p>

      <h3>Neden Eski Araçlarla Vakit Kaybetmemelisiniz?</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6">
        <li>Eski yazılımlardaki güvenlik açıkları (exploits).</li>
        <li>Günlük GB'larca veriyi işleme kapasitesinin olmaması.</li>
        <li>Yasal denetimlerde "süreklilik" arz etmemesi.</li>
      </ul>

      <p><strong>Değişim Önerisi:</strong> Sitenizdeki <strong>"Hangi SIEM Size Uygun?"</strong> anketine katılarak manuel işlerden kurtulmanın yolunu keşfedin.</p>

      <p>
        <strong>ACKLOG</strong> ile <strong>Tib5651 log imzalayıcı indir</strong> devri kapandı. Yerleşik otomasyon ile loglarınız siz uyurken imzalanır, raporlanır ve arşivlenir.
      </p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Sektörel Sorular</h3>
<p><strong>Soru:</strong> KVKK ve <a href="/wiki/5651-log-yonetimi-rehberi" class="text-blue-400 hover:underline font-bold">5651</a> için logların değiştirilemezliği nasıl ispatlanıyor?<br/><strong>Cevap:</strong> Toplanan loglar TÜBİTAK tabanlı zaman damgası (Time Stamp) ve SHA-256 Hashing algoritmaları ile mühürlenir.</p>
<p><strong>Soru:</strong> Özel raporlar oluşturabilir miyiz?<br/><strong>Cevap:</strong> Sistem içindeki sürükle-bırak dashboard yöneticisiyle dilediğiniz metriği saniyeler içinde görselleştirebilirsiniz.</p>`
  }
};
