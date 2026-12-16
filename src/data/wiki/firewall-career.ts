export const firewallCareerArticles = {
  "fortigate-log-raporlama-nasil-yapilir": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "Fortigate Log Raporlama Nasıl Yapılır? Adım Adım Rehber",
    description: "FortiGate loglarını syslog ile SIEM'e gönderme: GUI ve CLI ayarları, kural bazında trafik loglama, 5651 için NAT alanları ve hazır rapor sorguları.",
    content: `
<h2>Fortigate Log Yönetimi: Veriyi Bilgiye Dönüştürün</h2>
<p>Fortigate, dünyada en çok kullanılan firewall cihazlarından biridir. Ancak cihazın kendi üzerindeki (Disk/Memory) log tutma kapasitesi sınırlıdır. Gerçek bir güvenlik analizi için logların harici bir SIEM sistemine aktarılması şarttır.</p>
<h2>FortiGate Logları için Üç Seçenek</h2>
<ul><li><strong>Cihazın kendi diski veya belleği:</strong> Hızlı bakış için uygundur; kapasite modele göre sınırlıdır ve 5651'in iki yıllık saklama süresi için genellikle yetmez.</li><li><strong>FortiAnalyzer:</strong> Fortinet'in kendi log ve raporlama ürünüdür; Fortinet cihazlarına odaklanır.</li><li><strong>Syslog ile SIEM:</strong> FortiGate kayıtlarını Windows, DHCP, switch ve sunucu loglarıyla birlikte analiz etmek ve uzun süre saklamak için kullanılır.</li></ul>
<h2>Adım 1: Syslog Gönderimini Açın</h2>
<ol><li>Arayüzde <strong>Log &amp; Report &gt; Log Settings</strong> sayfasını açın.</li><li><strong>Remote Logging and Archiving</strong> bölümünde <strong>Send logs to syslog</strong> seçeneğini etkinleştirin.</li><li>SIEM sunucusunun IP adresini girip <strong>Apply</strong> ile kaydedin.</li></ol>
<p>Arayüzde yalnızca adres girilir. Port, iletim modu ve biçim gibi ayrıntılar CLI'dan ayarlanır:</p>
<pre><code>config log syslogd setting
    set status enable
    set server "10.10.10.50"
    set port 514
    set mode udp
    set format default
end</code></pre>
<ul><li><strong>mode:</strong> <code>udp</code> varsayılandır. Kayıp istemiyorsanız <code>reliable</code> ile TCP'ye geçin. TCP güvenilir iletim sağlar ama tek başına şifreleme yapmaz; şifreli iletim gerekiyorsa reliable modda <code>enc-algorithm</code> ayarıyla TLS açılabilir.</li><li><strong>format:</strong> <code>default</code> biçimi alanları anahtar=değer olarak gönderir. SIEM'iniz başka bir biçim (ör. CEF) bekliyorsa burada seçilir.</li><li>Birden fazla arayüzü olan cihazlarda logların hangi adresten çıkacağını <code>set source-ip</code> ile sabitleyebilirsiniz.</li></ul>
<p>Hangi log türlerinin gönderileceği filtre ayarlarındadır:</p>
<pre><code>config log syslogd filter
    set severity information
    set forward-traffic enable
    set local-traffic enable
end</code></pre>
<h2>Adım 2: Kurallarda Trafik Loglamayı Açın</h2>
<p>FortiGate'te izin verilen trafiğin kaydedilip kaydedilmeyeceği her firewall kuralında ayrı ayrı belirlenir. Kuralın <strong>Log Allowed Traffic</strong> seçeneği <strong>All Sessions</strong> değilse yalnızca güvenlik olayları kaydedilir; bu durumda 5651 için gereken izinli trafik kayıtları oluşmaz.</p>
<pre><code>config firewall policy
    edit 10
        set logtraffic all
    next
end</code></pre>
<p><code>logtraffic</code> değerleri: <code>all</code> (tüm oturumlar), <code>utm</code> (yalnızca güvenlik olayları), <code>disable</code> (kayıt yok). Engellenen bağlantıları da görmek için varsayılan engelleme (implicit deny) kuralında loglamanın açık olduğundan emin olun; <a href="/wiki/port-tarama-saldirisi-nasil-engellenir">port tarama tespiti</a> bu kayıtlarla yapılır.</p>
<h2>Adım 3: Saatleri Eşitleyin</h2>
<p>FortiGate'te NTP eşitlemesini ve doğru saat dilimini ayarlayın. Firewall, DHCP ve sunucu saatleri farklıysa olaylar birbirine bağlanamaz; 5651 incelemelerinde bu en sık görülen hatalardan biridir.</p>
<h2>Rapor İçin Önemli FortiGate Log Alanları</h2>
<table><thead><tr><th>Alan</th><th>Anlamı</th></tr></thead><tbody><tr><td>srcip / srcport</td><td>Kaynak IP adresi ve port</td></tr><tr><td>dstip / dstport</td><td>Hedef IP adresi ve port</td></tr><tr><td>action</td><td>Bağlantının sonucu: accept, close, deny, timeout vb.</td></tr><tr><td>policyid</td><td>Trafiğin eşleştiği kuralın numarası</td></tr><tr><td>sentbyte / rcvdbyte</td><td>Gönderilen ve alınan bayt miktarı</td></tr><tr><td>transip / transport</td><td>NAT sonrası dışarı çıkılan IP ve port; 5651 incelemesinin kilit alanı</td></tr><tr><td>service / app</td><td>Servis adı ve (uygulama kontrolü açıksa) uygulama</td></tr><tr><td>devname</td><td>Kaydı üreten cihazın adı</td></tr></tbody></table>
<h2>ACKLOG'da Hazır Rapor Sorguları</h2>
<p>ACKLOG, FortiGate'in srcip, dstip ve dstport alanlarını SourceIP, DestinationIP ve DestinationPort olarak ortak adlara çevirir; diğer alanlar FortiGate'teki adlarıyla kalır.</p>
<p>En çok engellenen kaynak IP adresleri ve denedikleri farklı port sayısı:</p><pre><code>devname=* action=deny | agg count, dc(DestinationPort) as Port by SourceIP | sort - count | size 20</code></pre>
<p>Kural bazında oturum sayısı ve trafik hacmi (hangi kural ne kadar kullanılıyor?):</p><pre><code>devname=* action=[accept, close] | agg count, sum(sentbyte) as Gonderilen, sum(rcvdbyte) as Alinan by policyid | sort - count | size 20</code></pre>
<p>5651 sorusu: "Bu gerçek IP ve port, o saatte hangi iç IP'deydi?"</p><pre><code>devname=* transip=203.0.113.10 transport=40312 | table EventTime, SourceIP, SourcePort, DestinationIP, DestinationPort, transip, transport</code></pre>
<p>Bulunan iç IP adresini DHCP kayıtlarıyla eşleştirerek cihazın MAC adresine ulaşabilirsiniz. Ayrıntılar için <a href="/wiki/5651-sayili-kanun-log-tutma-suresi">5651 log saklama süresi</a> sayfasına, cihaz bazlı alan listesi için <a href="/log-kaynagi/fortinet-fortigate-log">FortiGate log kaynağı sayfası</a>'na bakabilirsiniz.</p>
<p><strong>ACKLOG Avantajı:</strong> Fortigate loglarını parse etmek için karmaşık regex kodları yazmanıza gerek yok. ACKLOG, Fortigate loglarını otomatik tanır ve size saniyeler içinde "En çok saldırı yapan IP'ler" veya "Kural bazlı trafik kullanımı" gibi dashboardlar sunar. Manuel raporlarla vakit kaybetmeyin, ACKLOG ile güvende kalın.</p>
<h2>Sıkça Sorulan Sorular</h2>
<p><strong>Soru:</strong> FortiGate syslog hangi portu kullanır?<br/><strong>Cevap:</strong> Varsayılan port 514'tür ve varsayılan iletim modu UDP'dir. Kayıp istemiyorsanız CLI'da set mode reliable komutuyla TCP'ye geçebilirsiniz.</p>
<p><strong>Soru:</strong> FortiGate izin verilen trafiği neden loglamıyor?<br/><strong>Cevap:</strong> Trafik loglaması kural bazındadır. İlgili firewall kuralında Log Allowed Traffic seçeneği All Sessions olmalıdır; CLI karşılığı set logtraffic all komutudur.</p>
<p><strong>Soru:</strong> 5651 için FortiGate loglarında hangi alanlar gerekir?<br/><strong>Cevap:</strong> Kaynak ve hedef IP ile port ve zaman bilgisine ek olarak, NAT kullanılan ağlarda dışarı çıkılan IP ve portu gösteren transip ve transport alanları gerekir. IP–MAC eşleşmesi için DHCP kayıtları da toplanmalıdır.</p>
    `
  },
  "sophos-firewall-loglarini-disari-aktarma": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "Sophos Firewall Loglarını Syslog ile Dışarı Aktarma",
    description: "Sophos XG/XGS Firewall loglarını Syslog ile SIEM'e veya log sunucusuna aktarma adımları, log yönetimi ve depolama önerileri.",
    content: `
<h2>Sophos Güvenlik Denetimi: Loglarınızı Özgür Bırakın</h2>
<p>Sophos firewall cihazları (XG/XGS), ağ trafiğini engelleme konusunda başarılıdır ancak cihaz üzerindeki log saklama süresi yasal gerekliliklerin (5651 sayılı kanunun öngördüğü iki yıl) gerisinde kalabilir. Loglarınızı dışarı aktarmak hem yasal uyum hem de siber olay müdahalesi için hayatidir.</p>
<h2>Adım Adım Syslog Sunucusu Ekleme</h2>
<ol><li>Yönetim arayüzünde <strong>System services &gt; Log settings</strong> sayfasını açın.</li><li><strong>Syslog servers</strong> bölümünde <strong>Add</strong> düğmesine tıklayın.</li><li>Sunucu için bir ad, SIEM sunucusunun IP adresi ve port (varsayılan 514) girin. Sürümünüz destekliyorsa ve SIEM'iniz kabul ediyorsa şifreli (TLS) iletimi seçin.</li><li><strong>Facility</strong> olarak DAEMON, <strong>Severity level</strong> olarak Information seçin.</li><li>Biçim (format) seçeneği varsa SIEM'inizin ayrıştırıcısının beklediği biçimi seçin.</li><li><strong>Save</strong> ile kaydedin. Yeni sunucu, log ayarları tablosuna ayrı bir sütun olarak eklenir.</li><li>Tablodaki bu sütunda gönderilecek log türlerinin kutularını işaretleyin ve <strong>Apply</strong> ile uygulayın.</li></ol>
<p>Son adım sık atlanır: sunucu eklenip log türleri işaretlenmezse SIEM'e hiçbir kayıt gitmez.</p>
<h2>Hangi Log Türleri Gönderilmeli?</h2>
<p>Log türlerinin adları sürüme göre küçük farklar gösterebilir. Öncelik sırası şöyledir:</p>
<table><thead><tr><th>Log türü</th><th>Ne işe yarar?</th></tr></thead><tbody><tr><td>Firewall (güvenlik kuralları)</td><td>İzin verilen ve engellenen bağlantılar. 5651 ve olay incelemesinin temelidir.</td></tr><tr><td>IPS</td><td>Saldırı imzası eşleşmeleri ve engellenen saldırılar.</td></tr><tr><td>Web filtreleme ve uygulama kontrolü</td><td>Ziyaret edilen veya engellenen siteler ve uygulamalar.</td></tr><tr><td>ATP</td><td>Bilinen kötü amaçlı adreslere yapılan bağlantılar; ele geçirilmiş bir cihazın erken işareti.</td></tr><tr><td>Olay kayıtları (yönetici, kimlik doğrulama, sistem)</td><td>VPN ve yönetici girişleri, yapılandırma değişiklikleri.</td></tr></tbody></table>
<h2>Kurallarda Loglamayı Açmayı Unutmayın</h2>
<p>Sophos Firewall'da her kuralın ayrı bir <strong>Log firewall traffic</strong> seçeneği vardır. Bu seçenek kapalı olan kuralların izin verdiği trafik kaydedilmez. İnternete çıkan trafiği taşıyan tüm kurallarda açık olmalıdır; aksi halde syslog ayarı doğru olsa bile 5651 için gereken kayıtlar oluşmaz.</p>
<h2>Gönderimi Doğrulama</h2>
<ul><li>SIEM sunucusunun 514 portunu dinlediğini ve aradaki ağ cihazlarının bu trafiğe izin verdiğini kontrol edin.</li><li>Sophos'un kendi log görüntüleyicisinde gördüğünüz bir bağlantının birkaç saniye içinde SIEM'de de görünüp görünmediğine bakın.</li><li>Saat dilimini ve NTP ayarlarını firewall, DHCP sunucusu ve SIEM arasında eşitleyin.</li></ul>
<h2>5651 İçin Ek Kayıtlar</h2>
<p>Firewall logu tek başına 5651 için yeterli değildir. İç IP adresini cihaza bağlamak için DHCP kayıtları, birden fazla kullanıcının aynı dış IP'yi paylaştığı ağlarda NAT sonrası port bilgisi de gerekir. Ayrıntılar için <a href="/wiki/5651-sayili-kanun-log-tutma-suresi">5651 log saklama süresi</a> sayfasına bakabilirsiniz.</p>
<p><strong>Neden ACKLOG?</strong> Sophos logları oldukça detaylıdır ve okunması zordur. ACKLOG Sophos Parser sayesinde, bu karmaşık verileri "İnsan gözüyle okunabilir" grafiklere dönüştürebilirsiniz. Sophos üzerindeki loglar silinse dahi, ACKLOG 2 yıl boyunca bu kayıtları sizin için saklar.</p>
<h2>Sıkça Sorulan Sorular</h2>
<p><strong>Soru:</strong> Sophos Firewall syslog hangi portu kullanır?<br/><strong>Cevap:</strong> Varsayılan syslog portu 514'tür. Sunucuyu eklerken farklı bir port tanımlayabilirsiniz; SIEM tarafında aynı portun dinlendiğinden emin olun.</p>
<p><strong>Soru:</strong> Syslog sunucusunu ekledim ama log gelmiyor, neden?<br/><strong>Cevap:</strong> En sık neden, log ayarları tablosunda yeni sunucunun sütununda log türlerinin işaretlenmemiş olmasıdır. Ayrıca firewall kurallarında Log firewall traffic seçeneğinin açık olduğunu ve iki cihaz arasındaki ağın 514 portuna izin verdiğini kontrol edin.</p>
    `
  },
  "palo-alto-trafik-analizi-rehberi": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "Palo Alto Trafik Analizi: Ağdaki Görünmez Tehditleri Yakalayın",
    description: "Palo Alto Networks firewall logları üzerinden uygulama ve kullanıcı bazlı trafik analizi teknikleri.",
    content: `
      <h2>Palo Alto Log Analitiği: Uygulama Katmanında Görünürlük</h2>
      <p>Palo Alto'nun en güçlü özelliği olan App-ID (Uygulama Tanıma), ağınızda hangi uygulamanın (Tor, BitTorrent, SSH vb.) ne kadar trafik tükettiğini söyler. Ancak bu veriyi bir SIEM ile korele etmezseniz, sadece geçmiş trafikte kaybolursunuz.</p>
      
      <h3>Palo Alto Log Analiz Kriterleri</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6">
        <li><strong>Traffic Logs:</strong> Session bitiş nedenleri (End Reason) analizi.</li>
        <li><strong>Threat Logs:</strong> IPS ve Antivirüs imzalarının detaylı incelemesi.</li>
        <li><strong>URL Filtering:</strong> Personelin girdiği web sitelerinin kategori bazlı raporlanması.</li>
      </ul>

      <p><strong>ACKLOG Entegrasyonu:</strong> Palo Alto'nun ürettiği devasa log verisini ACKLOG ile saniyeler içinde süzebilirsiniz. "Olağandışı bir porttan veri kaçıran bir uygulama var mı?" sorusuna ACKLOG ile anında yanıt alın. Manuel analizlerle vakit kaybetmeyin, Palo Alto'nun gücünü ACKLOG ile tam kapasite kullanın.</p>
    `
  },
  "firewall-kural-yonetimi-optimizasyonu": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "Firewall Kural Yönetimi Optimizasyonu ve Güvenlik Sıkılaştırma",
    description: "Karmaşık firewall kurallarını nasıl temizlersiniz? Kullanılmayan kuralları tespit etme ve performans artırma.",
    content: `
      <h2>Firewall Performansı: Kurallarınızı Sadeleştirin</h2>
      <p>Yıllar içinde biriken "Any-Any" kuralları veya artık kapalı olan sunucular için açılmış portlar, firewall cihazınızı yorar ve güvenlik açığı oluşturur. Kural optimizasyonu, hem güvenliğiniz hem de cihaz performansınız için kritiktir.</p>
      
      <h3>Optimizasyon Adımları</h3>
      <ol class="list-decimal pl-6 space-y-2 mb-6">
        <li><strong>Shadow Rules:</strong> Birbirini kapsayan kuralları bulun (Daha üstteki kural alttakini geçersiz kılıyorsa susturun).</li>
        <li><strong>Unused Rules:</strong> Son 30-90 gündür hiç hit (vuruş) almamış kuralları pasife çekin.</li>
        <li><strong>Specific Rules:</strong> Geniş IP aralıkları yerine sadece gerekli IP'leri tanımlayın.</li>
      </ol>

      <p><strong>ACKLOG Kural Analisti:</strong> Hangi kuralın ne kadar kullanıldığını (Rule Hit Count) ACKLOG dashboardları üzerinden takip edin. Kullanılmayan kuralları ACKLOG size otomatik raporlar, böylece güvenlik duvarınız her zaman temiz ve hızlı kalır. Manuel incelemelerle vakit kaybetmeyin.</p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Sektörel Sorular</h3>
<p><strong>Soru:</strong> KVKK ve <a href="/wiki/5651-log-yonetimi-rehberi" class="text-blue-400 hover:underline font-bold">5651</a> için logların değiştirilemezliği nasıl ispatlanıyor?<br/><strong>Cevap:</strong> Toplanan loglar TÜBİTAK tabanlı zaman damgası (Time Stamp) ve SHA-256 Hashing algoritmaları ile mühürlenir.</p>
<p><strong>Soru:</strong> Özel raporlar oluşturabilir miyiz?<br/><strong>Cevap:</strong> Sistem içindeki sürükle-bırak dashboard yöneticisiyle dilediğiniz metriği saniyeler içinde görselleştirebilirsiniz.</p>`
  },
  "agdaki-supheli-trafik-nasil-tespit-edilir": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "Ağdaki Şüpheli Trafik Nasıl Tespit Edilir? Anomali Avcılığı",
    description: "Olağandışı ağ hareketlerini yakalama, Beaconing tespiti ve veri sızıntısı (Exfiltration) belirtileri.",
    content: `
      <h2>Siber Avcılık: Ağınızdaki Sessiz Düşmanı Bulun</h2>
      <p>Saldırganlar içeri sızdıktan sonra genellikle sessiz kalır ve yavaşça veri çalarlar. "Şüpheli trafik" tespiti, bu sessiz sızıntıları yakalamanın tek yoludur.</p>
      
      <h3>Tespit Edilmesi Gereken Belirtiler</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6 text-muted-foreground">
        <li><strong>Beaconing:</strong> Bir sunucunun dışarıdaki bir IP'ye düzenli aralıklarla (örn: her 5 dakikada bir) küçük veri paketleri göndermesi.</li>
        <li><strong>Data Exfiltration:</strong> Mesai saatleri dışında sunuculardan dışarıya doğru yoğun GB transferi.</li>
        <li><strong>Tor/VPN Kullanımı:</strong> İç ağdan Tor ağına veya bilinmeyen VPN sunucularına bağlantı isteği.</li>
      </ul>

      <p><strong>ACKLOG Network Monitoring:</strong> Ağınızdaki her paketi analiz eden ACKLOG, "Normal olanın dışına çıkan her hareketi" anında raporlar. Manuel trafik takibi imkansızdır, ACKLOG ile gece uyurken bile ağınızı koruma altında tutun.</p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Sıkça Sorulan Sorular</h3>
<p><strong>Soru:</strong> Kurulum süreci ne kadar zaman alır?<br/><strong>Cevap:</strong> Geleneksel sistemlerin aksine yeni nesil mimarilerde temel kurulum ve ilk log akışı aynı gün içinde tamamlanmaktadır.</p>
<p><strong>Soru:</strong> Her kaynaktan log alabiliyor musunuz?<br/><strong>Cevap:</strong> Evet, Firewall, Switch, Windows/Linux sunucular ve özel yazılımlardan Syslog, WMI veya Agent ile log toplanabilmektedir.</p>`
  },
  "vpn-baglanti-kayitlari-izleme": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "VPN Bağlantı Kayıtları İzleme ve Güvenlik Analizi",
    description: "Uzaktan erişim yapan kullanıcıların login saatleri, IP adresleri ve yaptıkları işlemlerin takibi.",
    content: `
      <h2>Remote Work Güvenliği: VPN Login Denetimi</h2>
      <p>VPN bağlantıları, kurum ağınıza dışarıdan açılan resmi tünellerdir. Bu tünellerin kimler tarafından ve nereden kullanıldığını izlemiyorsanız, kapıların anahtarını sokağa bırakmışsınız demektir.</p>
      
      <h3>İzleme Kriterleri</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6">
        <li><strong>Coğrafi IP (Geo-IP):</strong> Personeliniz Türkiye'deyken, onun hesabıyla Rusya'dan login olunması.</li>
        <li><strong>MFA Durumu:</strong> İki faktörlü doğrulamanın bypass edilip edilmediği.</li>
        <li><strong>Oturum Süreleri:</strong> 48 saatten uzun süren şüpheli admin oturumları.</li>
      </ul>

      <p><strong>ACKLOG Geo-Tracking:</strong> Tüm VPN bağlantılarını canlı bir dünya haritası üzerinde izleyin. Olağandışı bir ülkeden giriş yapıldığında ACKLOG sizi SMS ile uyarsın. Manuel log okumakla veri kaçırmayın, ACKLOG ile tünellerinizi zırhlayın.</p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Sektörel Sorular</h3>
<p><strong>Soru:</strong> KVKK ve <a href="/wiki/5651-log-yonetimi-rehberi" class="text-blue-400 hover:underline font-bold">5651</a> için logların değiştirilemezliği nasıl ispatlanıyor?<br/><strong>Cevap:</strong> Toplanan loglar TÜBİTAK tabanlı zaman damgası (Time Stamp) ve SHA-256 Hashing algoritmaları ile mühürlenir.</p>
<p><strong>Soru:</strong> Özel raporlar oluşturabilir miyiz?<br/><strong>Cevap:</strong> Sistem içindeki sürükle-bırak dashboard yöneticisiyle dilediğiniz metriği saniyeler içinde görselleştirebilirsiniz.</p>`
  },
  "port-tarama-saldirisi-nasil-engellenir": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "Port Tarama (Port Scanning) Saldırısı Nasıl Engellenir?",
    description: "Port tarama nedir, firewall loglarında nasıl görünür? Dikey ve yatay taramayı ayırt etme, tarama korumaları ve SIEM sorgularıyla tespit.",
    content: `
<h2>Keşif Saldırıları: Port Tarama Belirtileri</h2>
<p>Bir saldırgan, ağınızdaki açıkları bulmadan önce mutlaka "kapıları tıklatır". Peş peşe birçok porta (SSH, RDP, SQL vb.) yapılan bağlantı denemeleri bir port tarama saldırısıdır. Amaç, hangi servislerin açık olduğunu ve hangilerinin saldırıya uygun olduğunu bulmaktır.</p>
<h2>Port Tarama Türleri</h2>
<ul><li><strong>Dikey tarama:</strong> Tek bir hedefte çok sayıda port denenir. Saldırgan o sunucuda hangi servislerin çalıştığını öğrenmek ister.</li><li><strong>Yatay tarama:</strong> Çok sayıda hedefte aynı port denenir (ör. 3389 RDP veya 445 SMB). Belirli bir servisi çalıştıran tüm makineleri bulmayı amaçlar; otomatik saldırı araçlarının ve solucanların tipik davranışıdır.</li><li><strong>Yönteme göre:</strong> SYN (yarı açık) tarama bağlantıyı tamamlamaz, TCP connect taraması tamamlar, UDP taraması yanıt gelmeyen portları da raporlar. Hepsi firewall loglarında kısa sürede çok sayıda reddedilmiş ya da yanıtsız bağlantı olarak görünür.</li></ul>
<h2>Loglarda Nasıl Görünür?</h2>
<p>Tipik iz, aynı kaynak IP adresinden kısa süre içinde çok sayıda farklı porta veya hedefe giden ve büyük kısmı engellenen (deny) bağlantılardır. İnternete açık her IP adresi gün içinde defalarca taranır. Bu yüzden asıl dikkat edilmesi gereken, taramanın ardından açık bulunan bir porta aynı kaynaktan gelen başarılı bağlantılar ve oturum açma denemeleridir (<a href="/event-id/4625-basarisiz-oturum-acma">Event ID 4625</a>).</p>
<h2>Port Tarama Önlenebilir mi?</h2>
<p>İnternete açık bir IP adresinin taranmasını tamamen önlemek mümkün değildir. Yapılabilecek olan, taramanın bulabileceklerini azaltmak ve tarayan kaynağı hızla engellemektir:</p>
<ul><li><strong>Açık port sayısını azaltın:</strong> RDP, SMB, veritabanı ve yönetim arayüzlerini doğrudan internete açmayın; VPN arkasına alın.</li><li><strong>IPS ve tarama korumaları:</strong> Firewall üzerinde "Port Scan Detection" özelliğini aktif edin. Örneğin FortiGate'te DoS politikalarındaki tcp_port_scan ve udp_scan eşikleri ile IPS profilleri taramaları tespit edip engelleyebilir; diğer üreticilerde de benzer özellikler bulunur.</li><li><strong>Rate Limiting:</strong> Aynı IP'den gelen saniyelik paket ve yeni bağlantı sayısını sınırlayın.</li><li><strong>Coğrafi kısıtlama:</strong> Hizmetiniz yalnızca yurt içine açıksa yönetim arayüzlerine yurt dışından erişimi kapatın.</li><li><strong>Honey Ports:</strong> Kullanılmayan bir portu açık gösterip (yem), o porta dokunan IP'yi anında engelleyin. Gerçek kullanıcıların bu porta bağlanması için hiçbir neden olmadığından yanlış alarm oranı düşüktür.</li><li><strong>Kendi saldırı yüzeyinizi bilin:</strong> Kendi IP bloklarınızı düzenli olarak dışarıdan tarayın ve hangi portların açık göründüğünü kayıt altına alın.</li></ul>
<h2>ACKLOG'da Tespit Sorguları</h2>
<p>Bu sorgular için firewall'da engellenen trafiğin loglanması gerekir. FortiGate için ayarlar <a href="/wiki/fortigate-log-raporlama-nasil-yapilir">FortiGate log raporlama rehberinde</a> anlatılıyor.</p>
<p>Dikey tarama: 50'den fazla farklı porta engellenen bağlantı gönderen kaynaklar.</p><pre><code>action=deny | agg count, dc(DestinationPort) as Port, dc(DestinationIP) as Hedef by SourceIP | where Port &gt; 50 | sort - Port</code></pre>
<p>Yatay tarama: Aynı porttan 20'den fazla farklı hedefe ulaşmaya çalışan kaynaklar.</p><pre><code>action=deny DestinationPort=[22, 3389, 445, 1433] | agg dc(DestinationIP) as Hedef by SourceIP, DestinationPort | where Hedef &gt; 20 | sort - Hedef</code></pre>
<p>İç ağdan gelen bir tarama, dışarıdan gelenden daha ciddidir: ele geçirilmiş bir makinenin ağda yayılmaya hazırlandığını gösterebilir. Böyle bir bulguda <a href="/wiki/siber-olay-mudahale-plani-ornegi">siber olay müdahale planı</a> devreye alınmalıdır.</p>
<p><strong>ACKLOG Defans:</strong> Port tarama başladığı anda ACKLOG bunu saniyeler içinde teşhis eder ve Firewall'a "Bu IP'yi tamamen blokla" komutunu gönderir. Manuel kontrollerle sızma girişimlerini göremezsiniz, ACKLOG ile kalkanınızı otomatiğe bağlayın.</p>
<h2>Sıkça Sorulan Sorular</h2>
<p><strong>Soru:</strong> Port tarama nasıl tespit edilir?<br/><strong>Cevap:</strong> Firewall loglarında aynı kaynak IP adresinden kısa sürede çok sayıda farklı porta (dikey tarama) veya çok sayıda farklı hedefe aynı porta (yatay tarama) giden, çoğu engellenmiş bağlantılar port taramasına işaret eder.</p>
<p><strong>Soru:</strong> Port taramayı tamamen engelleyebilir miyim?<br/><strong>Cevap:</strong> İnternete açık bir adresin taranmasını tamamen önlemek mümkün değildir. Açık port sayısını azaltmak, IPS ve tarama korumalarını açmak ve tarayan kaynakları hızla engellemek riski önemli ölçüde azaltır.</p>
    `
  },
  "ddos-saldirisi-tespiti-ve-onleme": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "DDOS Saldırısı Tespiti ve Önleme Yöntemleri Rehberi",
    description: "Sistemlerinizi erişilemez kılan DDOS ataklarını nasıl fark edersiniz? Trafik analizi ve koruma.",
    content: `
      <h2>Kapasite Zorlama: DDOS Ataklarını Durdurun</h2>
      <p>DDOS (Distributed Denial of Service) saldırıları, sunucularınızı aşırı istek (request) yağmuruna tutarak hizmet veremez hale getirir. Bu saldırılar başladığında bant genişliğinizin veya CPU'nuzun neden %100 olduğunu anlamak için saniyeleriniz vardır.</p>
      
      <h3>Tespit Yöntemleri</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6 text-muted-foreground">
        <li><strong>TCP Connect Flood:</strong> Peş peşe gelen yarım kalmış TCP bağlantıları.</li>
        <li><strong>UDP Flood:</strong> Anormal UDP trafik artışı.</li>
        <li><strong>Sıra Dışı Ülke Trafiği:</strong> Müşteri portföyünüz dışındaki ülkelerden gelen yoğun istekler.</li>
      </ul>

      <p><strong>ACKLOG Monitoring:</strong> Trafik grafiğinizdeki "Ani Dikleşmeleri" (Spikes) ACKLOG anında yakalar. DDOS saldırıları sırasında hangi IP gruplarının hedef olduğunu ACKLOG dashboard üzerinden canlı izleyebilir ve müdahale edebilirsiniz. Manuel kontrollerle sistemin geri gelmesini beklemek yerine ACKLOG ile proaktif olun.</p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Sektörel Sorular</h3>
<p><strong>Soru:</strong> KVKK ve 5651 için logların değiştirilemezliği nasıl ispatlanıyor?<br/><strong>Cevap:</strong> Toplanan loglar TÜBİTAK tabanlı zaman damgası (Time Stamp) ve SHA-256 Hashing algoritmaları ile mühürlenir.</p>
<p><strong>Soru:</strong> Özel raporlar oluşturabilir miyiz?<br/><strong>Cevap:</strong> Sistem içindeki sürükle-bırak dashboard yöneticisiyle dilediğiniz metriği saniyeler içinde görselleştirebilirsiniz.</p>`
  },
  "layer-7-firewall-kurallari-ve-guvenlik": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "Layer 7 Firewall Kuralları: Uygulama Katmanında Tam Hakimiyet",
    description: "Port bazlı engelleme artık yetmiyor. Uygulama katmanında (L7) kural yazma ve analiz.",
    content: `
      <h2>Yeni Nesil Filtreleme: Layer 7 Kuralları</h2>
      <p>Artık saldırganlar 80 ve 443 gibi standart portları kullanarak kendilerini gizliyorlar. Klasik bir firewall "Bu trafik 443'ten geliyor, geçsin" der. Ancak Layer 7 firewall "Bu trafik 443'ten geliyor ama içindeki veri bir SQL Injection saldırısı!" diyerek engeller.</p>
      
      <h3>L7 Avantajları</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6">
        <li>Uygulama bazlı engelleme (örn: Facebook'a izin ver ama Facebook oyunlarını engelle).</li>
        <li>Kullanıcı bazlı trafik kotası tanımlama.</li>
        <li>Zararlı dosya indirme girişimlerini (sandbox entegrasyonu ile) durdurma.</li>
      </ul>

      <p><strong>ACKLOG Görünürlüğü:</strong> L7 firewall logları çok karmaşıktır. ACKLOG bu logları parse ederek size "Ağımda en çok hangi uygulama kullanılıyor?", "Hangi kullanıcılar riskli sitelere erişiyor?" gibi hayati raporlar sunar. Manuel kontrollerle trafiği göremezsiniz, ACKLOG ile mikro seviyede görünürlük kazanın.</p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Operasyonel SSS</h3>
<p><strong>Soru:</strong> SIEM yönetimi için ayrı bir ekip kurmak şart mı?<br/><strong>Cevap:</strong> Hem in-house yönetebilir hem de MSSP (Yönetilen Hizmetler) modeliyle 7/24 Siber Tehdit Merkezi (SOC) desteği alabilirsiniz.</p>
<p><strong>Soru:</strong> EPS lisanslamanın dezavantajı nedir?<br/><strong>Cevap:</strong> EPS bazlı modellerde kurumunuz büyüdükçe faturanız da büyür; sınırsız EPS destekleyen çözümler daha uzun vadeli ROI sunar.</p>`
  },
  "ic-ag-trafigi-izleme-ve-internal-monitoring": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "İç Ağ Trafiği İzleme (Internal Monitoring) Neden Kritik?",
    description: "Sadece internet trafiğini izlemek yetmez! Yasal 5651 ve siber güvenlik için iç ağ takibi.",
    content: `
      <h2>Kör Nokta: İç Ağ Trafiği Neden Önemli?</h2>
      <p>Çoğu şirket sadece Firewall üzerinden internete giden trafiği izler. Oysa bir saldırgan içeri girdiğinde "Yanal Hareket" (Lateral Movement) yaparak sunucudan sunucuya (Dahili trafik) yayılır. Firewall bu trafiği çoğu zaman görmez.</p>
      
      <h3>Dahili İzleme Teknikleri</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6">
        <li><strong>East-West Traffic Analysis:</strong> Sunucular arası veri akışının takibi.</li>
        <li><strong>DHCP/MAC Takibi:</strong> Ağa takılan yeni ve yabancı cihazları anında bulma.</li>
        <li><strong>Netflow/Sflow:</strong> Switchlerden gelen trafik verilerini toplama.</li>
      </ul>

      <p><strong>ACKLOG Inner Watch:</strong> ACKLOG, ağınızdaki switch ve sunucu loglarını birleştirerek siber bir röntgen çeker. "Neden muhasebe bilgisayarı IT sunucusuna bağlanmaya çalışıyor?" sorusunun yanıtı ACKLOG'dur. Manuel kontrollerle içerideki köstebekleri bulamazsınız, ACKLOG ile tam hakimiyet sağlayın.</p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Sıkça Sorulan Sorular</h3>
<p><strong>Soru:</strong> Kurulum süreci ne kadar zaman alır?<br/><strong>Cevap:</strong> Geleneksel sistemlerin aksine yeni nesil mimarilerde temel kurulum ve ilk log akışı aynı gün içinde tamamlanmaktadır.</p>
<p><strong>Soru:</strong> Her kaynaktan log alabiliyor musunuz?<br/><strong>Cevap:</strong> Evet, Firewall, Switch, Windows/Linux sunucular ve özel yazılımlardan Syslog, WMI veya Agent ile log toplanabilmektedir.</p>`
  },
  "bant-genisligi-kullanimi-raporlama": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "Bant Genişliği Kullanımı Raporlama ve Darboğaz Analizi",
    description: "İnternetim neden yavaş? Bant genişliğini sömüren uygulamaları ve kullanıcıları bulun.",
    content: `
      <h2>İnternet Performansı: Kim Bu Bant Genişliğini Sömürüyor?</h2>
      <p>Şirket internetinde yaşanan yavaşlıklar sadece iş kaybı değil, aynı zamanda siber bir riskin (veri çıkışı) de habercisi olabilir. "İnternet yavaş" şikayetini "X kullanıcısı şu an dosya yüklüyor" verisine dönüştürmelisiniz.</p>
      
      <h3>Rapor Detayları</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6 text-muted-foreground">
        <li><strong>En Çok Bant Genişliği Tüketen 10 Kullanıcı.</strong></li>
        <li><strong>En Çok Kasa Tüketen Uygulamalar (Video streaming, Backup vb.).</strong></li>
        <li><strong>Mesai Dışı Beklenmedik Trafik Artışları.</strong></li>
      </ul>

      <p><strong>ACKLOG Performance Monitoring:</strong> Bant genişliği kullanımını anlık grafiklerle izleyin. ACKLOG, darboğazın kaynağını saniyeler içinde size söyler ve otomatik raporlar oluşturur. Manuel olarak firewall ekranına bakmakla vakit kaybetmeyin, ACKLOG ile hızı yönetin.</p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Sıkça Sorulan Sorular</h3>
<p><strong>Soru:</strong> Kurulum süreci ne kadar zaman alır?<br/><strong>Cevap:</strong> Geleneksel sistemlerin aksine yeni nesil mimarilerde temel kurulum ve ilk log akışı aynı gün içinde tamamlanmaktadır.</p>
<p><strong>Soru:</strong> Her kaynaktan log alabiliyor musunuz?<br/><strong>Cevap:</strong> Evet, Firewall, Switch, Windows/Linux sunucular ve özel yazılımlardan Syslog, WMI veya Agent ile log toplanabilmektedir.</p>`
  },
  "hangi-kullanici-hangi-siteye-girmis": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "Hangi Kullanıcı Hangi Siteye Girmiş? Web Erişim Takibi",
    description: "Şirket içi web trafiği denetimi, yasal sorumluluklar ve verimlilik analizi.",
    content: `
      <h2>Web Denetimi: Kim Nerede Geziyor?</h2>
      <p><a href="/wiki/5651-log-yonetimi-rehberi" class="text-blue-400 hover:underline font-bold">5651</a> sayılı kanun gereği, şirket internetini kullanan her bireyin girdiği sitelerin kaydı tutulmalıdır. Bu sadece verimlilik değil, yasal bir "Zırh"tır. Bir çalışan sizin IP'niz üzerinden suç işlerse, faili ispat etmek BT yöneticisinin görevidir.</p>
      
      <h3>Analiz Yöntemleri</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6">
        <li><strong>URL Filtering Logları:</strong> Domain bazlı erişimlerin listelenmesi.</li>
        <li><strong>Kategori Bazlı Raporlama:</strong> Kumar, Sosyal Medya veya Zararlı Siteler gibi gruplar.</li>
        <li><strong>Arama Terimleri:</strong> Google üzerinde yapılan aramaların (HTTP/S izin verirse) analizi.</li>
      </ul>

      <p><strong>ACKLOG Web Access Analizörü:</strong> Tüm web trafiğini kullanıcı bazlı olarak raporlayın. "Şu kullanıcı bugün 4 saatini video sitelerinde harcamış" veya "Zararlı siteye erişim denemesi yapmış" alarmlarını ACKLOG ile alın. Manuel kontroller yasal geçerlilik sağlamaz, ACKLOG ile imzalı log tutun.</p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Sektörel Sorular</h3>
<p><strong>Soru:</strong> KVKK ve 5651 için logların değiştirilemezliği nasıl ispatlanıyor?<br/><strong>Cevap:</strong> Toplanan loglar TÜBİTAK tabanlı zaman damgası (Time Stamp) ve SHA-256 Hashing algoritmaları ile mühürlenir.</p>
<p><strong>Soru:</strong> Özel raporlar oluşturabilir miyiz?<br/><strong>Cevap:</strong> Sistem içindeki sürükle-bırak dashboard yöneticisiyle dilediğiniz metriği saniyeler içinde görselleştirebilirsiniz.</p>`
  },
  "wi-fi-misafir-kullanici-loglama-cozumleri": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "Wi-Fi Misafir Kullanıcı Loglama Çözümleri (Hotspot Güvenliği)",
    description: "Ziyaretçilerinize internet sunarken yasal risk almayın. SMS onaylı Hotspot ve loglama.",
    content: `
      <h2>Misafir Ağı: Risk Mi, Hizmet Mi?</h2>
      <p>Şirketinize gelen misafirlere Wi-Fi şifresini doğrudan paylaşmak siber bir intihardır. Misafirin kendi bilgisayarındaki bir virüs tüm ağınıza yayılabilir veya misafir sizin internetinizden suç işleyebilir.</p>
      
      <h3>Güvenli Wi-Fi Şartları</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6 text-muted-foreground">
        <li><strong>SMS Onaylı Giriş (Hotspot):</strong> Kullanıcının telefon numarasını doğrulaması. Kamuya açık alanlarda internet veriyorsanız yönetmelik kullanıcıları kısa mesaj ve benzeri yöntemlerle tanımlamanızı ister.</li>
        <li><strong>Trafik Izolasyonu:</strong> Misafir ağının şirket ağından (VLAN ile) tamamen ayrılması.</li>
        <li><strong>Erişim Kaydı:</strong> <a href="/wiki/5651-log-yonetimi-rehberi" class="text-blue-400 hover:underline font-bold">5651</a> kapsamında misafire verilen iç IP adresi ve kullanım zamanı, cihazın MAC adresi, bağlandığı hedef IP adresi ve NAT yapılıyorsa gerçek IP ve port bilgisi; elektronik ortamda, kendi sisteminizde iki yıl.</li>
      </ul>
      <p>Misafirine belli bir yerde belli bir süre internet veren herkes toplu kullanım sağlayıcı tanımına girer; tanımda ücret, sektör ya da işletme büyüklüğü şartı yoktur. Kayıtların bütünlüğünü her gün kanıtlama şartı ise yönetmelikte ticari amaçlı toplu kullanım sağlayıcılar (internet salonu ve benzeri) için yazılıdır.</p>

      <p><strong>ACKLOG Hotspot Entegrasyonu:</strong> ACKLOG; hotspot, DHCP ve firewall loglarını kaynak ve biçim ne olursa olsun toplar, log dosyalarını kendi imzasıyla imzalar ve SHA-256 hash değerini hesaplar. TÜBİTAK Kamu SM zaman damgası isteğe bağlıdır. Saklama süresini iki yıla göre siz ayarlarsınız; bir kaynaktan log gelmezse ACKLOG alarm üretir.</p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Operasyonel SSS</h3>
<p><strong>Soru:</strong> SIEM yönetimi için ayrı bir ekip kurmak şart mı?<br/><strong>Cevap:</strong> Hem in-house yönetebilir hem de MSSP (Yönetilen Hizmetler) modeliyle 7/24 Siber Tehdit Merkezi (SOC) desteği alabilirsiniz.</p>
<p><strong>Soru:</strong> EPS lisanslamanın dezavantajı nedir?<br/><strong>Cevap:</strong> EPS bazlı modellerde kurumunuz büyüdükçe faturanız da büyür; sınırsız EPS destekleyen çözümler daha uzun vadeli ROI sunar.</p>`
  },
  "ip-tabanli-engelleme-listeleri-blacklist": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "IP Tabanlı Engelleme Listeleri (Blacklist) ve SIEM Kullanımı",
    description: "Tehdit istihbaratı ile ağınıza yaklaşan bilinen zararlı IP'leri otomatik durdurun.",
    content: `
      <h2>Otomatik Savunma: Kara Listelerin (Blacklist) Gücü</h2>
      <p>Dünya üzerinde milyonlarca "Zararlı" olduğu bilinen IP adresi vardır (Botnetler, C&C merkezleri vb.). Bu IP'leri tek tek elle Firewall'a girmek imkansızdır. Savunma, dinamik ve güncel olmalıdır.</p>
      
      <h3>Tehdit İstihbaratı Entegrasyonu</h3>
      <p>Güvenilir kaynaklardan (AbuseIPDB, AlienVault vb.) gelen "Zararlı IP Listelerini" firewall cihazınıza otomatik beslemelisiniz.</p>

      <p><strong>ACKLOG Threat Intel:</strong> ACKLOG, siber dünyadaki güncel kara listeleri anlık çeker ve ağınıza bu IP'lerden bir istek geldiğinde Firewall'a "Şu IP'yi blokla" emri gönderir. Manuel kontrollerle siber hıza yetişemezsiniz, ACKLOG ile otonom savunmaya geçin.</p>
    `
  },
  "firewall-log-boyutu-kucultme-teknikleri": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "Firewall Log Boyutu Küçültme ve Disk Alanı Kazanma Teknikleri",
    description: "Deha log verileri altında ezilmekten kurtulun! Gürültü azaltma (Noise reduction) yöntemleri.",
    content: `
      <h2>Veri Yönetimi: Gereksiz Loglardan Kurtulun</h2>
      <p>Firewall cihazları saniyede binlerce "İzin Verildi" (Allowed) logu üretir. Bu durum disk alanınızı hızla bitirir ve asıl önemli olan saldırı loglarının (Denied) aralarda kaybolmasına neden olur.</p>
      
      <h3>Gürültü Azaltma Stratejileri</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6">
        <li><strong>Sadece Önemli Logları Tutun:</strong> Denied ve Warning seviyesindeki loglara öncelik verin.</li>
        <li><strong>Broadcast/Multicast Filtreleme:</strong> Ağ gürültülerini SIEM'e göndermeyin.</li>
        <li><strong>Sıkıştırma (Compression):</strong> Logları ham halde değil, sıkıştırarak saklayın.</li>
      </ul>

      <p><strong>ACKLOG Noise Reduction:</strong> ACKLOG'un akıllı filtreleme motoru, gereksiz logları %80 oranında süzerek size sadece "Değerli Bilgiyi" sunar. Bu da daha az disk maliyeti ve daha hızlı analiz demektir. Manuel ayarlar yerine ACKLOG'un otomasyonunu kullanarak sistemlerinizi yormayın.</p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Operasyonel SSS</h3>
<p><strong>Soru:</strong> SIEM yönetimi için ayrı bir ekip kurmak şart mı?<br/><strong>Cevap:</strong> Hem in-house yönetebilir hem de MSSP (Yönetilen Hizmetler) modeliyle 7/24 Siber Tehdit Merkezi (SOC) desteği alabilirsiniz.</p>
<p><strong>Soru:</strong> EPS lisanslamanın dezavantajı nedir?<br/><strong>Cevap:</strong> EPS bazlı modellerde kurumunuz büyüdükçe faturanız da büyür; sınırsız EPS destekleyen çözümler daha uzun vadeli ROI sunar.</p>`
  },
  "siber-guvenlik-uzmani-maaslari-2026": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "Siber Güvenlik Uzmanı Maaşları 2026: Junior, Mid, Senior",
    description: "2026'da Türkiye'de siber güvenlik uzmanı ve SOC analisti maaşları: Junior, Mid ve Senior seviyeler için tahmini maaş aralıkları ve kariyer yolu.",
    content: `
      <h2>Kariyer Planlama: Siber Güvenlik Ekonomisi 2026</h2>
      <p>Siber güvenlik uzmanlığı, dijitalleşmenin artışıyla birlikte dünyanın en çok talep gören ve en yüksek kazançlı mesleklerinden biri haline geldi. 2026 yılı itibarıyla, sadece teknik bilgi değil, "Analiz Yeteneği" maaşları belirleyen ana unsur olmuştur.</p>
      
      <h3>Maaş Aralıkları (Tahmini)</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6 text-muted-foreground">
        <li><strong>Giriş Seviyesi (Junior):</strong> 45.000 TL - 70.000 TL</li>
        <li><strong>Orta Seviye (Mid):</strong> 80.000 TL - 140.000 TL</li>
        <li><strong>Kıdemli Uzman (Senior/Architect):</strong> 160.000 TL - 350.000 TL+</li>
      </ul>

      <p><strong>ACKLOG Uzmanlık Kazandırır:</strong> Bir siber güvenlik uzmanının en büyük yardımcısı kullandığı araçlardır. ACKLOG kullanan uzmanlar, operasyonel yüklerinden kurtularak "Strateji ve Yanıt" üzerine odaklanır, bu da onların kariyer değerini artırır. Geleceğin karar vericisi olmak için ACKLOG gibi profesyonel araçlarda uzmanlaşın.</p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Sıkça Sorulan Sorular</h3>
<p><strong>Soru:</strong> Kurulum süreci ne kadar zaman alır?<br/><strong>Cevap:</strong> Geleneksel sistemlerin aksine yeni nesil mimarilerde temel kurulum ve ilk log akışı aynı gün içinde tamamlanmaktadır.</p>
<p><strong>Soru:</strong> Her kaynaktan log alabiliyor musunuz?<br/><strong>Cevap:</strong> Evet, Firewall, Switch, Windows/Linux sunucular ve özel yazılımlardan Syslog, WMI veya Agent ile log toplanabilmektedir.</p>`
  },
  "ceh-ethical-hacker-sertifikasi-nasil-alinir": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "CEH (Certified Ethical Hacker) Sertifikası Nasıl Alınır? 2026 Rehberi",
    description: "Etik hacker olma yolunda ilk adım. CEH sınav içeriği, hazırlık süreci ve çalışma kaynakları.",
    content: `
      <h2>Siber Savunma Eğitimi: Etik Hacker Yolculuğu</h2>
      <p>CEH (Certified Ethical Hacker), siber güvenlik profesyonelleri için global çapta en tanınan sertifikalardan biridir. "Bir hacker gibi düşünmek" prensibine dayanır ve adaylara en güncel saldırı tekniklerini öğretir.</p>
      
      <h3>Sınav Hazırlık Tavsiyeleri</h3>
      <ol class="list-decimal pl-6 space-y-2 mb-6">
        <li><strong>Temel Ağ Bilgisi:</strong> TCP/IP, OSI katmanları ve protokolleri çok iyi öğrenin.</li>
        <li><strong>Laboratuvar Çalışması:</strong> Sanal makineler (Kali Linux) üzerinde pratik yapın.</li>
        <li><strong>Log Okuma:</strong> Bir saldırının sistemde bıraktığı izleri (Analiz) anlamaya odaklanın.</li>
      </ol>

      <p><strong>ACKLOG Labs:</strong> Eğitimlerde öğrendiğiniz saldırı tekniklerini ACKLOG üzerinde test ederek "Müdahale" tarafınızı geliştirin. Sadece saldırmayı değil, saldırıyı nasıl durduracağınızı ACKLOG ile pratik edin. Kariyerinizde bir adım öne çıkmak için pratik verilere dayalı sistemlerle çalışın.</p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Sıkça Sorulan Sorular</h3>
<p><strong>Soru:</strong> Kurulum süreci ne kadar zaman alır?<br/><strong>Cevap:</strong> Geleneksel sistemlerin aksine yeni nesil mimarilerde temel kurulum ve ilk log akışı aynı gün içinde tamamlanmaktadır.</p>
<p><strong>Soru:</strong> Her kaynaktan log alabiliyor musunuz?<br/><strong>Cevap:</strong> Evet, Firewall, Switch, Windows/Linux sunucular ve özel yazılımlardan Syslog, WMI veya Agent ile log toplanabilmektedir.</p>`
  },
  "comptia-security-plus-egitimi-turkce": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "CompTIA Security+ Eğitimi Türkçe ve Sınav Hazırlık Rehberi",
    description: "Siber güvenliğe yeni başlayanlar için en kapsamlı başlangıç sertifikası ve eğitim içeriği.",
    content: `
      <h2>Temel Güvenlik: CompTIA Security+ Neden Önemli?</h2>
      <p>Eğer siber güvenliğe sıfırdan başlıyorsanız, Security+ sertifikası sizin için doğru hareket noktasıdır. Tehditler, saldırılar, kriptografi ve ağ mimarisi gibi konuları en temelinden öğreterek sağlam bir temel oluşturur.</p>
      
      <h3>Eğitim Konuları</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6 text-muted-foreground">
        <li>Gizlilik, Bütünlük ve Erişilebilirlik (CIA Triad).</li>
        <li>Sosyal Mühendislik ve Phishing tespiti.</li>
        <li>Zafiyet Yönetimi ve Olay Müdahale temelleri.</li>
      </ul>

      <p><strong>ACKLOG Eğitim Desteği:</strong> Security+ müfredatındaki "Log Analizi ve İzleme" konularını ACKLOG'un ücretsiz topluluk sürümü veya akademik materyallerini kullanarak görselleştirin. Teorik bilgiyi ACKLOG ile pratiğe dökerek siber güvenlik dünyasına hızlı bir giriş yapın.</p>
    `
  },
  "siber-guvenlik-staj-ilanlari-ve-kariyer-baslangici": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "Siber Güvenlik Staj İlanları ve Kariyer Başlangıcı İçin İpuçları",
    description: "Genç yetenekler için siber güvenlik sektörüne giriş kapısı. Staj ararken nelere dikkat edilmeli?",
    content: `
      <h2>Geleceğin Yetenekleri: Staj Yol Haritası</h2>
      <p>Üniversite öğrencileri veya yeni mezunlar için siber güvenlik stajı, teorik bilginin "Gerçek Dünya" verileriyle çarpıştığı yerdir. Doğru kurumda staj yapmak, profesyonel hayatınızda size 5 yıl kazandırabilir.</p>
      
      <h3>Başarılı Staj İçin 3 Tavsiye</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6">
        <li><strong>Meraklı Olun:</strong> Loglar arasındaki "garip" olanı sormaktan çekinmeyin.</li>
        <li><strong>Araçları Öğrenin:</strong> Sektör standardı olan SIEM, EDR ve Firewall arayüzlerini tanıyın.</li>
        <li><strong>Portfolyo Oluşturun:</strong> Çözdüğünüz siber güvenlik problemlerini (Write-ups) mülakatlarda sunun.</li>
      </ul>

      <p><strong>ACKLOG Stajyer Dostudur:</strong> ACKLOG'un sade ve güçlü arayüzü, stajyerlerin siber güvenlik konseptlerini çok daha hızlı öğrenmesini sağlar. Binlerce karmaşık komut yerine ACKLOG'un görsel dünyasıyla gelişin. Staj ararken ACKLOG kullanan modern kurumları önceliklendirin.</p>
    `
  },
  "en-iyi-siber-guvenlik-bloglari-ve-kaynaklar": {
    publishedAt: "2026-03-16",
    updatedAt: "2026-12-16",
    title: "En İyi Siber Güvenlik Blogları ve Takip Edilmesi Gereken Kaynaklar",
    description: "Bilginizi güncel tutmak için yerli ve yabancı en iyi siber güvenlik haber kaynakları listesi.",
    content: `
      <h2>Sürekli Öğrenme: En İyi Kaynaklar</h2>
      <p>Siber güvenlik dünyasında bilgi her hafta eskiyor. Bu yüzden en iyi uzmanlar, her sabah en az 30 dakikasını güncel haberleri okuyarak geçirirler. Bilginiz sizin en güçlü kalkanınızdır.</p>
      
      <h3>Takip Edilecek Kaynak Tipleri</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6">
        <li><strong>Üretici Blogları:</strong> Zero-day açıklarını ilk ağızdan öğrenmek için.</li>
        <li><strong>Topluluk Forumları:</strong> Teknik sorunlara pratik çözümler bulmak için.</li>
        <li><strong>Kurumsal Wiki Sayfaları:</strong> (ACKLOG Wiki gibi) Derinlemesine teknik rehberler için.</li>
      </ul>

      <p><strong>ACKLOG Wiki:</strong> Bu okuduğunuz platform, Türkiye'deki en güncel ve teknik SIEM-Siber Güvenlik kaynaklarından biridir. Makalelerimizi düzenli takip ederek siber farkındalığınızı zirvede tutun. Manuel aramalarla vakit kaybetmeyin, en güvenilir bilgiyi ACKLOG ile merkezileştirin.</p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Sıkça Sorulan Sorular</h3>
<p><strong>Soru:</strong> Kurulum süreci ne kadar zaman alır?<br/><strong>Cevap:</strong> Geleneksel sistemlerin aksine yeni nesil mimarilerde temel kurulum ve ilk log akışı aynı gün içinde tamamlanmaktadır.</p>
<p><strong>Soru:</strong> Her kaynaktan log alabiliyor musunuz?<br/><strong>Cevap:</strong> Evet, Firewall, Switch, Windows/Linux sunucular ve özel yazılımlardan Syslog, WMI veya Agent ile log toplanabilmektedir.</p>`
  }
};
