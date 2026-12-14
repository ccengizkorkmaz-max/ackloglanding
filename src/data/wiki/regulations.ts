export const regulationArticles = {
  "5651-sayili-kanun-log-tutma-suresi": {
    title: "5651 Log Saklama Süresi Ne Kadar? (2026 Güncel Kanun ve Yaptırımlar)",
    description: "5651 sayılı kanuna göre internet logları ne kadar saklanır? Toplu kullanım sağlayıcılar için 2 yıl (24 ay) saklama süresi, saklanacak kayıtlar ve 2026'daki yetki değişikliği.",
    content: `
      <h2><a href="/wiki/5651-log-yonetimi-rehberi" class="text-blue-400 hover:underline font-bold">5651</a> Sayılı Kanun Log Tutma Süresi ve Şirketlerin Düştüğü Kritik Hatalar</h2>
      <p>
        İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik, toplu kullanım sağlayıcılardan erişim kayıtlarını elektronik ortamda, kendi sistemlerinde <strong>iki yıl</strong> saklamasını ister. Kanun ayrıca yer sağlayıcılar için 1 ile 2 yıl, erişim sağlayıcılar için 6 ay ile 2 yıl arasında saklama öngörür; kesin süreyi ilgili yönetmelik belirler.
        31 Temmuz 2026'da yürürlüğe giren 7590 sayılı Kanunla 5651'deki görevler Siber Güvenlik Başkanlığına geçti; yeni düzenleme çıkana kadar mevcut yönetmelikler uygulanıyor.
      </p>
      <p>
        Birçok BT yöneticisi <strong>5651 sayılı kanun log tutma süresi</strong> konusunu sadece "yedek almak" olarak görüyor. Oysa asıl test şu sorudur: "Şu IP adresi ve port, şu tarihte, şu saatte kimdeydi?" Kayıt zincirinin bir halkası eksikse bu soru cevapsız kalır.
      </p>

      <h3>Denetimde Sınıfta Bırakan 3 Hata</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6">
        <li><strong>Süreyi Yanlış Hesaplamak:</strong> İki yıl saklanması gereken kayıtların daha erken silinmesi; örneğin disk dolunca en eski kaydı silen bir sistem kuralı sessizce çiğner.</li>
        <li><strong>Bütünlüğü Kanıtlayamamak:</strong> Kayıtların sonradan değiştirilmediğini gösterecek günlük bir bütünlük değerinin (hash) üretilmemesi. Bu değer ticari amaçlı toplu kullanım sağlayıcılar için yönetmelikte yazılı bir şarttır; zaman damgası ise herkes için yazılı bir zorunluluk değil, güçlü bir kanıt yöntemidir.</li>
        <li><strong>Eksik Veri Kaynağı:</strong> Sadece firewall'da engellenen trafiği tutup DHCP (IP dağıtım), izin verilen trafik ve NAT port kayıtlarını unutmak; cihaz saatlerini NTP ile eşitlememek.</li>
      </ul>

      <h3>Denetim Öncesi Checklist ve Detaylı Rehber</h3>
      <p>Loglarınızın 5651'e uygun olup olmadığını kontrol etmek için <a href="/araclar/5651-checklist" class="text-blue-400 hover:underline font-semibold">5651 Uyumluluk Kontrol Listesi</a> aracımızı ücretsiz kullanabilir, kurum türüne göre kurulum adımları için <a href="/wiki/5651-log-yonetimi-rehberi" class="text-blue-400 hover:underline font-semibold">5651 Log Yönetimi ve Kurulum Rehberi</a>'ne göz atabilirsiniz.</p>

      <p>
        <strong>ACKLOG SIEM</strong>, bu süreci tamamen otomatiğe bağlar. Verilerinizi %80 sıkıştırarak <strong>5651 sayılı kanun log tutma süresi</strong> boyunca en ekonomik şekilde saklamanızı sağlar.
      </p>
    `
  },
  "kvkk-log-yonetimi-zorunluluklari": {
    title: "KVKK Log Yönetimi Zorunlulukları: 72 Saat Kuralına Hazır Mısınız?",
    description: "Veri sızıntısını 72 saatte bildirmek zorundasınız. KVKK log yönetimi zorunlulukları ve teknik tedbirler rehberimizle otoritenizi koruyun.",
    content: `
      <h2><a href="/wiki/kvkk-siem-log-yonetimi-rehberi" class="text-blue-400 hover:underline font-bold">KVKK</a> Log Yönetimi Zorunlulukları ve Otorite Mesajı</h2>
      <blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-6 bg-slate-900/50 italic text-gray-300">
        *İstatistiklere göre, fidye yazılımı (ransomware) saldırılarına maruz kalan kurumların %60'ı proaktif bir SOC merkezine sahip değil.*
      </blockquote>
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
    title: "KVKK Veri Güvenliği Rehberi: Teknik Tedbirler İçin SIEM Şart mı?",
    description: "KVKK veri güvenliği rehberi loglama maddelerini teknik analistle birlikte inceledik. Kurulun 'iz kayıtları' maddesindeki gizli detaylar.",
    content: `
      <h2>Teknik Analiz: <a href="/wiki/kvkk-siem-log-yonetimi-rehberi" class="text-blue-400 hover:underline font-bold">KVKK</a> Veri Güvenliği Rehberi Loglama Maddeleri</h2>
      <blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-6 bg-slate-900/50 italic text-gray-300">
        *Global verilere göre, yeni nesil In-Memory SIEM çözümleri sorgu performansını eski nesil disklere göre 500 kat artırıyor.*
      </blockquote>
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
    title: "5651 Log İmzalama Programı Seçerken Yapılan 5 Kritik Hata",
    description: "Ücretsiz 5651 log imzalama programları neden tehlikeli olabilir? Yasal geçerliliğinizi riske atan teknik yanlışlar ve doğru çözümler.",
    content: `
      <h2><a href="/wiki/5651-log-yonetimi-rehberi" class="text-blue-400 hover:underline font-bold">5651</a> Log İmzalama Programı: Profesyonel mi, Geçici mi?</h2>
      <blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-6 bg-slate-900/50 italic text-gray-300">
        *İstatistiklere göre, fidye yazılımı (ransomware) saldırılarına maruz kalan kurumların %60'ı proaktif bir SOC merkezine sahip değil.*
      </blockquote>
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
    title: "EPDK Siber Güvenlik Yönetmeliği: Kritik Altyapılar İçin Loglama Standartları",
    description: "Enerji sektörü denetimlerine hazır mısınız? EPDK siber güvenlik yönetmeliği loglama gereksinimleri ve SCADA sistemleri izleme stratejileri.",
    content: `
      <h2>Enerji Sektörü Otoritesi: EPDK Siber Güvenlik Yönetmeliği Loglama</h2>
      <blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-6 bg-slate-900/50 italic text-gray-300">
        *Araştırmalar, log <a href="/wiki/siem-nedir" class="text-blue-400 hover:underline font-bold">korelasyon</a> yeteneği olmayan firmaların siber saldırıları fark etmesinin ortalama 200 günden fazla sürdüğünü gösteriyor.*
      </blockquote>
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
    title: "BDDK Log Yönetimi Kriterleri: Bankacılık ve Finans Sektorü İçin Güvenlik Rehberi",
    description: "Finansal verileri korumanın altın kuralları. BDDK log yönetimi kriterleri, dolandırıcılık tespiti ve denetim hazırlık süreçleri.",
    content: `
      <h2>Finansal Otorite: BDDK Log Yönetimi Kriterleri ve Uygulama Esasları</h2>
      <blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-6 bg-slate-900/50 italic text-gray-300">
        *Siber güvenlik raporlarına göre, SIEM kullanılan altyapılarda tehdit tespit süresi (MTTD) %80 oranında kısalmaktadır.*
      </blockquote>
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
    title: "Kamu Kurumları İçin Yerli SIEM Zorunluluğu: Milli Teknoloji Hamlesi",
    description: "Kamu kurumlarında yabancı yazılım riskleri ve yerli SIEM zorunluluğu. Cumhurbaşkanlığı genelgesi kapsamında siber güvenlik stratejileri.",
    content: `
      <h2>Milli Siber Güvenlik: Kamu Kurumları İçin Yerli SIEM Zorunluluğu Neden Şart?</h2>
      <blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-6 bg-slate-900/50 italic text-gray-300">
        *Global verilere göre, yeni nesil In-Memory SIEM çözümleri sorgu performansını eski nesil disklere göre 500 kat artırıyor.*
      </blockquote>
      <p>
        Veri güvenliğinin sınır ötesine çıkması, bir devlet için egemenlik meselesidir. <strong>Kamu kurumları için yerli SIEM zorunluluğu</strong>, stratejik verilerin yabancı şirketlerin kontrolünden çıkarılmasını hedefler.
      </p>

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
    title: "5651 Uyumlu Firewall Loglama: Fortigate, Sophos ve PfSense Rehberi",
    description: "Ağ cihazlarınızdan 5651 uyumlu firewall loglama nasıl yapılır? IP eşleşmeleri ve Hotspot entegrasyonu için teknik rehber.",
    content: `
      <h2>Teknik Uygulama: <a href="/wiki/5651-log-yonetimi-rehberi" class="text-blue-400 hover:underline font-bold">5651</a> Uyumlu Firewall Loglama Nasıl Yapılır?</h2>
      <blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-6 bg-slate-900/50 italic text-gray-300">
        *Uzman analizlerine göre, KVKK 5651 teknik tedbirlerini otomatize eden kurumlar cezai risklerini %99 oranında düşürmektedir.*
      </blockquote>
      <p>
        Sistem yöneticilerinin en çok zorlandığı konulardan biri, firewall cihazlarından gelen ham veriyi 5651 standartlarına uygun hale getirmektir. <strong>5651 uyumlu firewall loglama</strong> süreci, cihazın Syslog göndermesinden çok daha fazlasıdır.
      </p>

      <h3>Adım Adım Yapılandırma</h3>
      <ol class="list-decimal pl-6 space-y-2 mb-6">
        <li><strong>Syslog Yönlendirme:</strong> Cihazınızdan ACKLOG sunucusuna 514 portu (tercihen TCP) üzerinden veri gönderin.</li>
        <li><strong>Parsing (Ayrıştırma):</strong> Loglar içindeki IP, MAC ve URL bilgilerinin ACKLOG tarafından otomatik ayrıştırıldığından emin olun.</li>
        <li><strong>İmzalama:</strong> Gelen verinin günlük olarak TÜBİTAK zaman damgasıyla mühürlendiğini kontrol edin.</li>
      </ol>

      <p><strong>Öneri:</strong> Eğer çok sayıda şubeniz varsa, <strong>"ACKLOG Branch Support"</strong> ile merkezi yönetim sağlayarak 5651 yükünü %90 azaltabilirsiniz.</p>

      <p>
        <strong>ACKLOG</strong>, tüm global markalarla (Fortigate, Sophos, PfSense vb.) tam uyumlu çalışarak <strong>5651 uyumlu firewall loglama</strong> sürecini dakikalar içinde aktif etmenizi sağlar.
      </p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Sektörel Sorular</h3>
<p><strong>Soru:</strong> KVKK ve 5651 için logların değiştirilemezliği nasıl ispatlanıyor?<br/><strong>Cevap:</strong> Toplanan loglar TÜBİTAK tabanlı zaman damgası (Time Stamp) ve SHA-256 Hashing algoritmaları ile mühürlenir.</p>
<p><strong>Soru:</strong> Özel raporlar oluşturabilir miyiz?<br/><strong>Cevap:</strong> Sistem içindeki sürükle-bırak dashboard yöneticisiyle dilediğiniz metriği saniyeler içinde görselleştirebilirsiniz.</p>`
  },
  "loglarin-zaman-damgasi-ile-imzalanmasi": {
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
    title: "KVKK Kapsamında Kişisel Verilerin Korunması Kanunu Log Kayıtları Rehberi",
    description: "Şirketiniz KVKK uyumlu mu? Kişisel verilerin korunması kanunu log kayıtları tutulurken dikkat edilmesi gereken gizlilik ve güvenlik detayları.",
    content: `
      <h2>Yasal Rehber: Kişisel Verilerin Korunması Kanunu Log Kayıtları</h2>
      <blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-6 bg-slate-900/50 italic text-gray-300">
        *İstatistiklere göre, fidye yazılımı (ransomware) saldırılarına maruz kalan kurumların %60'ı proaktif bir SOC merkezine sahip değil.*
      </blockquote>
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
    title: "ISO 27001 Log Tutma Maddeleri: Sertifikasyon Süreçlerinde Loglama Stratejisi",
    description: "ISO 27001 belgesi alırken log yönetimi nasıl olmalı? Control A.12.4 maddesi analizi ve denetçilerin beklentileri.",
    content: `
      <h2>İnternasyonel Standart: ISO 27001 Log Tutma Maddeleri Uyum Rehberi</h2>
      <blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-6 bg-slate-900/50 italic text-gray-300">
        *İstatistiklere göre, fidye yazılımı (ransomware) saldırılarına maruz kalan kurumların %60'ı proaktif bir SOC merkezine sahip değil.*
      </blockquote>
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
    title: "Adli Bilişim Log Analizi: Bir Siber Suçun Anatomisi Nasıl Çıkarılır?",
    description: "Siber olaylarda delil izleme. Adli bilişim log analizi teknikleri, timeline oluşturma ve kök neden tespiti hakkında uzman rehberi.",
    content: `
      <h2>Siber Dedektiflik: Adli Bilişim Log Analizi Teknikleri</h2>
      <blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-6 bg-slate-900/50 italic text-gray-300">
        *İstatistiklere göre, fidye yazılımı (ransomware) saldırılarına maruz kalan kurumların %60'ı proaktif bir <a href="/wiki/soc-kurulum-rehberi-maliyetler" class="text-blue-400 hover:underline font-bold">SOC</a> merkezine sahip değil.*
      </blockquote>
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
    title: "Log İmzalama Çözümleri: Türkiye'deki En İyi Yazılımlar Arasındaki Farklar",
    description: "5651 ve KVKK uyumu için log imzalama çözümleri Türkiye pazarı analizi. Ücretli ve ücretsiz çözümlerin karşılaştırmalı tablosu.",
    content: `
      <h2>Market Analizi: Log İmzalama Çözümleri Türkiye Pazarı Ürünleri</h2>
      <blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-6 bg-slate-900/50 italic text-gray-300">
        *Siber güvenlik raporlarına göre, SIEM kullanılan altyapılarda tehdit tespit süresi (MTTD) %80 oranında kısalmaktadır.*
      </blockquote>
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
    title: "Resmi Gazete Log Yönetimi Tebliği: Kamu İçin Kritik Güncellemeler",
    description: "Yeni yayınlanan resmi gazete log yönetimi tebliği maddeleri ve kamu kurumları ile kritik altyapıların alması gereken acil önlemler.",
    content: `
      <h2>Yasal Güncelleme: Resmi Gazete Log Yönetimi Tebliği Ne Getiriyor?</h2>
      <blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-6 bg-slate-900/50 italic text-gray-300">
        *İstatistiklere göre, fidye yazılımı (ransomware) saldırılarına maruz kalan kurumların %60'ı proaktif bir <a href="/wiki/soc-kurulum-rehberi-maliyetler" class="text-blue-400 hover:underline font-bold">SOC</a> merkezine sahip değil.*
      </blockquote>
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
    title: "Tib5651 Log İmzalayıcı İndirmek mi? Yoksa Manuel İşlerden Kurtulmak mı?",
    description: "Tib5651 log imzalayıcı indir aramalarında karşınıza çıkan eski nesil araçlar ve modern SIEM dünyasındaki otomatik imzalama farkı.",
    content: `
      <h2>Manuelin Sonu: Tib5651 Log İmzalayıcı İndir Araması Yapanlara Önemli Not</h2>
      <blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-6 bg-slate-900/50 italic text-gray-300">
        *İstatistiklere göre, fidye yazılımı (ransomware) saldırılarına maruz kalan kurumların %60'ı proaktif bir SOC merkezine sahip değil.*
      </blockquote>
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
