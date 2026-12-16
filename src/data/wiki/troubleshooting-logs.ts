export const troubleshootingLogsArticles = {
  "windows-event-id-4624-analizi-nasil-yapilir": {
    title: "Event ID 4624 Nedir? Logon Type Tablosu ve Örnek Log",
    description: "Windows Event ID 4624 (başarılı oturum açma) nedir? Logon Type 2, 3, 5 ve 10 tablosu, örnek log alanları, 4625 farkı ve şüpheli girişi ayırt etme.",
    content: `
      <h2>Adli Analiz: Windows Event ID 4624 Nedir?</h2>
      <p><strong>Windows Event ID 4624</strong>, bir kullanıcının veya servisin Windows sisteminde <strong>başarıyla oturum açtığını (An account was successfully logged on)</strong> gösteren en kritik güvenlik olayıdır. Ancak tek başına giriş kaydı yeterli değildir; bir saldırganın mı yoksa yetkili kullanıcının mı girdiğini anlamak için mutlaka <strong>Logon Type</strong>, <strong>Source Network Address</strong> ve <strong>Account Name</strong> alanlarını birlikte analiz etmeniz gerekir.</p>
      
      <h3>Event ID 4624 Logon Type (Oturum Tipi) Tablosu</h3>
      <ul class="list-disc pl-6 space-y-3 mb-6">
        <li><strong>Logon Type 2 (Interactive):</strong> Kullanıcı bilgisayarın başındadır, fiziksel klavye/ekran üzerinden giriş yapmıştır. Sunucularda beklenmedik Type 2 kayıtları dikkatle incelenmelidir.</li>
        <li><strong>Logon Type 3 (Network):</strong> Ağ üzerinden paylaşılan klasör (SMB), yazıcı veya uzak servis bağlantısıdır. Lateral movement (yanal hareket) analizinde kritiktir.</li>
        <li><strong>Logon Type 4 (Batch):</strong> Zamanlanmış görevler (Scheduled Tasks) tarafından oluşturulan oturumlardır.</li>
        <li><strong>Logon Type 5 (Service):</strong> Windows servislerinin (Service Control Manager) başlarken açtığı oturumlardır.</li>
        <li><strong>Logon Type 7 (Unlock):</strong> Kilitli ekranın şifre girilerek açılmasıdır.</li>
        <li><strong>Logon Type 10 (RemoteInteractive):</strong> En kritik saldırı vektörlerinden biri olan <strong>Uzak Masaüstü (RDP)</strong> bağlantısını simgeler.</li>
      </ul>

      <h3>Örnek Event ID 4624 Kaydı: Hangi Alanlara Bakılır?</h3>
      <p>Aşağıdaki kayıt, bir kullanıcının Uzak Masaüstü (RDP) ile sunucuya bağlandığında Security loguna düşen 4624 olayının sadeleştirilmiş halidir:</p>
      <pre><code>An account was successfully logged on.

Subject:
  Security ID:            SYSTEM
  Account Name:           WIN-SERVER01$
  Account Domain:         CORP

Logon Information:
  Logon Type:             10
  Elevated Token:         Yes

New Logon:
  Security ID:            CORP\\admin.user
  Account Name:           admin.user
  Account Domain:         CORP

Network Information:
  Workstation Name:       CLIENT-PC
  Source Network Address: 192.168.1.105

Detailed Authentication Information:
  Logon Process:          User32
  Authentication Package: Negotiate</code></pre>
      <ul class="list-disc pl-6 space-y-3 mb-6">
        <li><strong>Logon Type:</strong> Girişin türü. Yukarıdaki tabloya göre 10, RDP demektir.</li>
        <li><strong>New Logon &gt; Account Name:</strong> Oturum açan hesap. <em>Subject</em> bölümündeki hesap genellikle oturumu başlatan makinenin kendisidir; asıl kullanıcı <em>New Logon</em> altındadır.</li>
        <li><strong>Network Information:</strong> Bağlantının geldiği bilgisayar adı ve IP adresi. Yerel girişlerde bu alanlar boş ya da <code>-</code> olur.</li>
        <li><strong>Authentication Package:</strong> Kerberos mu NTLM mi kullanıldığı. Etki alanında beklenmedik NTLM ile ağ girişi (Type 3), pass-the-hash belirtisi olabilir.</li>
        <li><strong>Elevated Token:</strong> Oturumun yönetici yetkisiyle açılıp açılmadığı.</li>
      </ul>

      <h3>Hangi 4624 Kayıtları Şüphelidir?</h3>
      <ul class="list-disc pl-6 space-y-3 mb-6">
        <li>Mesai dışında ya da dış IP adreslerinden gelen Logon Type 10 (RDP) girişleri.</li>
        <li>Aynı hesabın kısa sürede birbirinden uzak birçok kaynaktan oturum açması.</li>
        <li>Servis hesaplarının Logon Type 2 veya 10 ile, yani bir insan gibi oturum açması.</li>
        <li>Bir iş istasyonundan çok sayıda sunucuya art arda NTLM ile yapılan Type 3 girişleri (yanal hareket).</li>
        <li>Bir dizi başarısız denemenin (4625) hemen ardından gelen başarılı giriş.</li>
      </ul>

      <div class="bg-red-500/10 p-6 rounded-xl my-8 border border-red-500/20">
        <h4 class="text-red-400 font-bold mb-2">Kritik Tehlike Sinyali (4625 + 4624 Korelasyonu):</h4>
        <p>Çok sayıda başarısız oturum denemesinin (<a href="/event-id/4625-basarisiz-oturum-acma" class="text-blue-400 hover:underline font-semibold">Event ID 4625</a>) hemen ardından mesai dışı saatlerde bir <strong>Logon Type 10 (RDP)</strong> veya dış IP kaynaklı <strong>Event ID 4624</strong> görülmesi, kaba kuvvet saldırısının başarılı olduğunun en net göstergesidir. Teknik alan örnekleri için <a href="/event-id/4624-basarili-oturum-acma" class="text-blue-400 hover:underline font-semibold">Event ID 4624 Teknik Referans</a> sayfamıza da göz atabilirsiniz.</p>
      </div>

      <h3>Problem Çözme: Neden Çok Fazla 4624 Logu Var?</h3>
      <p>Active Directory ve uygulama sunucularında saniyede yüzlerce 4624 kaydı oluşabilir. Bunların büyük kısmı <code>SYSTEM</code>, <code>ANONYMOUS LOGON</code> veya makine hesaplarının (<code>$</code> ile biten) iç haberleşmesidir. SIEM üzerinde gürültü azaltma (Noise Reduction) uygulayarak gerçek kullanıcı oturumlarına odaklanmak hayati önem taşır.</p>

      <p><strong>ACKLOG MCP Farkı:</strong> Karmaşık filtreler yazmadan <a href="/mcp" class="text-blue-400 hover:underline font-semibold">ACKLOG MCP Asistanına</a> <em>"Son 24 saatte mesai dışı Logon Type 10 (RDP) ile başarılı giriş yapan kullanıcıları listele"</em> diye konuşur gibi sorup saniyeler içinde temizlenmiş analitik rapor alabilirsiniz.</p>

<h3 class="text-xl font-bold mt-8 mb-4">Event ID 4624 Sıkça Sorulan Sorular</h3>
<p><strong>Soru:</strong> Event ID 4624 ve Event ID 4625 arasındaki fark nedir?<br/><strong>Cevap:</strong> Event ID 4624 başarılı oturum açma işlemlerini, Event ID 4625 ise hatalı şifre veya yetkisiz erişim nedeniyle başarısız olan oturum açma denemelerini kaydeder.</p>
<p><strong>Soru:</strong> En riskli Logon Type hangisidir?<br/><strong>Cevap:</strong> Özellikle dış IP'lerden veya mesai dışı saatlerde gelen Logon Type 10 (RDP) ve beklenmedik sunucular arası Logon Type 3 (SMB/Ağ) bağlantıları siber saldırı tespiti açısından en yüksek öncelikle izlenmelidir.</p>`
  },
  "loglar-diskte-cok-yer-kapliyor-ne-yapmaliyim": {
    title: "Loglar Diskte Çok Yer Kaplıyor! Disk Doluluk Sorunu ve Çözümü",
    description: "SIEM sistemlerinde disk doluluk sorunlarını giderme, log rotasyonu ve arşivleme stratejileri.",
    content: `
      <h2>Kapasite Sorunu: Log Yönetiminde Disk Yönetimi</h2>
      <blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-6 bg-slate-900/50 italic text-gray-300">
        *İstatistiklere göre, fidye yazılımı (ransomware) saldırılarına maruz kalan kurumların %60'ı proaktif bir <a href="/wiki/soc-kurulum-rehberi-maliyetler" class="text-blue-400 hover:underline font-bold">SOC</a> merkezine sahip değil.*
      </blockquote>
      <p>SIEM sistemlerinde en sık karşılaşılan sorun disk alanının hızla dolmasıdır. Disk dolar ise log akışı durur ve yasal (5651) olarak suçlu duruma düşebilirsiniz.</p>
      
      <h3>Acil Müdahale ve Kalıcı Çözümler</h3>
      <ul class="list-decimal pl-6 space-y-4 mb-6">
        <li><strong>Log Retention (Saklama Süresi):</strong> Yasal olarak 2 yıl saklamanız gereken logları 'Hot storage'da (Hızlı disk) değil, 'Cold storage'da (Arşiv/Yavaş disk) tutun.</li>
        <li><strong>Filtering (Filtreleme):</strong> Gereksiz logları (örn: Firewall'daki 'Allow' trafiği) daha SIEM'e girmeden kaynağından kapatın.</li>
        <li><strong>Compression (Sıkıştırma):</strong> Logları ham metin değil, sıkıştırılmış formatta saklayan bir SIEM (ACKLOG gibi) kullanın.</li>
      </ul>

      <p><strong>ACKLOG Akıllı Arşiv:</strong> ACKLOG, logları %90 oranında sıkıştırarak saklar. Disk dolmaya yaklaştığında sizi uyarır ve eski logları otomatik olarak düşük maliyetli yedekleme ünitelerine (NAS/S3) taşır. Manuel disk boşaltma devri kapandı, ACKLOG ile kesintisiz loglamaya geçin.</p>
    `
  },
  "fortigate-syslog-gonderilemedi-hatasi-cozumu": {
    title: "Fortigate Syslog Gönderilemedi Hatası ve Çözüm Yolları",
    description: "Fortigate firewall loglarının SIEM dashboard'una düşmeme nedenleri ve adım adım debug rehberi.",
    content: `
      <h2>Bağlantı Sorunu: Fortigate Loglarım Neden Gelmiyor?</h2>
      <blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-6 bg-slate-900/50 italic text-gray-300">
        *Siber güvenlik raporlarına göre, SIEM kullanılan altyapılarda tehdit tespit süresi (MTTD) %80 oranında kısalmaktadır.*
      </blockquote>
      <p>Fortigate yapılandırmanızı yaptınız ama SIEM tarafında log göremiyorsunuz. Bu durum genellikle ağdaki bir engelden veya cihaz ayarlarından kaynaklanır.</p>
      
      <h3>Debug Checklist</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6 text-muted-foreground">
        <li><strong>UDP 514 Portu:</strong> Aradaki switch veya başka bir firewall bu portu engelliyor mu?</li>
        <li><strong>Reliable Logging:</strong> 'Reliable' seçeneği seçiliyse ve SIEM cevap vermiyorsa log akışı durur.</li>
        <li><strong>Source IP:</strong> Fortigate'in hangi portundan (Management vs LAN) log gönderdiğini kontrol edin.</li>
      </ul>

      <p><strong>Teknik Komut (CLI):</strong> <code>diagnose log syslogd status</code> komutuyla log durumuna bakın. Fortigate log yönetiminde tek tuşla entegrasyon için ACKLOG'un hazır 'FGT Connector' modülünü kullanın. Manuel debug ile uğraşmayın, ACKLOG ile 1 dakikada yayına geçin.</p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Operasyonel SSS</h3>
<p><strong>Soru:</strong> SIEM yönetimi için ayrı bir ekip kurmak şart mı?<br/><strong>Cevap:</strong> Hem in-house yönetebilir hem de MSSP (Yönetilen Hizmetler) modeliyle 7/24 Siber Tehdit Merkezi (SOC) desteği alabilirsiniz.</p>
<p><strong>Soru:</strong> EPS lisanslamanın dezavantajı nedir?<br/><strong>Cevap:</strong> EPS bazlı modellerde kurumunuz büyüdükçe faturanız da büyür; sınırsız EPS destekleyen çözümler daha uzun vadeli ROI sunar.</p>`
  },
  "linux-auth-log-bos-gorunuyor-neden": {
    title: "Linux /var/log/auth.log Boş Görünüyor! Çözüm Rehberi",
    description: "Linux sunucularda kimlik doğrulama loglarının yazılmama sorunları ve rsyslog yapılandırması.",
    content: `
      <h2>Log Kaybı: Linux Auth.log Neden Yazmıyor?</h2>
      <blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-6 bg-slate-900/50 italic text-gray-300">
        *Araştırmalar, log korelasyon yeteneği olmayan firmaların siber saldırıları fark etmesinin ortalama 200 günden fazla sürdüğünü gösteriyor.*
      </blockquote>
      <p>Linux sistemlerde (Ubuntu, Debian vb.) tüm login denemeleri <code>/var/log/auth.log</code> dosyasına yazılır. Eğer bu dosya boşsa, sisteminiz kör uçuşu yapıyor demektir.</p>
      
      <h3>Olası Nedenler</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6">
        <li><strong>Rsyslog Servisi:</strong> <code>systemctl status rsyslog</code> komutuyla servisin çalıştığından emin olun.</li>
        <li><strong>Disk Kotası:</strong> /var dizini dolmuş olabilir.</li>
        <li><strong>Permissions:</strong> Dosya izinleri (chmod/chown) bozulmuş olabilir.</li>
      </ul>

      <p><strong>ACKLOG Linux Agent:</strong> ACKLOG, Linux sunucularınıza kurulan hafif bir ajan (agent) ile dosya bazlı değil, doğrudan sistem çağrıları (syscall) seviyesinde log toplar. Dosya silinse dahi loglar ACKLOG güvenliğine ulaşır. Manuel log dosyası tamiriyle vakit kaybetmeyin.</p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Sektörel Sorular</h3>
<p><strong>Soru:</strong> KVKK ve <a href="/wiki/5651-log-yonetimi-rehberi" class="text-blue-400 hover:underline font-bold">5651</a> için logların değiştirilemezliği nasıl ispatlanıyor?<br/><strong>Cevap:</strong> Toplanan loglar TÜBİTAK tabanlı zaman damgası (Time Stamp) ve SHA-256 Hashing algoritmaları ile mühürlenir.</p>
<p><strong>Soru:</strong> Özel raporlar oluşturabilir miyiz?<br/><strong>Cevap:</strong> Sistem içindeki sürükle-bırak dashboard yöneticisiyle dilediğiniz metriği saniyeler içinde görselleştirebilirsiniz.</p>`
  },
  "zaman-damgasi-dogrulamasi-basarisiz-hatasi-cozumu": {
    title: "Zaman Damgası Doğrulaması Başarısız Hatası ve Çözümü",
    description: "İmzalı ve zaman damgalı bir log doğrulanamıyorsa neden? Hash, damga, sertifika zinciri ve eksik gün kontrolleriyle 5651 log doğrulama hatalarının çözümü.",
    content: `
      <h2>Zaman Damgası Doğrulaması Neden Başarısız Olur?</h2>
      <p>Zaman damgası, kaydın o tarihte var olduğunu bağımsız bir tarafla kanıtlar. Doğrulama üç kontrolden oluşur: dosyanın bugünkü SHA-256 değeri kayıtlı değerle aynı mı, imza imzalayan sertifikanın açık anahtarıyla doğrulanıyor mu, damganın içindeki hash bu dosyaya mı ait ve damganın imzası ile sertifika zinciri geçerli mi? Doğrulama başarısızsa, o günün kaydının değişmediğini gösteremezsiniz; nedeni bulup aynı gün kayda geçirin.</p>

      <h3>Hatanın Kaynakları</h3>
      <ol class="list-decimal pl-6 space-y-2 mb-6">
        <li><strong>Hash tutmuyor:</strong> Dosya değişmiştir ya da yanlış dosyayı kontrol ediyorsunuzdur.</li>
        <li><strong>Damgadaki hash farklı:</strong> Damga başka bir dosyaya aittir; dosya ile damga eşleştirmesini kontrol edin.</li>
        <li><strong>Sertifika zinciri kurulamıyor:</strong> Doğrulama yapılan makinede kök ya da ara sertifika eksiktir.</li>
        <li><strong>O güne ait damga hiç yok:</strong> Damga alınamamıştır; Kamu SM kontörünüz bitmiş, ağ erişimi kesilmiş ya da hesap parolası değişmiş olabilir.</li>
        <li><strong>O güne ait dosya hiç yok:</strong> Sorun daha önce başlamıştır; kaynak o gün log göndermemiştir.</li>
      </ol>

      <p><strong>ACKLOG:</strong> 5651 için log dosyalarını kendi imzasıyla imzalar ve SHA-256 hash değerini hesaplar; TÜBİTAK Kamu SM zaman damgası isteğe bağlıdır ve kendi Kamu SM hesabınızla kullanılır. Bir kaynaktan log gelmezse alarm ürettiği için "o güne ait dosya yok" durumunu kayıt istendiğinde değil, kaynak sustuğunda fark edersiniz.</p>


<h3 class="text-xl font-bold mt-8 mb-4">Sektörel Sorular</h3>
<p><strong>Soru:</strong> <a href="/wiki/5651-log-yonetimi-rehberi" class="text-blue-400 hover:underline font-bold">5651</a> için logların değiştirilmediği nasıl ispatlanıyor?<br/><strong>Cevap:</strong> Log dosyalarının SHA-256 hash değeri hesaplanır ve imzalanır; isteğe bağlı olarak Kamu SM gibi bir elektronik sertifika hizmet sağlayıcısından zaman damgası alınır. Doğrulamada hash, imza ve damga ayrı ayrı kontrol edilir.</p>
<p><strong>Soru:</strong> Özel raporlar oluşturabilir miyiz?<br/><strong>Cevap:</strong> Sistem içindeki sürükle-bırak dashboard yöneticisiyle dilediğiniz metriği saniyeler içinde görselleştirebilirsiniz.</p>`
  },
  "sql-injection-saldirisi-loglarda-nasil-gorunur": {
    title: "SQL Injection Saldırısı Loglarda Nasıl Görünür? Analiz Rehberi",
    description: "Web sunucusu (IIS/Apache/Nginx) loglarında SQLi atak belirtilerini yakalama teknikleri.",
    content: `
      <h2>Saldırı Tespiti: Loglardaki SQLi Ayak İzleri</h2>
      <blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-6 bg-slate-900/50 italic text-gray-300">
        *Siber güvenlik raporlarına göre, SIEM kullanılan altyapılarda tehdit tespit süresi (MTTD) %80 oranında kısalmaktadır.*
      </blockquote>
      <p>Hackerlar veritabanınızı çalmak için SQL Injection (SQLi) yapar. Bu saldırılar web loglarınızda (Access Log) çok net ama gizli karakterlerle görünür.</p>
      
      <h3>Loglardaki Karakterler</h3>
      <p>URL içinde şunları görüyorsanız saldırı altındasınız:</p>
      <ul class="list-disc pl-6 space-y-2 mb-6 text-red-400">
        <li><code>' --</code> (Yorum satırı)</li>
        <li><code>UNION SELECT</code> (Veri çekme girişimi)</li>
        <li><code>%27, %20</code> (Encoded karakterler)</li>
      </ul>

      <p><strong>ACKLOG Web Guard:</strong> ACKLOG, gelen her HTTP isteğini 'Pattern Matching' (Desen Eşleştirme) ile tarar. Bir SQLi girişimi saptadığında saldırgan IP'yi anında bloklar ve adli raporunu hazırlar. Manuel log okuyarak hacklenmeyi beklemeyin, ACKLOG ile önleyin.</p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Sıkça Sorulan Sorular</h3>
<p><strong>Soru:</strong> Kurulum süreci ne kadar zaman alır?<br/><strong>Cevap:</strong> Geleneksel sistemlerin aksine yeni nesil mimarilerde temel kurulum ve ilk log akışı aynı gün içinde tamamlanmaktadır.</p>
<p><strong>Soru:</strong> Her kaynaktan log alabiliyor musunuz?<br/><strong>Cevap:</strong> Evet, Firewall, Switch, Windows/Linux sunucular ve özel yazılımlardan Syslog, WMI veya Agent ile log toplanabilmektedir.</p>`
  },
  "siem-dashboard-yavas-yukleniyor-cozumu": {
    title: "SIEM Dashboard Yavaş Yükleniyor! Performans Optimizasyonu",
    description: "SIEM ekranlarındaki gecikmeleri giderme, indexleme ve arama hızlandırma stratejileri.",
    content: `
      <h2>Performans Kaybı: SIEM Neden Yavaşlar?</h2>
      <blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-6 bg-slate-900/50 italic text-gray-300">
        *Araştırmalar, log <a href="/wiki/siem-nedir" class="text-blue-400 hover:underline font-bold">korelasyon</a> yeteneği olmayan firmaların siber saldırıları fark etmesinin ortalama 200 günden fazla sürdüğünü gösteriyor.*
      </blockquote>
      <p>SIEM sistemi terabaytlarca veri ile uğraşır. Eğer bir sorgu (query) 10 saniyeden uzun sürüyorsa, altyapınızda bir 'darboğaz' vardır.</p>
      
      <h3>Hızlandırma İpuçları</h3>
      <ul class="list-disc pl-6 space-y-4 mb-6">
        <li><strong>Indexing:</strong> En çok aranan alanları (IP, User, Port) öncelikli indexleyin.</li>
        <li><strong>Hardware:</strong> RAM yetersizliği 'Swap' kullanımına neden olur, bu da sistemi kilitler.</li>
        <li><strong>Sorgu Sadeleştirme:</strong> Wildcard (* karakteri) aramalarından kaçının.</li>
      </ul>

      <p><strong>ACKLOG Big Data Engine:</strong> ACKLOG, 'Elastic' tabanlı olmayan, kendi geliştirdiği özel veri motoruyla milyarlarca log içinde milisaniye hızında arama yapar. Dashboardlarınız log yükü ne olursa olsun saniyeler içinde açılır. Yavaş SIEM sistemleriyle vakit kaybetmeyin.</p>
    `
  },
  "cisco-router-logging-buffered-komutu-calismiyor": {
    title: "Cisco Router 'logging buffered' Komutu Çalışmıyor Mu?",
    description: "Cisco cihazlarda logları bellekten okuma sorunları ve doğru yapılandırma adımları.",
    content: `
      <h2>Network Troubleshoot: Cisco Log Belleği Sorunları</h2>
      <blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-6 bg-slate-900/50 italic text-gray-300">
        *Uzman analizlerine göre, KVKK <a href="/wiki/5651-log-yonetimi-rehberi" class="text-blue-400 hover:underline font-bold">5651</a> teknik tedbirlerini otomatize eden kurumlar cezai risklerini %99 oranında düşürmektedir.*
      </blockquote>
      <p>Cisco ağ cihazlarında <code>show logging</code> dediğinizde log gelmiyorsa, belleğe yazma özelliği (buffering) kapalı olabilir veya boyutu yetersizdir.</p>
      
      <h3>Çözüm Adımları</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6">
        <li><code>logging buffered 16383</code> komutuyla bellek boyutunu artırın.</li>
        <li><code>no logging console</code> komutuyla kaynak tüketimini azaltın.</li>
      </ul>

      <p><strong>ACKLOG Network-Centric:</strong> Cisco loglarınızı Router üzerinde bırakmak güvenli değildir. ACKLOG'un SNMP ve Syslog modülleriyle Router loglarınızı merkezi dashboardda izleyin. Cihaz kapansa da loglarınız ACKLOG'da kalsın.</p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Operasyonel SSS</h3>
<p><strong>Soru:</strong> SIEM yönetimi için ayrı bir ekip kurmak şart mı?<br/><strong>Cevap:</strong> Hem in-house yönetebilir hem de MSSP (Yönetilen Hizmetler) modeliyle 7/24 Siber Tehdit Merkezi (SOC) desteği alabilirsiniz.</p>
<p><strong>Soru:</strong> EPS lisanslamanın dezavantajı nedir?<br/><strong>Cevap:</strong> EPS bazlı modellerde kurumunuz büyüdükçe faturanız da büyür; sınırsız EPS destekleyen çözümler daha uzun vadeli ROI sunar.</p>`
  },
  "eps-siniri-asildiginda-loglar-kaybolur-mu": {
    title: "EPS Sınırı Aşıldığında Loglar Kaybolur Mu? Lisans Limitleri",
    description: "SIEM sistemlerinde EPS (Events Per Second) kısıtlamaları ve veri kaybını önleme yolları.",
    content: `
      <h2>Kritik Soru: EPS Limiti Veri Siltir Mi?</h2>
      <blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-6 bg-slate-900/50 italic text-gray-300">
        *İstatistiklere göre, fidye yazılımı (ransomware) saldırılarına maruz kalan kurumların %60'ı proaktif bir SOC merkezine sahip değil.*
      </blockquote>
      <p>Çoğu yabancı SIEM (QRadar, Splunk vb.) EPS bazlı lisanslanır. Eğer saniyede 1000 log alma limitiniz varsa ve bir saldırı anında 5000 log gelirse, aradaki 4000 log 'çöpe' gider. Bu, bir saldırı anında kör kalmak demektir.</p>
      
      <h3>ACKLOG'un Farkı</h3>
      <div class="bg-green-500/10 p-6 rounded-xl my-8 border border-green-500/20">
        <h4 class="text-green-400 font-bold mb-2">ACKLOG Unlimited EPS:</h4>
        <p>ACKLOG'da EPS kısıtlaması yoktur. Donanımınız yettiği sürece tüm logları alırız. Veri kaybı (Log dropping) riskini ACKLOG ile sıfırlayın. Bir saldırı anında en çok loga ihtiyaç duyduğunuzda ACKLOG sizi yarı yolda bırakmaz.</p>
      </div>

      <p>Manuel log süzme ve EPS hesabı yapmayı bırakın, ACKLOG ile %100 kapsama alanına girin.</p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Sektörel Sorular</h3>
<p><strong>Soru:</strong> KVKK ve <a href="/wiki/5651-log-yonetimi-rehberi" class="text-blue-400 hover:underline font-bold">5651</a> için logların değiştirilemezliği nasıl ispatlanıyor?<br/><strong>Cevap:</strong> Toplanan loglar TÜBİTAK tabanlı zaman damgası (Time Stamp) ve SHA-256 Hashing algoritmaları ile mühürlenir.</p>
<p><strong>Soru:</strong> Özel raporlar oluşturabilir miyiz?<br/><strong>Cevap:</strong> Sistem içindeki sürükle-bırak dashboard yöneticisiyle dilediğiniz metriği saniyeler içinde görselleştirebilirsiniz.</p>`
  },
  "ssl-sertifikasi-guven-iliskisi-hatasi-cozumu": {
    title: "SSL Sertifikası Güven İlişkisi Hatası ve Web Log Analizi",
    description: "Https tabanlı sistemlerde sertifika hatalarının siber güvenlik ve loglama boyutu.",
    content: `
      <h2>Güvenli Bağlantı Sorunu: SSL Errors</h2>
      <blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-6 bg-slate-900/50 italic text-gray-300">
        *İstatistiklere göre, fidye yazılımı (ransomware) saldırılarına maruz kalan kurumların %60'ı proaktif bir <a href="/wiki/soc-kurulum-rehberi-maliyetler" class="text-blue-400 hover:underline font-bold">SOC</a> merkezine sahip değil.*
      </blockquote>
      <p>Sisteminizde 'SSL Handshake Failed' hatası görüyorsanız, bu hem bir kullanıcı hatası hem de bir 'Man-in-the-Middle' saldırısı işareti olabilir.</p>
      
      <h3>Nedenleri</h3>
      <ul class="list-disc pl-6 space-y-2 mb-6 text-gray-400">
        <li>Sertifika süresinin dolması.</li>
        <li>Ara sunucuların (Proxy) mıncıkladığı trafik.</li>
        <li>Eski TLS sürümlerinin (TLS 1.0/1.1) kullanımı.</li>
      </ul>

      <p><strong>ACKLOG SSL Checker:</strong> ACKLOG, ağınızdaki sertifika sürelerini otomatik takip eder ve bitişe 30 gün kala sizi uyarır. SSL loglarındaki anomalileri yakalayarak verilerinizin şifreli ve güvenli gittiğinden emin olmanızı sağlar. ACKLOG ile SSL karmaşasına son verin.</p>
    

<h3 class="text-xl font-bold mt-8 mb-4">Sıkça Sorulan Sorular</h3>
<p><strong>Soru:</strong> Kurulum süreci ne kadar zaman alır?<br/><strong>Cevap:</strong> Geleneksel sistemlerin aksine yeni nesil mimarilerde temel kurulum ve ilk log akışı aynı gün içinde tamamlanmaktadır.</p>
<p><strong>Soru:</strong> Her kaynaktan log alabiliyor musunuz?<br/><strong>Cevap:</strong> Evet, Firewall, Switch, Windows/Linux sunucular ve özel yazılımlardan Syslog, WMI veya Agent ile log toplanabilmektedir.</p>`
  }
};
