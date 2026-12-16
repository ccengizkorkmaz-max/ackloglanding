import { SEOData } from '../programmatic-seo';

export const eventIdPages: Record<string, SEOData> = {
  "4625-basarisiz-oturum-acma": {
    title: "Event ID 4625 Nedir? Başarısız Giriş ve Sub Status | ACKLOG",
    description: "Windows Event ID 4625 (başarısız oturum açma) nedir? 0xC000006A gibi Sub Status kodlarının anlamı, örnek log kaydı ve brute force tespit kuralı.",
    badge: "Event ID Referans",
    publishedAt: "2026-06-16",
    updatedAt: "2026-12-16",
    heroTitle: "Event ID 4625: Başarısız Oturum Açma",
    heroSubtitle: "Brute force saldırılarının en önemli göstergesi. Kısa sürede çok sayıda 4625 olayı alarm sebebidir.",
    shortAnswer: "Event ID 4625, Windows'ta bir oturum açma girişiminin başarısız olduğunda üretilir. Sub Status kodu, hatanın nedenini belirtir: yanlış şifre (0xC000006A), var olmayan kullanıcı (0xC0000064) veya kilitli hesap (0xC0000234). ACKLOG, 5 dakika içinde aynı kaynaktan 10+ başarısız deneme geldiğinde otomatik brute force alarmı üretir.",
    technicalSummary: [
      "Sub Status 0xC000006A: Yanlış şifre ile giriş denemesi.",
      "Sub Status 0xC0000064: Var olmayan kullanıcı adıyla deneme (user enumeration).",
      "Sub Status 0xC0000234: Kilitlenmiş hesaba giriş denemesi.",
      "5 dakikada 10+ başarısız deneme → Brute Force alarm kuralı."
    ],
    resultParagraph: "Event ID 4625, siber güvenlikte en kritik olay kimliklerinden biridir. ACKLOG'un yerleşik brute force korelasyon kuralı, bu olayları kaynak IP ve hedef kullanıcı bazında gruplayarak saldırıları yayılmadan tespit eder.",
    content: `
      <h2>Event ID 4625 ve Brute Force İlişkisi</h2>
      <p>Başarısız oturum açma denemeleri, siber saldırıların en erken göstergesidir. Bir saldırgan, çalınmış kullanıcı listesiyle (credential stuffing) veya şifre tahmin sözlüğüyle (brute force) sisteme giriş yapmaya çalıştığında, her başarısız deneme Event ID 4625 olarak kaydedilir.</p>
      <h3>Sub Status Kodlarının Analizi</h3>
      <p><strong>0xC000006A (STATUS_WRONG_PASSWORD):</strong> Kullanıcı adı doğru ancak şifre yanlış. Saldırganın geçerli bir kullanıcı adı bildiğini gösterir – bu ciddi bir risk işaretidir.</p>
      <p><strong>0xC0000064 (STATUS_NO_SUCH_USER):</strong> Var olmayan kullanıcı adıyla deneme. Saldırganın kullanıcı adlarını taradığını (user enumeration) gösterir.</p>
      <p><strong>0xC0000072 (STATUS_ACCOUNT_DISABLED):</strong> Devre dışı bırakılmış hesaba giriş denemesi. Eski çalışan hesaplarının hedef alınması söz konusu olabilir.</p>
      <h3>ACKLOG Brute Force Korelasyon Kuralı</h3>
      <p>ACKLOG, aşağıdaki korelasyon mantığını yerleşik olarak uygular: Aynı kaynak IP'den, 5 dakika içinde, 10 veya daha fazla Event ID 4625 olayı gelirse → Brute Force Alarm üret. Alarm, kaynak IP'yi otomatik olarak izleme listesine ekler ve ardından bu IP'den gelen bir 4624 (başarılı giriş) olayı tespit edilirse → Hesap Ele Geçirme (Account Compromise) kritik alarmı yükseltilir.</p>
      <h2>Örnek Event ID 4625 Kaydı</h2>
<p>Dışarıdan gelen bir şifre deneme saldırısında Security logunda görülen tipik kayıt aşağıdadır. Hatanın nedeni Failure Information bölümündedir; saldırının nereden geldiği Network Information bölümündedir.</p>
<pre><code>An account failed to log on.

Subject:
    Security ID:            NULL SID
    Account Name:           -
    Account Domain:         -
    Logon ID:               0x0

Logon Type:                 3

Account For Which Logon Failed:
    Security ID:            NULL SID
    Account Name:           administrator
    Account Domain:         CORP

Failure Information:
    Failure Reason:         Unknown user name or bad password.
    Status:                 0xC000006D
    Sub Status:             0xC000006A

Process Information:
    Caller Process ID:      0x0
    Caller Process Name:    -

Network Information:
    Workstation Name:       WIN-X7K2P9
    Source Network Address: 203.0.113.50
    Source Port:            0

Detailed Authentication Information:
    Logon Process:          NtLmSsp
    Authentication Package: NTLM
    Transited Services:     -
    Package Name (NTLM only): -
    Key Length:             0</code></pre>
<h2>Sub Status Kodları Tablosu</h2>
<p>Status alanı çoğu zaman genel hata kodunu (0xC000006D) gösterir; asıl nedeni Sub Status söyler.</p>
<table><thead><tr><th>Kod</th><th>Anlamı</th><th>Neye işaret eder?</th></tr></thead><tbody><tr><td>0xC0000064</td><td>Böyle bir kullanıcı yok</td><td>Kullanıcı adı tahmini (enumeration) ya da yazım hatası</td></tr><tr><td>0xC000006A</td><td>Kullanıcı adı doğru, şifre yanlış</td><td>Şifre denemesi; geçerli hesap adı biliniyor</td></tr><tr><td>0xC0000234</td><td>Hesap kilitli</td><td>Kilitlenmiş hesaba deneme sürüyor</td></tr><tr><td>0xC0000072</td><td>Hesap devre dışı</td><td>Eski çalışan hesabı ya da unutulmuş servis</td></tr><tr><td>0xC000006F</td><td>İzin verilen saatler dışında giriş</td><td>Mesai kısıtı olan hesapta gece denemesi</td></tr><tr><td>0xC0000070</td><td>Bu bilgisayardan girişe izin yok</td><td>Hesap başka bir makineden kullanılmaya çalışılıyor</td></tr><tr><td>0xC0000071</td><td>Şifrenin süresi dolmuş</td><td>Çoğunlukla zararsız; servis hesaplarında kesinti sebebi</td></tr><tr><td>0xC0000193</td><td>Hesabın süresi dolmuş</td><td>Sözleşmesi bitmiş kullanıcı hesabı</td></tr><tr><td>0xC0000224</td><td>Şifre değişikliği zorunlu</td><td>İlk girişte şifre değiştirmemiş kullanıcı</td></tr><tr><td>0xC000015B</td><td>Bu oturum türü için yetki yok</td><td>Örneğin RDP yetkisi olmayan hesapla RDP denemesi</td></tr><tr><td>0xC0000133</td><td>Saat farkı var</td><td>İstemci ile Domain Controller saati uyuşmuyor</td></tr></tbody></table>
<h2>Logon Type Neyi Anlatır?</h2>
<ul><li><strong>Type 2 (Interactive):</strong> Makinenin başında klavyeyle giriş.</li><li><strong>Type 3 (Network):</strong> Paylaşım, SMB veya ağ üzerinden kimlik doğrulama. İnternete açık sunuculardaki şifre denemelerinin çoğu burada görülür. Ağ düzeyinde kimlik doğrulama (NLA) açık RDP sunucularında başarısız RDP girişleri de genellikle Type 3 olarak düşer.</li><li><strong>Type 4 (Batch) ve Type 5 (Service):</strong> Zamanlanmış görev ve servis hesapları. Bu türlerde 4625 görmek çoğu zaman şifresi değişmiş ama görevde güncellenmemiş bir hesap demektir.</li><li><strong>Type 10 (RemoteInteractive):</strong> NLA kapalıyken RDP oturumu.</li></ul>
<h2>Brute Force, Password Spraying ve Kullanıcı Taraması</h2>
<ul><li><strong>Brute force:</strong> Tek hesaba çok sayıda deneme. Sub Status çoğunlukla 0xC000006A, kısa süre içinde hesap kilitlenir ve <a href="/event-id/4740-hesap-kilitleme">Event ID 4740</a> düşer.</li><li><strong>Password spraying:</strong> Tek kaynaktan çok sayıda hesaba birer ikişer deneme. Kilitlenme eşiğinin altında kaldığı için tek hesaba bakan kurallar bunu kaçırır; kaynak IP başına farklı kullanıcı sayısına bakmak gerekir.</li><li><strong>Kullanıcı adı taraması:</strong> 0xC0000064 kodlu denemelerin yoğunlaşması. Saldırgan hangi hesapların var olduğunu öğrenmeye çalışır.</li><li><strong>En kritik an:</strong> Aynı kaynaktan bir dizi 4625 sonrasında başarılı bir <a href="/wiki/windows-event-id-4624-analizi-nasil-yapilir">Event ID 4624 (başarılı oturum açma)</a> gelmesi. Bu, şifrenin bulunduğu anlamına gelebilir.</li></ul>
<h2>4625 Kaydı Nasıl Açılır?</h2>
<p>Gelişmiş denetim ilkesinde <strong>Logon/Logoff &gt; Audit Logon</strong> alt kategorisinin <strong>Failure</strong> seçeneği açık olmalıdır. Komut satırından kontrol etmek ve açmak için:</p>
<pre><code>auditpol /get /subcategory:"Logon"
auditpol /set /subcategory:"Logon" /failure:enable</code></pre>
<p>Etki alanı hesaplarında kayıt, girişin denendiği makinede oluşur. Bu yüzden yalnızca Domain Controller loglarını değil, internete açık sunucuların ve RDP sunucularının loglarını da merkeze toplamak gerekir.</p>
<h2>ACKLOG'da Sorgu Örnekleri</h2>
<p>Password spraying adayı: 10'dan fazla farklı hesabı deneyen kaynak IP adresleri.</p><pre><code>EventID=4625 | agg count, dc(TargetUserName) as Kullanici by IpAddress | where Kullanici &gt; 10 | sort - Kullanici</code></pre>
<p>En çok başarısız giriş alan hesaplar ve hata nedenleri:</p><pre><code>EventID=4625 | agg count by TargetUserName, SubStatus, LogonType | sort - count | size 20</code></pre>
<h2>İlişkili Olay Kimlikleri</h2><ul><li><a href="/wiki/windows-event-id-4624-analizi-nasil-yapilir">Event ID 4624 (başarılı oturum açma)</a>: Başarısız denemelerden sonra gelen başarılı giriş en önemli sinyaldir.</li><li><a href="/event-id/4740-hesap-kilitleme">Event ID 4740 (hesap kilitlenmesi)</a>: Tek hesaba yoğun denemenin sonucu.</li><li><a href="/event-id/4776-ntlm-dogrulama">Event ID 4776 (NTLM doğrulama)</a>: Domain Controller tarafında aynı denemenin izi.</li><li><a href="/wiki/brute-force-saldirisi-tespit-kurallari">Brute force saldırısı tespit kuralları</a>: Eşik ve korelasyon örnekleri.</li></ul>
    `,
    faqs: [
      { question: "Kaç başarısız deneme brute force sayılır?", answer: "ACKLOG varsayılan kuralı, 5 dakika içinde aynı kaynaktan 10+ başarısız deneme geldiğinde alarm üretir. Bu eşik değerler, kurumunuzun ihtiyacına göre özelleştirilebilir." },
      { question: "4625 olayları çok fazla gürültü üretir, nasıl filtrelenir?", answer: "ACKLOG, servis hesapları ve bilinen iç ağ kaynaklarını beyaz listeye almanıza olanak tanır. Böylece yalnızca gerçek tehdit göstergeleri alarm üretir." },
      { question: "Event ID 4625 neden Logon Type 3 gösteriyor, ben RDP ile bağlanmıştım?", answer: "RDP sunucusunda ağ düzeyinde kimlik doğrulama (NLA) açıksa kimlik bilgileri oturum açılmadan önce ağ üzerinden doğrulanır. Bu yüzden başarısız RDP denemeleri çoğunlukla Logon Type 3 olarak kaydedilir; Type 10 genellikle NLA kapalı sunucularda görülür." },
      { question: "Status 0xC000006D ile Sub Status 0xC000006A arasındaki fark nedir?", answer: "0xC000006D genel 'oturum açılamadı' kodudur ve tek başına nedeni söylemez. Sub Status 0xC000006A ise kullanıcı adının doğru, şifrenin yanlış olduğunu gösterir. Analizde her zaman Sub Status alanına bakılmalıdır." },
      { question: "Source Network Address boş ya da '-' ise kaynağı nasıl bulurum?", answer: "Yerel girişlerde (Type 2) ve bazı servis kaynaklı denemelerde adres boş kalır. Bu durumda Caller Process Name alanı denemeyi yapan programı gösterir. Etki alanı hesaplarında Domain Controller'daki 4771 (Kerberos) ve 4776 (NTLM) kayıtları da kaynağı bulmaya yardım eder." }
    ]
  },
  "4672-admin-yetkisi-atama": {
    title: "Event ID 4672 Nedir? Özel Ayrıcalık (Admin) Ataması | ACKLOG",
    description: "Windows Event ID 4672 nedir? Bir oturuma SeDebugPrivilege gibi yönetici ayrıcalıkları atandığında oluşan kayıt, kritik ayrıcalıklar ve izleme yolu.",
    badge: "Event ID Referans",
    publishedAt: "2026-06-16",
    updatedAt: "2026-12-16",
    heroTitle: "Event ID 4672: Admin Yetkisi Atanması",
    heroSubtitle: "Bir kullanıcıya yönetici düzeyinde ayrıcalık verildiğinde oluşur. Privilege escalation tespiti için kritiktir.",
    shortAnswer: "Event ID 4672, bir oturum açma işlemi sırasında kullanıcıya SeDebugPrivilege, SeBackupPrivilege gibi yönetici düzeyinde ayrıcalıklar atandığında oluşturulur. Normal kullanıcılarda bu olay görülmemelidir. ACKLOG, admin dışı hesaplarda 4672 olayı tespit ettiğinde otomatik privilege escalation alarmı üretir.",
    technicalSummary: [
      "SeDebugPrivilege: İşlem belleğine erişim yetkisi (mimikatz gibi araçlar kullanır).",
      "SeBackupPrivilege: Tüm dosyalara okuma yetkisi (veri sızdırma riski).",
      "SeTakeOwnershipPrivilege: Herhangi bir nesnenin sahipliğini alma yetkisi.",
      "Admin dışı kullanıcıda 4672 → Privilege Escalation alarmı."
    ],
    resultParagraph: "Event ID 4672, yetki yükseltme saldırılarının (privilege escalation) en güvenilir göstergesidir. ACKLOG, bu olayları kullanıcı profilleriyle karşılaştırarak yalnızca anormal yetki atamalarında alarm üretir.",
    content: `
      <h2>Event ID 4672 ve Yetki Yükseltme</h2>
      <p>Windows işletim sisteminde bir kullanıcı oturum açtığında, hesabına atanmış özel ayrıcalıklar (privileges) kontrol edilir. Eğer kullanıcıya yönetici düzeyinde ayrıcalıklar atanmışsa, Event ID 4672 kaydedilir.</p>
      <h3>Kritik Ayrıcalıklar</h3>
      <p><strong>SeDebugPrivilege:</strong> Bu ayrıcalık, çalışan işlemlerin bellek alanına erişim sağlar. Saldırganlar, mimikatz gibi araçlarla bu yetkiyi kullanarak bellekteki şifreleri çalar (credential dumping).</p>
      <p><strong>SeImpersonatePrivilege:</strong> Başka bir kullanıcının kimliğine bürünme yetkisi. Token impersonation saldırılarında kullanılır.</p>
      <h3>ACKLOG ile İzleme Stratejisi</h3>
      <p>ACKLOG, organizasyondaki kullanıcıları profiller ve hangi hesapların admin yetkisine sahip olması gerektiğini öğrenir (baseline). Normal profili dışında bir hesapta 4672 olayı görüldüğünde, bu durumu yetki yükseltme girişimi olarak değerlendirir ve alarm üretir.</p>
      <h2>4672 Yetki Verildiğini Değil, Yetkili Bir Girişi Gösterir</h2>
<p>Adı yanıltıcı olsa da Event ID 4672, bir hesaba yeni yetki tanındığını göstermez. Hassas ayrıcalıklara sahip bir hesap oturum açtığında, o oturuma ait erişim belirtecinde (token) bu ayrıcalıkların bulunduğunu kaydeder. Bu yüzden her yönetici girişinde <a href="/wiki/windows-event-id-4624-analizi-nasil-yapilir">Event ID 4624 (başarılı oturum açma)</a> ile hemen ardından 4672 oluşur. İki kaydı birbirine bağlayan alan <strong>Logon ID</strong> değeridir: 4672'deki Logon ID, 4624'teki New Logon bölümündeki Logon ID ile aynıdır.</p>
<h2>Örnek Event ID 4672 Kaydı</h2>
<pre><code>Special privileges assigned to new logon.

Subject:
    Security ID:        CORP\\it.admin
    Account Name:       it.admin
    Account Domain:     CORP
    Logon ID:           0x3E7A21C

Privileges:             SeSecurityPrivilege
                        SeBackupPrivilege
                        SeRestorePrivilege
                        SeTakeOwnershipPrivilege
                        SeDebugPrivilege
                        SeSystemEnvironmentPrivilege
                        SeLoadDriverPrivilege
                        SeImpersonatePrivilege
                        SeDelegateSessionUserImpersonatePrivilege
                        SeEnableDelegationPrivilege</code></pre>
<h2>Hangi Ayrıcalık Ne İşe Yarar?</h2>
<table><thead><tr><th>Ayrıcalık</th><th>Ne sağlar?</th><th>Saldırıda nasıl kullanılır?</th></tr></thead><tbody><tr><td>SeDebugPrivilege</td><td>Başka süreçlerin belleğine erişim</td><td>LSASS belleğinden parola özetlerini çekmek</td></tr><tr><td>SeBackupPrivilege</td><td>Dosya izinlerini atlayarak okuma</td><td>SAM, SYSTEM veya NTDS.dit dosyasını kopyalamak</td></tr><tr><td>SeRestorePrivilege</td><td>Dosya izinlerini atlayarak yazma</td><td>Sistem dosyalarını değiştirmek</td></tr><tr><td>SeTakeOwnershipPrivilege</td><td>Herhangi bir nesnenin sahipliğini alma</td><td>Korunan dosya ve anahtarlara erişmek</td></tr><tr><td>SeLoadDriverPrivilege</td><td>Çekirdek sürücüsü yükleme</td><td>Açığı olan sürücüyle güvenlik yazılımını kapatmak</td></tr><tr><td>SeImpersonatePrivilege</td><td>Başka bir kimliğe bürünme</td><td>Servis hesabından SYSTEM yetkisine yükselmek</td></tr><tr><td>SeTcbPrivilege</td><td>İşletim sisteminin parçası gibi davranma</td><td>İstenen kimlikle belirteç üretmek</td></tr></tbody></table>
<h2>Gürültüyü Ayıklamak</h2>
<p>4672 bir Windows ortamında en sık görülen kayıtlardan biridir. Hacmin büyük kısmı SYSTEM hesabından, adı <strong>$</strong> ile biten bilgisayar hesaplarından ve servis hesaplarından gelir. Anlamlı izleme için bu hesaplar ayrılır, geriye kalan kişisel hesaplar ise beklenen yönetici listesiyle karşılaştırılır. Listede olmayan bir kişisel hesapta 4672 görülmesi, ya fazla yetki verilmiş bir hesaba ya da ele geçirilmiş bir hesaba işaret eder.</p>
<h2>4672 Kaydı Nasıl Açılır?</h2>
<p>Gelişmiş denetim ilkesinde <strong>Logon/Logoff &gt; Audit Special Logon</strong> alt kategorisinin <strong>Success</strong> seçeneği açık olmalıdır:</p>
<pre><code>auditpol /set /subcategory:"Special Logon" /success:enable</code></pre>
<h2>ACKLOG'da Sorgu Örnekleri</h2>
<p>SYSTEM ve bilgisayar hesapları dışındaki yetkili girişler; en çok makinede yetkili oturum açan hesaplar üstte:</p><pre><code>EventID=4672 SubjectUserName!=SYSTEM | where SubjectUserName notendswith ["$"] | agg count, dc(Hostname) as Makine by SubjectUserName | sort - Makine</code></pre>
<p>SeDebugPrivilege içeren oturumlar hangi hesaplara ait?</p><pre><code>EventID=4672 | where PrivilegeList contains ["SeDebugPrivilege"] | agg count, dc(Hostname) as Makine by SubjectUserName | sort - count</code></pre>
<h2>İlişkili Olay Kimlikleri</h2><ul><li><a href="/wiki/windows-event-id-4624-analizi-nasil-yapilir">Event ID 4624 (başarılı oturum açma)</a>: Aynı Logon ID ile 4672'den hemen önce oluşur.</li><li><a href="/event-id/4688-yeni-islem-olusturma">Event ID 4688 (yeni süreç)</a>: Yetkili oturumda hangi komutların çalıştığını gösterir.</li><li><a href="/event-id/4728-guvenlik-grubuna-uye-ekleme">Event ID 4728 (gruba üye ekleme)</a>: Bir hesap yönetici grubuna eklendikten sonra 4672 üretmeye başlar.</li></ul>
    `,
    faqs: [
      { question: "4672 olayı her admin girişinde mi oluşur?", answer: "Evet, Domain Admin veya yerel admin hesaplarıyla her oturum açmada 4672 kaydedilir. ACKLOG, bilinen admin hesaplarını beyaz listeye alarak yalnızca beklenmeyen yetki atamalarında alarm üretir." },
      { question: "Event ID 4672 ile 4624 arasındaki ilişki nedir?", answer: "Yetkili bir hesap oturum açtığında önce 4624 (başarılı giriş), hemen ardından 4672 oluşur. İkisi aynı Logon ID değerini taşır; bu değerle hangi girişin yetkili olduğu bulunur." },
      { question: "Bilgisayar hesapları ($) ve SYSTEM için 4672 normal mi?", answer: "Evet. Domain Controller'larda bilgisayar hesapları ve tüm makinelerde SYSTEM hesabı sürekli 4672 üretir. Bu kayıtlar izlemede ayrılmalı, inceleme kişisel hesaplara odaklanmalıdır." }
    ]
  },
  "4720-kullanici-hesabi-olusturma": {
    title: "Event ID 4720 Nedir? Yeni Kullanıcı Hesabı Logu | ACKLOG",
    description: "Windows Event ID 4720 nedir? Yeni kullanıcı hesabı açıldığında oluşan kayıt, saldırganın gizli hesap açma senaryosu ve SIEM ile takip edilecek olaylar.",
    badge: "Event ID Referans",
    publishedAt: "2026-06-16",
    updatedAt: "2026-12-16",
    heroTitle: "Event ID 4720: Kullanıcı Oluşturma",
    heroSubtitle: "Active Directory veya yerel makinede yeni kullanıcı hesabı oluşturulduğunda kaydedilir.",
    shortAnswer: "Event ID 4720, bir kullanıcı hesabı oluşturulduğunda Windows Security loguna yazılır. Saldırganlar, sisteme kalıcı erişim (persistence) sağlamak için gizli arka kapı hesapları oluştururlar. ACKLOG, onaylanmamış hesap oluşturma işlemlerini anlık tespit eder.",
    technicalSummary: [
      "Yeni oluşturulan hesabın kullanıcı adı, SID ve oluşturan admin bilgisi loglanır.",
      "Mesai dışı saatlerde oluşturulan hesaplar otomatik alarm üretir.",
      "AD dışında yerel makinede oluşturulan hesaplar ayrıca işaretlenir.",
      "Oluşturma sonrası hemen admin grubuna ekleme (4728/4732) korelasyonu."
    ],
    resultParagraph: "Yetkisiz kullanıcı hesabı oluşturma, saldırganların sisteme kalıcı erişim sağlama tekniğidir. ACKLOG, bu olayları oluşturan kişi ve zaman bazında analiz ederek şüpheli hesap oluşturmalarını anında yakalar.",
    content: `
      <h2>Event ID 4720 ve Persistence Saldırıları</h2>
      <p>Bir siber saldırgan sisteme ilk erişimi elde ettikten sonraki en kritik adım, kalıcı erişim (persistence) sağlamaktır. Bunun en yaygın yolu, yeni bir kullanıcı hesabı oluşturmak ve bu hesaba yönetici yetkileri vermektir.</p>
      <h3>Tehdit Senaryosu</h3>
      <p>Saldırgan, ele geçirdiği admin yetkisiyle gece 03:00'da "svc_backup" gibi meşru görünen bir servis hesabı oluşturur. Ardından bu hesabı Domain Admins grubuna ekler. Ertesi gün kendi erişimi kesilse bile, oluşturduğu arka kapı hesabı üzerinden sisteme dönebilir.</p>
      <h3>ACKLOG Korelasyon Zinciri</h3>
      <p>ACKLOG, şu olayları zincirleme olarak izler: Event ID 4720 (hesap oluşturma) → Event ID 4728 veya 4732 (gruba ekleme) → Event ID 4624 (yeni hesapla giriş). Bu üç olay kısa süre içinde gerçekleşirse, "Persistence Saldırısı" alarmı üretilir.</p>
      <h2>Örnek Event ID 4720 Kaydı</h2>
<p>Kaydın Subject bölümü hesabı kimin açtığını, New Account bölümü açılan hesabı, Attributes bölümü ise hesabın başlangıç ayarlarını gösterir.</p>
<pre><code>A user account was created.

Subject:
    Security ID:            CORP\\it.admin
    Account Name:           it.admin
    Account Domain:         CORP
    Logon ID:               0x4A3F1B2

New Account:
    Security ID:            CORP\\svc_backup2
    Account Name:           svc_backup2
    Account Domain:         CORP

Attributes:
    SAM Account Name:       svc_backup2
    Display Name:           &lt;value not set&gt;
    User Principal Name:    svc_backup2@corp.local
    Home Directory:         &lt;value not set&gt;
    Script Path:            &lt;value not set&gt;
    Password Last Set:      &lt;never&gt;
    Account Expires:        &lt;never&gt;
    Primary Group ID:       513
    Old UAC Value:          0x0
    New UAC Value:          0x15
    User Account Control:
        Account Disabled
        'Password Not Required' - Enabled
        'Normal Account' - Enabled
    SID History:            -
    Logon Hours:            All</code></pre>
<h2>Hesap Açılınca Hangi Kayıtlar Peş Peşe Düşer?</h2>
<p>Active Directory Users and Computers ile açılan bir hesap önce devre dışı olarak oluşturulur, sonra etkinleştirilir ve şifresi atanır. Bu yüzden yukarıdaki örnekte hesap "Account Disabled" görünür. Normal bir hesap açılışında birkaç saniye içinde şu kayıtlar oluşur:</p>
<ul><li><strong>4720:</strong> Hesap oluşturuldu.</li><li><strong>4722:</strong> Hesap etkinleştirildi.</li><li><strong>4724:</strong> Şifre sıfırlandı (ilk şifre atandı).</li><li><strong>4738:</strong> Hesap özellikleri değiştirildi.</li></ul>
<p>Bunların ardından gelen <a href="/event-id/4728-guvenlik-grubuna-uye-ekleme">Event ID 4728 veya 4732 (gruba üye ekleme)</a> ve yeni hesapla yapılan ilk <a href="/wiki/windows-event-id-4624-analizi-nasil-yapilir">Event ID 4624 (başarılı oturum açma)</a> incelemenin devamıdır.</p>
<h2>Domain Hesabı mı, Yerel Hesap mı?</h2>
<p>Etki alanı hesabı açıldığında 4720 işlemi yapan Domain Controller'da kaydedilir. <strong>net user /add</strong> gibi bir komutla bir sunucuda ya da bilgisayarda yerel hesap açılırsa kayıt yalnızca o makinenin Security logunda oluşur. Saldırganların sık kullandığı yerel arka kapı hesaplarını görmek için sunucuların loglarını da merkeze toplamak gerekir. Kayıttaki Account Domain alanı etki alanı adı yerine makine adını gösteriyorsa hesap yereldir.</p>
<h2>Hangi 4720 Kayıtları Şüphelidir?</h2>
<ul><li>Hesabı açan kişi (Subject) kimlik yönetimi ekibinde değilse.</li><li>Mesai dışında ya da hafta sonu açılan hesaplar.</li><li>Sunucu veya iş istasyonunda açılan yerel hesaplar.</li><li>"admin", "support", "svc_" gibi meşru görünmeye çalışan ama talep kaydı olmayan adlar.</li><li>Açıldıktan kısa süre sonra yönetici grubuna eklenen ya da kısa süre içinde silinen (4726) hesaplar.</li><li>'Password Not Required' bayrağı açık kalan veya Account Expires değeri boş bırakılan hesaplar.</li></ul>
<h2>4720 Kaydı Nasıl Açılır?</h2>
<p>Gelişmiş denetim ilkesinde <strong>Account Management &gt; Audit User Account Management</strong> alt kategorisinin <strong>Success</strong> seçeneği açık olmalıdır. Aynı alt kategori 4722, 4724, 4726, 4738 ve 4740 kayıtlarını da üretir.</p>
<pre><code>auditpol /set /subcategory:"User Account Management" /success:enable</code></pre>
<h2>ACKLOG'da Sorgu Örnekleri</h2>
<p>Seçilen dönemde açılan hesaplar ve hesabı açan kişi:</p><pre><code>EventID=4720 | table EventTime, Hostname, SubjectUserName, TargetUserName</code></pre>
<p>Aynı dönemde hem açılıp hem silinen hesaplar (kısa ömürlü hesaplar):</p><pre><code>EventID=[4720, 4726] | agg count where EventID = 4720 as Acilan, count where EventID = 4726 as Silinen by TargetUserName | where Silinen &gt; 0</code></pre>
<h2>İlişkili Olay Kimlikleri</h2><ul><li><a href="/event-id/4728-guvenlik-grubuna-uye-ekleme">Event ID 4728 (güvenlik grubuna üye ekleme)</a>: Yeni hesabın yetki kazandığı an.</li><li><a href="/wiki/windows-event-id-4624-analizi-nasil-yapilir">Event ID 4624 (başarılı oturum açma)</a>: Yeni hesapla yapılan ilk giriş.</li><li><a href="/wiki/domain-admin-yetkisi-verilen-kullanicilari-bulma">Domain Admin yetkisi verilen kullanıcıları bulma</a>: Mevcut yetkili hesapların listesini çıkarma.</li></ul>
    `,
    faqs: [
      { question: "IT departmanının oluşturduğu hesaplar nasıl ayrıştırılır?", answer: "ACKLOG, onaylı IT yöneticilerini ve iş saatlerini beyaz listeye alır. Yalnızca tanımsız kaynaklardan veya anormal saatlerde oluşturulan hesaplar alarm üretir." },
      { question: "Event ID 4720 hangi bilgisayarda oluşur?", answer: "Etki alanı hesaplarında hesabı oluşturan Domain Controller'da, yerel hesaplarda ise hesabın açıldığı makinede oluşur. Yerel hesapları görmek için sunucu ve bilgisayar loglarının da toplanması gerekir." },
      { question: "Yeni açılan hesap neden \"Account Disabled\" görünüyor?", answer: "Active Directory Users and Computers hesabı önce devre dışı oluşturur, ardından şifreyi atayıp etkinleştirir. Bu nedenle 4720'yi birkaç saniye içinde 4722 (etkinleştirme) ve 4724 (şifre atama) kayıtları izler." }
    ]
  },
  "4740-hesap-kilitleme": {
    title: "Event ID 4740 Nedir? Hesabı Kilitleyen Cihazı Bulma | ACKLOG",
    description: "Windows Event ID 4740 nedir? Caller Computer Name ile hesabın hangi bilgisayardan kilitlendiğini bulma, kök neden analizi ve toplu kilitlenme.",
    badge: "Event ID Referans",
    publishedAt: "2026-06-16",
    updatedAt: "2026-12-16",
    heroTitle: "Event ID 4740: Hesap Kilitlenme",
    heroSubtitle: "Bir kullanıcı hesabı kilitlendiğinde Domain Controller'da oluşur. Brute force'un sonuç göstergesidir.",
    shortAnswer: "Event ID 4740, Active Directory'de bir kullanıcı hesabı kilitlendiğinde Domain Controller üzerinde kaydedilir. Hesap kilitlenmeleri, brute force saldırısının başarılı sonucu veya kullanıcının eski şifresini kullanan bir uygulamanın varlığına işaret eder. ACKLOG, kilitleme kaynağını (Caller Computer Name) analiz ederek kök nedeni hızla belirlemenizi sağlar.",
    technicalSummary: [
      "Kilitlenme kaynağını gösteren 'Caller Computer Name' alanı analiz edilir.",
      "Aynı anda birden fazla hesap kilitlenirse toplu brute force alarmı üretilir.",
      "Kilitlenme öncesi 4625 olaylarıyla korelasyon kurularak kaynak IP tespit edilir.",
      "VIP kullanıcı hesaplarının kilitlenmesinde öncelikli alarm üretilir."
    ],
    resultParagraph: "Hesap kilitlenmeleri genellikle iş kesintisine neden olur. ACKLOG, Event ID 4740'ı 4625 olaylarıyla ilişkilendirerek kilitlenmenin bir saldırıdan mı yoksa yapılandırma hatasından mı kaynaklandığını hızla ayırt eder.",
    content: `
      <h2>Hesap Kilitlenme: Saldırı mı, Yapılandırma Hatası mı?</h2>
      <p>Active Directory ortamlarında hesap kilitlenmeleri en sık karşılaşılan destek taleplerinden biridir. Kilitlenmenin kaynağı; bir brute force saldırısı, eski şifreyi kullanan bir mobil cihaz veya yanlış yapılandırılmış bir servis hesabı olabilir.</p>
      <h3>Kök Neden Analizi</h3>
      <p>ACKLOG, Event ID 4740 logundaki <strong>Caller Computer Name</strong> alanını kullanarak kilitlenmenin hangi makineden kaynaklandığını anında belirler. Bu bilgi, kilitlenmenin kaynağını dakikalar yerine saniyeler içinde bulmanızı sağlar.</p>
      <h3>Toplu Kilitlenme Senaryosu</h3>
      <p>Eğer 10 dakika içinde 5+ farklı kullanıcı hesabı kilitlenirse, bu durum organizasyona yönelik koordineli bir brute force saldırısına işaret eder. ACKLOG, bu senaryoyu "Toplu Hesap Kilitlenme" olarak sınıflandırır ve kritik alarm seviyesine yükseltir.</p>
      <h2>Örnek Event ID 4740 Kaydı</h2>
<pre><code>A user account was locked out.

Subject:
    Security ID:            SYSTEM
    Account Name:           DC01$
    Account Domain:         CORP
    Logon ID:               0x3E7

Account That Was Locked Out:
    Security ID:            CORP\\ayse.kaya
    Account Name:           ayse.kaya

Additional Information:
    Caller Computer Name:   LAPTOP-AYSE</code></pre>
<p>Subject bölümünde kilitleyen kişi değil, kilitleme işlemini yapan Domain Controller görünür. Asıl ipucu <strong>Caller Computer Name</strong> alanıdır: yanlış şifre denemesinin hangi bilgisayardan geldiğini gösterir. Olayın XML görünümünde bu bilgi <strong>TargetDomainName</strong> alanında durur; log toplayan ve SIEM'e aktaran araçlarda da çoğunlukla bu adla görülür.</p>
<h2>4740 Hangi Domain Controller'da Oluşur?</h2>
<p>Hesap kilitlenmesi PDC Emulator rolündeki Domain Controller'a iletilir. Bu yüzden 4740 kaydını aramaya PDC Emulator'dan başlamak en hızlı yoldur; rolün hangi sunucuda olduğu <strong>netdom query fsmo</strong> komutuyla görülür. Tüm Domain Controller logları merkezde toplanıyorsa bu ayrıma gerek kalmaz.</p>
<h2>Kilitlenmenin Kaynağını Bulma Adımları</h2>
<ul><li><strong>Caller Computer Name doluysa:</strong> O bilgisayarda kayıtlı eski şifreleri kontrol edin: Windows Kimlik Bilgileri Yöneticisi, eşlenmiş ağ sürücüleri, kullanıcının hesabıyla çalışan servisler ve zamanlanmış görevler, bağlantısı kopmuş ama kapanmamış RDP oturumları.</li><li><strong>Caller Computer Name bir sunucuysa:</strong> Exchange, VPN ya da RADIUS sunucusu gibi kimlik doğrulamayı başkası adına yapan sistemler görünür. Örneğin eski şifreyi deneyen telefon, posta sunucusunun adıyla kayda geçer. Bu durumda o sunucunun kendi loglarındaki istemci adresine bakılır.</li><li><strong>Caller Computer Name boşsa:</strong> Domain Controller'daki 4771 (Kerberos ön kimlik doğrulama hatası) kaydının Client Address alanı ve <a href="/event-id/4776-ntlm-dogrulama">4776 (NTLM doğrulama)</a> kaydının Source Workstation alanı kaynağı gösterir.</li><li><strong>Kaynak makinede:</strong> <a href="/event-id/4625-basarisiz-oturum-acma">Event ID 4625</a> kayıtlarındaki Caller Process Name alanı, eski şifreyi deneyen programı gösterir.</li></ul>
<h2>Saldırı mı, Eski Şifre mi?</h2>
<ul><li>Tek hesap, tek kaynak bilgisayar ve şifre değişikliğinden hemen sonra başlayan kilitlenmeler çoğunlukla eski şifreyi saklayan bir cihaz veya servistir.</li><li>Aynı kaynaktan çok sayıda farklı hesabın kilitlenmesi, şifre deneme saldırısına ya da birçok kullanıcının ortak kullandığı hatalı yapılandırılmış bir sisteme işaret eder.</li><li>Kaynak, kurumda tanınmayan bir makine adıysa ya da internete açık bir sunucuysa olay saldırı olarak ele alınmalıdır.</li></ul>
<h2>4740 Kaydı Nasıl Açılır?</h2>
<p>4740, <strong>Account Management &gt; Audit User Account Management</strong> alt kategorisinin <strong>Success</strong> kaydıdır ve Domain Controller'larda açık olmalıdır.</p>
<h2>ACKLOG'da Sorgu Örnekleri</h2>
<p>Hangi hesap hangi bilgisayar yüzünden kaç kez kilitlendi?</p><pre><code>EventID=4740 | agg count by TargetUserName, TargetDomainName as KaynakBilgisayar | sort - count</code></pre>
<p>Birden fazla hesabı kilitleyen kaynak bilgisayarlar (şifre deneme ya da ortak kullanılan hatalı sistem adayı):</p><pre><code>EventID=4740 | agg count, dc(TargetUserName) as Hesap by TargetDomainName as KaynakBilgisayar | where Hesap &gt; 3 | sort - Hesap</code></pre>
<h2>İlişkili Olay Kimlikleri</h2><ul><li><a href="/event-id/4625-basarisiz-oturum-acma">Event ID 4625 (başarısız oturum açma)</a>: Kilitlenmeden önceki denemeler.</li><li><a href="/event-id/4776-ntlm-dogrulama">Event ID 4776 (NTLM doğrulama)</a>: NTLM ile yapılan denemelerin Domain Controller kaydı.</li><li><a href="/wiki/kullanici-hesap-kilitleme-nedenleri">Kullanıcı hesabı kilitlenme nedenleri</a>: Sık görülen kök nedenler.</li></ul>
    `,
    faqs: [
      { question: "Hesap kilitlenme kaynağını nasıl bulurum?", answer: "ACKLOG, Event ID 4740 logundaki Caller Computer Name alanını otomatik olarak ayrıştırır ve dashboard'da gösterir. Tek tıklamayla kilitlenmeye neden olan makineyi görebilirsiniz." },
      { question: "Caller Computer Name alanı neden boş geliyor?", answer: "Kimlik doğrulama isteği bilgisayar adını taşımayan bir yoldan geldiğinde alan boş kalır. Bu durumda Domain Controller'daki 4771 kaydının Client Address alanına ve 4776 kaydının Source Workstation alanına bakılır." },
      { question: "Hesap kilitlenme eşiği kaç olmalı?", answer: "Kurumun parola ilkesine bağlıdır. Çok düşük eşik, eski şifreli cihazlar yüzünden sık kilitlenmeye; çok yüksek eşik ise daha fazla tahmin denemesine izin verir. Eşikten bağımsız olarak password spraying gibi eşiğin altında kalan saldırılar için 4625 kayıtlarının ayrıca izlenmesi gerekir." }
    ]
  },
  "1102-audit-log-temizleme": {
    title: "Event ID 1102 Nedir? Güvenlik Logu Temizlendi Uyarısı | ACKLOG",
    description: "Windows Event ID 1102 nedir? Security logu temizlendiğinde oluşan kayıt, saldırganların iz silme amacı ve logları merkezde toplayarak korumanın yolu.",
    badge: "Event ID Referans",
    publishedAt: "2026-06-16",
    updatedAt: "2026-12-16",
    heroTitle: "Event ID 1102: Log Temizleme",
    heroSubtitle: "Güvenlik logunun temizlendiğini gösteren kritik olay. Saldırganların izlerini silme girişiminin kanıtıdır.",
    shortAnswer: "Event ID 1102, Windows Security loglarının temizlendiğinde (clear) oluşturulur. Meşru senaryolarda log temizleme nadiren yapılır. Saldırganlar, sisteme sızdıktan sonra izlerini silmek için logları temizler. ACKLOG, bu olayı anlık kritik alarm olarak değerlendirir ve temizleme öncesi logların kendi veritabanında güvenli kopyasını saklar.",
    technicalSummary: [
      "Log temizleyen kullanıcının kimliği (Subject) kaydedilir.",
      "Bu olay her zaman kritik alarm seviyesinde değerlendirilir.",
      "ACKLOG, logları gerçek zamanlı topladığı için temizleme öncesi veriler korunur.",
      "KamuSM zaman damgasıyla imzalanan loglar, temizlemeye karşı değiştirilemez."
    ],
    resultParagraph: "Log temizleme, siber saldırıların son aşamasıdır (MITRE ATT&CK: Defense Evasion). ACKLOG, logları anlık olarak merkezi veritabanına aktardığı için saldırgan uç noktadaki logları temizlese bile deliller korunur.",
    content: `
      <h2>Log Temizleme ve Anti-Forensics</h2>
      <p>MITRE ATT&CK çerçevesinde "Indicator Removal: Clear Windows Event Logs" (T1070.001) olarak sınıflandırılan bu teknik, saldırganların sisteme yaptıkları müdahalenin kanıtlarını silmek için kullandıkları yöntemdir.</p>
      <h3>Neden Kritik?</h3>
      <p>Normal IT operasyonlarında güvenlik loglarının temizlenmesi neredeyse hiç gerekmez. Bu olayın gerçekleşmesi, ya bir saldırganın izlerini sildiğine ya da yetkisiz bir kişinin kasıtlı olarak delil karartma yaptığına işaret eder.</p>
      <h3>ACKLOG'un Koruma Mekanizması</h3>
      <p>ACKLOG, Windows Event loglarını gerçek zamanlı olarak merkezi veritabanına aktarır. Saldırgan uç noktadaki logları temizlese bile, ACKLOG'un Columnar Database'inde tüm geçmiş loglar korunur ve KamuSM zaman damgasıyla imzalanır. Bu sayede adli bilişim süreçlerinde delil bütünlüğü garanti altındadır.</p>
      <h2>Örnek Event ID 1102 Kaydı</h2>
<pre><code>The audit log was cleared.

Subject:
    Security ID:    CORP\\it.admin
    Account Name:   it.admin
    Domain Name:    CORP
    Logon ID:       0x2B9C04</code></pre>
<p>Kayıt, Security logunun kaynağı <strong>Microsoft-Windows-Eventlog</strong> tarafından yazılır ve denetim ilkesinden bağımsız olarak her zaman oluşur. Subject bölümü logu kimin temizlediğini, Logon ID ise bu işlemin hangi oturumda yapıldığını gösterir. Aynı Logon ID ile oturumun ne zaman ve nereden açıldığı <a href="/wiki/windows-event-id-4624-analizi-nasil-yapilir">Event ID 4624 (başarılı oturum açma)</a> kaydından bulunur.</p>
<h2>1102 Tek Başına Yeterli Değil</h2>
<p>1102 yalnızca Security logunun temizlendiğini gösterir. Diğer logların temizlenmesi ve logun susturulması başka kimliklerle kaydedilir:</p>
<table><thead><tr><th>Olay</th><th>Log</th><th>Anlamı</th></tr></thead><tbody><tr><td>1102</td><td>Security</td><td>Security logu temizlendi</td></tr><tr><td>104</td><td>System</td><td>System, Application veya başka bir log temizlendi</td></tr><tr><td>1100</td><td>Security</td><td>Olay günlüğü servisi kapandı</td></tr><tr><td>1104</td><td>Security</td><td>Security logu doldu, yeni kayıt yazılamıyor</td></tr></tbody></table>
<p>Bazı saldırı araçları logu temizlemek yerine olay günlüğü servisini çalışamaz hale getirir; bu durumda 1102 hiç oluşmaz. Bu yüzden bir makineden log gelmesinin aniden kesilmesi de 1102 kadar önemli bir sinyal olarak izlenmelidir.</p>
<h2>Loglar Nasıl Temizlenir? (Tespit İçin Bilinmesi Gerekenler)</h2>
<ul><li>Olay Görüntüleyicisi'nde "Günlüğü Temizle" seçeneği.</li><li><strong>wevtutil cl Security</strong> komutu.</li><li>PowerShell'de <strong>Clear-EventLog -LogName Security</strong> veya <strong>wevtutil</strong> çağrısı.</li></ul>
<p>Komut satırı denetimi açıksa bu komutlar <a href="/event-id/4688-yeni-islem-olusturma">Event ID 4688</a> kaydında da görünür. Böylece log temizlendiği anda bile işlemi yapan komut merkezde kalır.</p>
<h2>Neden Merkezi Toplama Şart?</h2>
<p>Log temizlendiğinde makinedeki geçmiş kayıtlar kaybolur. Kayıtlar oluştukları anda merkezi bir sisteme aktarılıyorsa temizleme öncesindeki her olay korunur ve 1102 kaydı, saldırganın son adımı olarak incelemeye eklenir. Bu, MITRE ATT&amp;CK T1070.001 tekniğine karşı en etkili önlemdir.</p>
<h2>ACKLOG'da Sorgu Örneği</h2>
<p>Seçilen dönemde Security logu temizlenen makineler ve işlemi yapan hesap:</p><pre><code>EventID=1102 | table EventTime, Hostname, SubjectUserName</code></pre>
<h2>İlişkili Olay Kimlikleri</h2><ul><li><a href="/event-id/4688-yeni-islem-olusturma">Event ID 4688 (yeni süreç)</a>: Temizleme komutunun kendisi.</li><li><a href="/event-id/7045-yeni-servis-kurulumu">Event ID 7045 (yeni servis)</a>: İz silmeden önce kurulan kalıcılık mekanizmaları.</li><li><a href="/log-kaynagi/windows-event-log">Windows olay loglarını merkezde toplama</a>: WEF, WMI ve ajan seçenekleri.</li></ul>
    `,
    faqs: [
      { question: "Log temizleme her zaman saldırı mı demektir?", answer: "Meşru nedenlerle (disk alanı vb.) log temizleme yapılabilir, ancak bu işlem çok nadirdir ve her durumda soruşturulmalıdır. ACKLOG, bu olayı koşulsuz olarak kritik alarm olarak işaretler." },
      { question: "System logu temizlendiğinde 1102 oluşur mu?", answer: "Hayır. 1102 yalnızca Security logu için oluşur. System, Application ve diğer loglar temizlendiğinde System logunda Event ID 104 kaydedilir." },
      { question: "Event ID 1102 için denetim ilkesi açmak gerekir mi?", answer: "Hayır. 1102 denetim ilkesinden bağımsız olarak her zaman yazılır. Önemli olan, kaydın makine üzerinde silinmeden önce merkezi bir sisteme aktarılmasıdır." }
    ]
  },
  "4688-yeni-islem-olusturma": {
    title: "Event ID 4688 Nedir? Yeni Süreç ve Komut Satırı İzleme | ACKLOG",
    description: "Windows Event ID 4688 nedir? Yeni süreç kaydı, komut satırı denetimini açma ve şifrelenmiş PowerShell, certutil gibi şüpheli komutları yakalama.",
    badge: "Event ID Referans",
    publishedAt: "2026-06-16",
    updatedAt: "2026-12-16",
    heroTitle: "Event ID 4688: Süreç Oluşturma",
    heroSubtitle: "Sistemde çalıştırılan her yeni süreç (process) bu Event ID ile kaydedilir. Zararlı yazılım tespiti için vazgeçilmezdir.",
    shortAnswer: "Event ID 4688, Windows'ta yeni bir süreç (process) oluşturulduğunda kaydedilir. Command Line Auditing etkinleştirildiğinde, çalıştırılan komutun tam metni de loglanır. ACKLOG, powershell.exe -enc, certutil.exe -decode, mshta.exe gibi şüpheli komut kalıplarını otomatik tespit eder.",
    technicalSummary: [
      "Process Command Line: Çalıştırılan komutun tam metni (audit policy gerekir).",
      "Parent Process ID: Süreci başlatan ana sürecin kimliği (process tree).",
      "Şüpheli süreç adları: powershell.exe, cmd.exe, wscript.exe, mshta.exe izleme.",
      "Living-off-the-Land (LOLBins) saldırı tekniklerinin tespiti."
    ],
    resultParagraph: "Event ID 4688 ve Command Line Auditing, modern siber güvenliğin temel taşıdır. ACKLOG, bu verileri MITRE ATT&CK teknikleriyle eşleştirerek zararlı yazılım ve LOLBins saldırılarını anında tespit eder.",
    content: `
      <h2>Süreç İzleme ve Zararlı Komut Tespiti</h2>
      <p>Modern siber saldırılar, çoğunlukla sistemde zaten var olan meşru araçları (Living-off-the-Land Binaries / LOLBins) kötüye kullanarak gerçekleştirilir. PowerShell, certutil, mshta, regsvr32 gibi Windows araçları saldırganlar tarafından zararlı payload indirmek ve çalıştırmak için kullanılır.</p>
      <h3>Command Line Auditing</h3>
      <p>Grup İlkesi'nde "Include command line in process creation events" ayarı etkinleştirildiğinde, Event ID 4688 logları çalıştırılan komutun tam metnini içerir. Bu, tehdit avcılığı (threat hunting) için en değerli veri kaynağıdır.</p>
      <h3>ACKLOG Tespit Kuralları</h3>
      <p>ACKLOG, şu komut kalıplarını otomatik olarak şüpheli işaretler: Base64 encoded PowerShell komutları (-enc, -encodedcommand), certutil ile dosya indirme, mshta ile uzak script çalıştırma, regsvr32 ile DLL yükleme (Squiblydoo tekniği).</p>
      <h2>Örnek Event ID 4688 Kaydı</h2>
<p>Aşağıdaki örnekte bir Word belgesi gizli pencerede, Base64 ile kodlanmış bir PowerShell komutu başlatıyor. Bu, kötü amaçlı makroların en tipik izidir.</p>
<pre><code>A new process has been created.

Creator Subject:
    Security ID:            CORP\\ayse.kaya
    Account Name:           ayse.kaya
    Account Domain:         CORP
    Logon ID:               0x8F3B21

Process Information:
    New Process ID:         0x1f3c
    New Process Name:       C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe
    Token Elevation Type:   %%1938
    Mandatory Label:        Mandatory Label\\Medium Mandatory Level
    Creator Process ID:     0x2a10
    Creator Process Name:   C:\\Program Files\\Microsoft Office\\root\\Office16\\WINWORD.EXE
    Process Command Line:   powershell.exe -nop -w hidden -enc SQBFAFgAIAAoAE4AZQB3AC0A...</code></pre>
<h2>Önemli Alanlar</h2>
<table><thead><tr><th>Alan</th><th>Ne anlatır?</th></tr></thead><tbody><tr><td>New Process Name</td><td>Çalıştırılan programın tam yolu</td></tr><tr><td>Process Command Line</td><td>Programın parametreleriyle birlikte tam komutu (ayrıca açılması gerekir)</td></tr><tr><td>Creator Process Name</td><td>Süreci başlatan ana program; Word'ün PowerShell başlatması gibi anormal ilişkileri gösterir</td></tr><tr><td>Token Elevation Type</td><td>%%1936: tam yetkili belirteç, %%1937: "Yönetici olarak çalıştır" ile yükseltilmiş, %%1938: sınırlı (normal kullanıcı)</td></tr><tr><td>Creator Subject</td><td>Süreci başlatan hesap ve Logon ID; oturumu <a href="/wiki/windows-event-id-4624-analizi-nasil-yapilir">Event ID 4624 (başarılı oturum açma)</a> kaydıyla eşleştirmeye yarar</td></tr></tbody></table>
<h2>4688 ve Komut Satırı Nasıl Açılır?</h2>
<ul><li><strong>Kaydı açmak:</strong> Gelişmiş denetim ilkesinde <strong>Detailed Tracking &gt; Audit Process Creation</strong> alt kategorisinin <strong>Success</strong> seçeneği.</li><li><strong>Komut satırını eklemek:</strong> Computer Configuration &gt; Administrative Templates &gt; System &gt; Audit Process Creation &gt; <strong>Include command line in process creation events</strong> ayarı. Bu ayar açılmazsa Process Command Line alanı boş gelir.</li></ul>
<pre><code>auditpol /set /subcategory:"Process Creation" /success:enable</code></pre>
<p>Komut satırları zaman zaman komuta yazılmış şifreleri de içerebilir. Bu yüzden 4688 loglarına erişim, yalnızca güvenlik ekibiyle sınırlandırılmalıdır. Dosya özeti (hash) ve ana sürecin komut satırı da gerekiyorsa Sysmon'un Event ID 1 kaydı daha zengin bir alternatiftir.</p>
<h2>Hangi 4688 Kayıtları Şüphelidir?</h2>
<ul><li><strong>Ofis programlarının komut yorumlayıcı başlatması:</strong> WINWORD.EXE, EXCEL.EXE veya OUTLOOK.EXE altında cmd.exe, powershell.exe, wscript.exe, mshta.exe.</li><li><strong>Kodlanmış ya da gizli PowerShell:</strong> -enc / -EncodedCommand, -w hidden, IEX ve DownloadString içeren komutlar.</li><li><strong>Windows araçlarıyla dosya indirme:</strong> certutil -urlcache -f, bitsadmin /transfer, mshta http...</li><li><strong>Bellekten parola çekme hazırlığı:</strong> rundll32 ile comsvcs.dll MiniDump çağrısı.</li><li><strong>Fidye yazılımı öncesi temizlik:</strong> vssadmin delete shadows, wmic shadowcopy delete, bcdedit ile kurtarmanın kapatılması, wbadmin delete catalog.</li><li><strong>Keşif komutları:</strong> whoami /all, net group "domain admins" /domain, nltest /dclist: komutlarının kısa sürede art arda çalışması.</li></ul>
<h2>ACKLOG'da Sorgu Örnekleri</h2>
<p>Kodlanmış PowerShell, certutil, mshta veya gölge kopya silme içeren komutlar:</p><pre><code>EventID=4688 | where CommandLine contains ["-enc", "certutil", "mshta", "vssadmin"] | table EventTime, Hostname, SubjectUserName, ParentProcessName, CommandLine</code></pre>
<p>Word, Excel veya Outlook tarafından başlatılan süreçler:</p><pre><code>EventID=4688 | where ParentProcessName endswith ["\\winword.exe", "\\excel.exe", "\\outlook.exe"] | table EventTime, Hostname, SubjectUserName, NewProcessName, CommandLine</code></pre>
<h2>İlişkili Olay Kimlikleri</h2><ul><li><a href="/event-id/7045-yeni-servis-kurulumu">Event ID 7045 (yeni servis)</a>: Komutla kurulan servisler.</li><li><a href="/event-id/4698-zamanlanmis-gorev-olusturma">Event ID 4698 (zamanlanmış görev)</a>: schtasks ile oluşturulan görevler.</li><li><a href="/event-id/1102-audit-log-temizleme">Event ID 1102 (log temizleme)</a>: wevtutil cl ile iz silme.</li><li><a href="/wiki/ransomware-fidye-yazilimi-nasil-bulasir-onlemler">Fidye yazılımı nasıl bulaşır?</a>: Saldırı zincirinin tamamı.</li></ul>
    `,
    faqs: [
      { question: "Command Line Auditing performansı etkiler mi?", answer: "Ek log hacmi oluşturur ancak modern donanımlarda performans etkisi ihmal edilebilir düzeydedir. Güvenlik kazanımı, performans maliyetinden çok daha değerlidir." },
      { question: "Event ID 4688'de komut satırı neden boş geliyor?", answer: "Komut satırı ayrı bir Grup İlkesi ayarıyla eklenir: Administrative Templates > System > Audit Process Creation > Include command line in process creation events. Bu ayar açılmadan 4688 yalnızca program yolunu gösterir." },
      { question: "4688 ile Sysmon Event ID 1 arasındaki fark nedir?", answer: "İkisi de yeni süreci kaydeder. Sysmon Event ID 1 ek olarak dosya özetini (hash), ana sürecin komut satırını ve süreç GUID'ini içerir. Sysmon kurulamayan ortamlarda komut satırı açılmış 4688 iyi bir başlangıçtır." }
    ]
  },
  "7045-yeni-servis-kurulumu": {
    title: "Event ID 7045 Nedir? Yeni Servis Kurulumu Logu | ACKLOG",
    description: "Windows Event ID 7045 nedir? Sisteme yeni servis kurulduğunda oluşan kayıt; Temp klasöründen çalışan ya da rastgele adlı şüpheli servisleri fark etme.",
    badge: "Event ID Referans",
    publishedAt: "2026-06-16",
    updatedAt: "2026-12-16",
    heroTitle: "Event ID 7045: Yeni Servis Kurulumu",
    heroSubtitle: "Sisteme yeni bir Windows servisi kurulduğunda oluşur. Zararlı yazılımların kalıcılık (persistence) yöntemidir.",
    shortAnswer: "Event ID 7045, Windows sisteme yeni bir servis kurulduğunda System loguna kaydedilir. Saldırganlar, zararlı yazılımlarını sistem servisi olarak kurarak her başlangıçta otomatik çalışmasını sağlar. ACKLOG, onaylanmamış servis kurulumlarını anlık olarak tespit eder.",
    technicalSummary: [
      "Servis adı, çalıştırılabilir dosya yolu ve başlangıç tipi loglanır.",
      "Temp veya kullanıcı klasöründen çalışan servisler otomatik alarm üretir.",
      "cmd.exe veya powershell.exe çalıştıran servisler kritik olarak işaretlenir.",
      "Bilinen yazılım beyaz listesi ile false positive oranı minimize edilir."
    ],
    resultParagraph: "Yetkisiz servis kurulumu, zararlı yazılımların en yaygın kalıcılık (persistence) tekniğidir. ACKLOG, Event ID 7045'i beyaz liste ve dosya yolu analizi ile değerlendirerek gerçek tehditleri saniyeler içinde yakalar.",
    content: `
      <h2>Servis Kurulumu ve Persistence</h2>
      <p>Windows servisleri, sistem başlangıcında otomatik olarak çalışır. Saldırganlar bu mekanizmayı kullanarak zararlı yazılımlarını kalıcı hale getirir. MITRE ATT&CK'ta "Create or Modify System Process: Windows Service" (T1543.003) olarak sınıflandırılır.</p>
      <h3>Şüpheli Servis Göstergeleri</h3>
      <p>Şüpheli servis kurulumlarının tipik özellikleri: rastgele veya anlamsız servis adları, C:\\Users\\ veya C:\\Temp\\ gibi geçici klasörlerden çalışan servisler, cmd.exe /c veya powershell.exe ile başlayan ImagePath değerleri, LocalSystem hesabıyla çalışan bilinmeyen servisler.</p>
      <h3>ACKLOG ile İzleme</h3>
      <p>ACKLOG, organizasyondaki meşru yazılım servislerini beyaz listeye alır ve yeni kurulan her servisi bu listeyle karşılaştırır. Listede olmayan bir servis kurulduğunda, dosya yolu ve çalıştırma parametreleri analiz edilerek risk seviyesi belirlenir.</p>
      <h2>Örnek Event ID 7045 Kaydı</h2>
<p>7045, Security logunda değil <strong>System</strong> logunda, <strong>Service Control Manager</strong> kaynağıyla oluşur ve denetim ilkesi gerektirmez. Aşağıdaki kayıt, PsExec ile uzaktan komut çalıştırıldığında hedef makinede oluşan servistir.</p>
<pre><code>A service was installed in the system.

Service Name:       PSEXESVC
Service File Name:  %SystemRoot%\\PSEXESVC.exe
Service Type:       user mode service
Service Start Type: demand start
Service Account:    LocalSystem</code></pre>
<h2>Alanlar Ne Anlatır?</h2>
<table><thead><tr><th>Alan</th><th>XML adı</th><th>Ne anlatır?</th></tr></thead><tbody><tr><td>Service Name</td><td>ServiceName</td><td>Servisin adı</td></tr><tr><td>Service File Name</td><td>ImagePath</td><td>Çalıştırılan dosya ya da komut; incelemenin en önemli alanı</td></tr><tr><td>Service Type</td><td>ServiceType</td><td>user mode service veya kernel mode driver (sürücü)</td></tr><tr><td>Service Start Type</td><td>StartType</td><td>auto start: her açılışta çalışır; demand start: elle başlatılır</td></tr><tr><td>Service Account</td><td>AccountName</td><td>Servisin çalıştığı hesap; LocalSystem en yüksek yetkidir</td></tr></tbody></table>
<h2>Hangi 7045 Kayıtları Şüphelidir?</h2>
<ul><li><strong>Uzaktan çalıştırma izleri:</strong> PSEXESVC gibi uzaktan yönetim araçlarının servisleri, beklenmeyen bir yöneticiden geliyorsa.</li><li><strong>Komut içeren dosya yolu:</strong> ImagePath'te %COMSPEC%, cmd.exe /c, powershell -enc gibi ifadeler. Gerçek servisler bir program dosyasını gösterir, komut satırı içermez.</li><li><strong>Alışılmadık konumlar:</strong> C:\\Users, Temp veya AppData klasörleri ile \\\\127.0.0.1\\ADMIN$ gibi paylaşım yolları.</li><li><strong>Rastgele görünen adlar:</strong> Anlamsız harf dizileri ya da bilinen bir servisin adını taklit eden yazımlar.</li><li><strong>Beklenmeyen sürücü:</strong> Service Type "kernel mode driver" olan yeni kayıtlar. Açığı bilinen bir sürücü yüklenerek güvenlik yazılımının kapatılması yaygın bir tekniktir.</li></ul>
<h2>Security Logundaki Karşılığı: 4697</h2>
<p>Aynı servis kurulumu Security logunda Event ID 4697 olarak da kaydedilebilir; bunun için <strong>System &gt; Audit Security System Extension</strong> alt kategorisinin açık olması gerekir. 4697, servisi kuran hesabı (Subject) gösterdiği için 7045'i tamamlar.</p>
<h2>ACKLOG'da Sorgu Örnekleri</h2>
<p>Seçilen dönemde kurulan tüm servisler:</p><pre><code>EventID=7045 | table EventTime, Hostname, ServiceName, ImagePath, AccountName</code></pre>
<p>Temp, AppData veya Public klasörlerinden ya da komut yorumlayıcıyla çalışan servisler:</p><pre><code>EventID=7045 | where ImagePath contains ["\\Temp\\", "\\AppData\\", "\\Users\\Public\\", "cmd.exe", "powershell"] | table EventTime, Hostname, ServiceName, ImagePath</code></pre>
<h2>İlişkili Olay Kimlikleri</h2><ul><li><a href="/event-id/4688-yeni-islem-olusturma">Event ID 4688 (yeni süreç)</a>: Servisi kuran ve servisin başlattığı komutlar.</li><li><a href="/event-id/4698-zamanlanmis-gorev-olusturma">Event ID 4698 (zamanlanmış görev)</a>: Kalıcılık için kullanılan diğer yaygın yöntem.</li><li><a href="/event-id/4672-admin-yetkisi-atama">Event ID 4672 (yetkili oturum)</a>: Servis kurmak yönetici yetkisi ister.</li></ul>
    `,
    faqs: [
      { question: "Yazılım güncellemeleri de 7045 üretir mi?", answer: "Evet, meşru yazılım kurulumları da yeni servis oluşturabilir. ACKLOG, bilinen yazılım yayıncılarını ve imzalı servisleri beyaz listeye alarak yalnızca bilinmeyen kaynaklardan gelen servislerde alarm üretir." },
      { question: "Event ID 7045 hangi logda bulunur?", answer: "System logunda, Service Control Manager kaynağıyla bulunur. Security loguna bakıldığında görülmez; log toplama ayarlarında System logunun da seçili olması gerekir." },
      { question: "7045 ile 4697 arasındaki fark nedir?", answer: "7045 her zaman System loguna yazılır ama servisi kimin kurduğunu göstermez. 4697 Security loguna yazılır, servisi kuran hesabı gösterir ve Audit Security System Extension denetimi açık olmalıdır." }
    ]
  },
  "4698-zamanlanmis-gorev-olusturma": {
    title: "Event ID 4698 Nedir? Zamanlanmış Görev Oluşturma Logu | ACKLOG",
    description: "Windows Event ID 4698 nedir? Zamanlanmış görev oluşturulduğunda düşen kayıt, saldırganların kalıcılık ve yanal hareket için görevleri kullanması.",
    badge: "Event ID Referans",
    publishedAt: "2026-06-16",
    updatedAt: "2026-12-16",
    heroTitle: "Event ID 4698: Zamanlanmış Görev",
    heroSubtitle: "Yeni bir Scheduled Task oluşturulduğunda kaydedilir. Saldırganların zamanlayıcı ile kalıcılık sağlama yöntemi.",
    shortAnswer: "Event ID 4698, Windows Task Scheduler üzerinden yeni bir zamanlanmış görev oluşturulduğunda kaydedilir. Saldırganlar, zararlı komutları belirli aralıklarla çalıştırmak veya uzak makinelerde kod yürütmek (lateral movement) için scheduled task kullanır. ACKLOG, onaylanmamış görev oluşturma işlemlerini anlık tespit eder.",
    technicalSummary: [
      "Görev adı, çalıştırılacak komut ve zamanlama bilgisi loglanır.",
      "Uzak makinede oluşturulan görevler lateral movement göstergesidir.",
      "PowerShell veya cmd ile script çalıştıran görevler otomatik işaretlenir.",
      "SYSTEM yetkisiyle oluşturulan görevler özel dikkatle izlenir."
    ],
    resultParagraph: "Zamanlanmış görevler, hem persistence hem de lateral movement için kullanılan güçlü bir saldırı tekniğidir. ACKLOG, Event ID 4698'i görev içeriği ve oluşturma bağlamı ile analiz ederek meşru IT operasyonlarını saldırılardan ayırt eder.",
    content: `
      <h2>Zamanlanmış Görevler ve Saldırı Senaryoları</h2>
      <p>Windows Task Scheduler, belirli zamanlarda veya tetikleyicilere göre komut çalıştırmak için kullanılır. Saldırganlar bu mekanizmayı iki ana amaçla kullanır: kalıcılık (persistence) sağlamak ve ağdaki diğer makinelere yayılmak (lateral movement).</p>
      <h3>Lateral Movement ile Scheduled Task</h3>
      <p>Saldırganlar, ele geçirdikleri admin yetkisiyle ağdaki diğer makinelerde uzaktan zamanlanmış görev oluşturabilir (schtasks /create /s REMOTE-PC). Bu teknik, MITRE ATT&CK'ta T1053.005 olarak sınıflandırılır.</p>
      <h3>ACKLOG Tespit Yaklaşımı</h3>
      <p>ACKLOG, yeni oluşturulan her zamanlanmış görevi şu kriterlere göre değerlendirir: görev oluşturan kullanıcı yetkili mi, görev uzak bir makinede mi oluşturuldu, çalıştırılacak komut şüpheli pattern içeriyor mu, görev SYSTEM yetkisiyle mi çalışacak.</p>
      <h2>Örnek Event ID 4698 Kaydı</h2>
<p>Kaydın en değerli kısmı <strong>Task Content</strong> alanıdır: görevin XML tanımı burada yer alır. Tetikleyici (Triggers), çalışacağı hesap (Principals) ve çalıştıracağı komut (Actions) bu XML'den okunur.</p>
<pre><code>A scheduled task was created.

Subject:
    Security ID:        CORP\\it.admin
    Account Name:       it.admin
    Account Domain:     CORP
    Logon ID:           0x5D2A9F1

Task Information:
    Task Name:          \\Microsoft\\Windows\\UpdateCheck
    Task Content:
&lt;Task version="1.2" xmlns="http://schemas.microsoft.com/windows/2004/02/mit/task"&gt;
  &lt;Triggers&gt;
    &lt;BootTrigger&gt;&lt;Enabled&gt;true&lt;/Enabled&gt;&lt;/BootTrigger&gt;
  &lt;/Triggers&gt;
  &lt;Principals&gt;
    &lt;Principal id="Author"&gt;
      &lt;UserId&gt;S-1-5-18&lt;/UserId&gt;
      &lt;RunLevel&gt;HighestAvailable&lt;/RunLevel&gt;
    &lt;/Principal&gt;
  &lt;/Principals&gt;
  &lt;Actions Context="Author"&gt;
    &lt;Exec&gt;
      &lt;Command&gt;C:\\Users\\Public\\update.exe&lt;/Command&gt;
    &lt;/Exec&gt;
  &lt;/Actions&gt;
&lt;/Task&gt;</code></pre>
<p>Bu örnekte görev Microsoft klasöründe meşru bir adla saklanıyor, her açılışta SYSTEM hesabıyla (S-1-5-18) çalışıyor ve herkesin yazabildiği Public klasöründeki bir dosyayı başlatıyor. Üç özellik bir arada görüldüğünde görev mutlaka incelenmelidir.</p>
<h2>4698 Kaydı Nasıl Açılır?</h2>
<p>4698, varsayılan olarak kaydedilmez. Gelişmiş denetim ilkesinde <strong>Object Access &gt; Audit Other Object Access Events</strong> alt kategorisinin <strong>Success</strong> seçeneği açılmalıdır:</p>
<pre><code>auditpol /set /subcategory:"Other Object Access Events" /success:enable</code></pre>
<p>Aynı alt kategori görev yaşam döngüsünün diğer kayıtlarını da üretir: <strong>4699</strong> görev silindi, <strong>4700</strong> görev etkinleştirildi, <strong>4701</strong> görev devre dışı bırakıldı, <strong>4702</strong> görev güncellendi. Denetim açılamayan makinelerde Microsoft-Windows-TaskScheduler/Operational logundaki 106 (görev kaydedildi) ve 141 (görev silindi) kayıtları da kullanılabilir.</p>
<h2>Hangi 4698 Kayıtları Şüphelidir?</h2>
<ul><li>Komutu Temp, AppData veya Users\\Public altından çalışan görevler.</li><li>powershell -enc, mshta, rundll32, regsvr32 ya da cmd /c içeren eylemler.</li><li>SYSTEM hesabıyla (S-1-5-18) ve en yüksek yetkiyle çalışan, açılışta ya da oturum açılışında tetiklenen yeni görevler.</li><li>Microsoft veya bilinen bir güncelleyici adını taklit eden ama yeni oluşturulan görevler.</li><li>Oluşturulduktan birkaç saniye ya da dakika sonra silinen görevler (4698 ardından 4699). Uzaktan komut çalıştıran bazı araçlar görevi oluşturur, çalıştırır ve hemen siler.</li><li>Başka bir makineden oluşturulan görevler: Kayıt hedef makinede oluşur; aynı Logon ID ile eşleşen Logon Type 3 <a href="/wiki/windows-event-id-4624-analizi-nasil-yapilir">Event ID 4624 (başarılı oturum açma)</a> kaydı, isteğin hangi adresten geldiğini gösterir.</li></ul>
<h2>ACKLOG'da Sorgu Örnekleri</h2>
<p>Şüpheli komut ya da konum içeren yeni görevler:</p><pre><code>EventID=4698 | where TaskContent contains ["powershell", "\\AppData\\", "\\Temp\\", "mshta", "rundll32"] | table EventTime, Hostname, SubjectUserName, TaskName</code></pre>
<p>Aynı dönemde hem oluşturulup hem silinen görevler:</p><pre><code>EventID=[4698, 4699] | agg count where EventID = 4698 as Olusturulan, count where EventID = 4699 as Silinen by TaskName | where Silinen &gt; 0</code></pre>
<h2>İlişkili Olay Kimlikleri</h2><ul><li><a href="/event-id/7045-yeni-servis-kurulumu">Event ID 7045 (yeni servis)</a>: Kalıcılık için kullanılan diğer yöntem.</li><li><a href="/event-id/4688-yeni-islem-olusturma">Event ID 4688 (yeni süreç)</a>: schtasks komutunun kendisi ve görevin başlattığı süreç.</li><li><a href="/wiki/windows-event-id-4624-analizi-nasil-yapilir">Event ID 4624 (başarılı oturum açma)</a>: Uzaktan oluşturulan görevlerde kaynağı gösterir.</li></ul>
    `,
    faqs: [
      { question: "IT ekibinin oluşturduğu görevler nasıl ayırt edilir?", answer: "ACKLOG, onaylı IT kullanıcılarını ve bilinen görev adlarını beyaz listeye alır. Yalnızca tanımsız kaynaklardan gelen veya şüpheli komut içeren görevlerde alarm üretir." },
      { question: "Event ID 4698 neden loglarda görünmüyor?", answer: "Varsayılan olarak kapalıdır. Gelişmiş denetim ilkesinde Object Access > Audit Other Object Access Events (Success) açılmadan zamanlanmış görev oluşturma Security loguna yazılmaz." },
      { question: "Görevin hangi komutu çalıştırdığını nereden görürüm?", answer: "4698 kaydındaki Task Content alanı görevin XML tanımını içerir. Actions bölümündeki Command ve Arguments değerleri çalıştırılacak komutu, Principals bölümündeki UserId ise görevin hangi hesapla çalışacağını gösterir." }
    ]
  },
  "4663-dosya-erisim-girisimi": {
    title: "Event ID 4663 Nedir? Dosya Erişim Logu ve SACL Ayarı | ACKLOG",
    description: "Windows Event ID 4663 nedir, nasıl etkinleştirilir? SACL dosya/klasör erişim izleme, toplu dosya kopyalama ve iç tehdit (DLP) tespit kuralları.",
    badge: "Event ID Referans",
    publishedAt: "2026-06-16",
    updatedAt: "2026-12-16",
    heroTitle: "Event ID 4663: Dosya Erişim İzleme",
    heroSubtitle: "Denetlenen bir dosya veya klasöre erişildiğinde oluşur. Veri sızıntısı önleme (DLP) için temel olaydır.",
    shortAnswer: "Event ID 4663, Windows SACL (System Access Control List) ile denetlenen bir nesneye (dosya, klasör, registry anahtarı) erişildiğinde oluşturulur. ACKLOG, hassas dosya paylaşımlarına (finans verileri, HR kayıtları, müşteri veritabanları) yapılan erişimleri izleyerek toplu dosya kopyalama gibi veri sızıntısı girişimlerini tespit eder.",
    technicalSummary: [
      "Erişilen nesne yolu, erişim türü (okuma/yazma/silme) ve kullanıcı bilgisi loglanır.",
      "Kısa sürede çok sayıda dosya erişimi → Toplu veri kopyalama alarmı.",
      "Mesai dışı saatlerde hassas klasörlere erişim otomatik işaretlenir.",
      "USB'ye yazma veya bulut senkronizasyonu ile korelasyon kurulur."
    ],
    resultParagraph: "Dosya erişim izleme, iç tehdit (insider threat) ve veri sızıntısı önlemenin temel bileşenidir. ACKLOG, Event ID 4663'ü kullanıcı davranış profilleriyle karşılaştırarak anormal erişim kalıplarını otomatik tespit eder.",
    content: `
      <h2>Dosya Erişim İzleme ve İç Tehdit</h2>
      <p>Kurumsal verilerin en büyük tehditlerinden biri, yetkili kullanıcıların kasıtlı veya kazara veri sızdırmasıdır (insider threat). Event ID 4663, Windows dosya sistemi denetimi (File System Auditing) etkinleştirildiğinde, izlenen dosyalara her erişimde oluşturulur.</p>
      <h3>Veri Sızıntısı Senaryosu</h3>
      <p>Bir çalışan, işten ayrılmadan önce müşteri veritabanını USB belleğe kopyalamak için dosya paylaşımındaki yüzlerce dosyaya peş peşe erişir. Normal günlük erişim kalıbı 10-20 dosya iken, sızıntı girişiminde bu sayı yüzlerce veya binlerce olabilir.</p>
      <h3>ACKLOG Tespit Kuralları</h3>
      <p>ACKLOG, kullanıcıların dosya erişim profillerini (baseline) oluşturur. Bir kullanıcı normal profilinin 5 katından fazla dosyaya eriştiğinde, "Anormal Dosya Erişimi" alarmı üretilir.</p>
      <h2>Örnek Event ID 4663 Kaydı</h2>
<p>Aşağıdaki kayıt, denetlenen bir klasördeki bordro dosyasının silinmesini gösterir. Kim sildi sorusunun cevabı Subject, hangi dosya sorusunun cevabı Object Name, ne yapıldı sorusunun cevabı ise Accesses ve Access Mask alanlarındadır.</p>
<pre><code>An attempt was made to access an object.

Subject:
    Security ID:        CORP\\mehmet.demir
    Account Name:       mehmet.demir
    Account Domain:     CORP
    Logon ID:           0x1C2B3F4

Object:
    Object Server:      Security
    Object Type:        File
    Object Name:        D:\\Paylasim\\IK\\Bordro\\2026-11-bordro.xlsx
    Handle ID:          0x1a4c

Process Information:
    Process ID:         0x2f4
    Process Name:       C:\\Windows\\explorer.exe

Access Request Information:
    Accesses:           DELETE
    Access Mask:        0x10000</code></pre>
<h2>Access Mask Değerleri</h2>
<table><thead><tr><th>Değer</th><th>Dosyada anlamı</th><th>Klasörde anlamı</th></tr></thead><tbody><tr><td>0x1</td><td>Okuma (ReadData)</td><td>İçeriği listeleme</td></tr><tr><td>0x2</td><td>Yazma (WriteData)</td><td>Dosya oluşturma</td></tr><tr><td>0x4</td><td>Sona ekleme (AppendData)</td><td>Alt klasör oluşturma</td></tr><tr><td>0x100</td><td>Öznitelik değiştirme</td><td>Öznitelik değiştirme</td></tr><tr><td>0x10000</td><td>Silme (DELETE)</td><td>Silme (DELETE)</td></tr><tr><td>0x40000</td><td>İzinleri değiştirme (WRITE_DAC)</td><td>İzinleri değiştirme</td></tr><tr><td>0x80000</td><td>Sahipliği değiştirme (WRITE_OWNER)</td><td>Sahipliği değiştirme</td></tr></tbody></table>
<p>Silme işleminin kesin kanıtı, aynı Handle ID değerini taşıyan <strong>4660 (An object was deleted)</strong> kaydıdır. 4656 nesneye erişim isteğini, 4658 ise erişimin kapandığını gösterir.</p>
<h2>4663 İki Adımda Açılır</h2>
<ul><li><strong>1. Denetim ilkesi:</strong> Gelişmiş denetim ilkesinde <strong>Object Access &gt; Audit File System</strong> alt kategorisinin <strong>Success</strong> seçeneği (gerekirse Failure). Registry için Audit Registry kullanılır.</li><li><strong>2. Klasör denetimi (SACL):</strong> İzlenecek klasörde Özellikler &gt; Güvenlik &gt; Gelişmiş &gt; Denetim sekmesinden izlenecek kullanıcı grubu ve izlenecek işlemler (ör. silme, dosya oluşturma/veri yazma, izin değiştirme) eklenir. Yalnızca ilk adım yapılırsa hiçbir 4663 kaydı oluşmaz.</li></ul>
<pre><code>auditpol /set /subcategory:"File System" /success:enable</code></pre>
<p>Okuma erişimini yoğun kullanılan paylaşımlarda denetlemek çok büyük log hacmi üretir. Okuma denetimini yalnızca kişisel veri, finans ve İK klasörleri gibi gerçekten hassas klasörlerde açmak; diğer klasörlerde silme, yazma ve izin değişikliğiyle yetinmek iyi bir başlangıçtır.</p>
<h2>Erişimin Hangi Bilgisayardan Yapıldığını Bulmak</h2>
<p>4663 kaydında kaynak IP adresi bulunmaz. Ağ paylaşımı üzerinden yapılan erişimlerde kaynak adres, <strong>Detailed File Share</strong> denetimiyle oluşan <strong>5145</strong> kaydında (Source Address ve Relative Target Name alanları) ya da paylaşıma bağlanmayı gösteren <strong>5140</strong> kaydında görülür.</p>
<h2>Kişisel Veri ve Fidye Yazılımı İçin Önemi</h2>
<ul><li>Kişisel veri içeren klasörlere kimin ne zaman eriştiğinin kaydı, KVKK kapsamındaki <a href="/regulasyon/kvkk-teknik-tedbirler-siem">teknik tedbirler</a> için doğrudan kanıttır.</li><li>Fidye yazılımı kısa sürede binlerce dosyaya yazar ve dosyaları yeniden adlandırır ya da siler. Tek bir hesabın dakikalar içinde yüzlerce farklı dosyada yazma ve silme yapması bu davranışın en erken izidir.</li></ul>
<h2>ACKLOG'da Sorgu Örnekleri</h2>
<p>500'den fazla farklı dosyaya erişen hesaplar (toplu kopyalama ya da fidye yazılımı adayı):</p><pre><code>EventID=4663 | agg count, dc(ObjectName) as Dosya by SubjectUserName | where Dosya &gt; 500 | sort - Dosya</code></pre>
<p>Silme işlemleri: kim, hangi dosyayı, hangi programla sildi?</p><pre><code>EventID=4663 AccessMask=0x10000 | table EventTime, SubjectUserName, ObjectName, ProcessName</code></pre>
<h2>İlişkili Olay Kimlikleri</h2><ul><li><a href="/wiki/sunucuda-silinen-dosyalari-kim-sildi">Sunucuda silinen dosyaları kim sildi?</a>: Adım adım inceleme.</li><li><a href="/event-id/4688-yeni-islem-olusturma">Event ID 4688 (yeni süreç)</a>: Dosyalara erişen programın nasıl başladığı.</li><li><a href="/event-id/1102-audit-log-temizleme">Event ID 1102 (log temizleme)</a>: Erişim izlerinin silinmeye çalışılması.</li></ul>
    `,
    faqs: [
      { question: "Tüm dosya erişimleri loglanır mı?", answer: "Hayır, yalnızca Windows SACL ile denetlemeye alınan dosya ve klasörlerdeki erişimler Event ID 4663 olarak loglanır. Hassas veriler içeren paylaşımları seçerek denetlemeye almanız önerilir." },
      { question: "Denetim ilkesini açtım ama 4663 oluşmuyor, neden?", answer: "Audit File System ilkesi tek başına yetmez. İzlenecek klasörün Güvenlik > Gelişmiş > Denetim sekmesinde bir denetim girdisi (SACL) tanımlanmalıdır. Kayıt yalnızca SACL tanımlı nesnelerde oluşur." },
      { question: "Bir dosyanın silindiğini kesin olarak nasıl anlarım?", answer: "Access Mask değeri 0x10000 (DELETE) olan 4663 kaydı silme girişimini gösterir. Silmenin gerçekleştiğini aynı Handle ID değerine sahip 4660 kaydı doğrular." }
    ]
  },
  "4728-guvenlik-grubuna-uye-ekleme": {
    title: "Event ID 4728 Nedir? Güvenlik Grubuna Üye Ekleme | ACKLOG",
    description: "Windows Event ID 4728 nedir? Domain Admins gibi global güvenlik gruplarına üye eklendiğinde oluşan kayıt ve yetki yükseltmeyi zamanında fark etme.",
    badge: "Event ID Referans",
    publishedAt: "2026-06-16",
    updatedAt: "2026-12-16",
    heroTitle: "Event ID 4728: Gruba Üye Ekleme",
    heroSubtitle: "Active Directory'de Domain Admins gibi global bir güvenlik grubuna yeni üye eklendiğinde oluşur.",
    shortAnswer: "Event ID 4728, Active Directory'deki bir güvenlik grubuna (security-enabled global group) yeni bir üye eklendiğinde kaydedilir. Özellikle Domain Admins gibi kritik gruplara ekleme yapılması (Enterprise Admins ve Schema Admins için olay kimliği 4756'dır), yetki yükseltme saldırısının güçlü bir göstergesidir. ACKLOG, kritik gruplardaki değişiklikleri anlık alarm olarak raporlar.",
    technicalSummary: [
      "Eklenen üye, hedef grup ve işlemi yapan admin bilgisi loglanır.",
      "Domain Admins'e ekleme 4728, Enterprise ve Schema Admins'e ekleme 4756, Administrators'a ekleme 4732 ile kaydedilir.",
      "Mesai dışı veya onay sürecisiz ekleme işlemleri otomatik işaretlenir.",
      "Event ID 4729 (üye çıkarma) ile korelasyon kurularak geçici yetki istismarı tespiti."
    ],
    resultParagraph: "Kritik güvenlik gruplarına yapılan yetkisiz ekleme, saldırganların Domain Admin seviyesine yükselmesinin en doğrudan yoludur. ACKLOG, bu olayları değişiklik yönetimi (change management) süreçleriyle karşılaştırarak onaysız değişiklikleri anında yakalar.",
    content: `
      <h2>AD Güvenlik Grupları ve Yetki Yükseltme</h2>
      <p>Active Directory güvenlik grupları, organizasyondaki erişim yetkilerini belirler. Domain Admins grubuna eklenen bir kullanıcı, tüm alan üzerinde tam yetki kazanır. Bu nedenle, güvenlik gruplarındaki değişiklikler en sıkı şekilde izlenmelidir.</p>
      <h3>Tipik Saldırı Senaryosu</h3>
<p>Saldırgan, Domain Admins grubuna üye ekleme yetkisi bulunan bir hesabı (ör. yanlışlıkla bu yetki verilmiş bir yardım masası hesabı) ele geçirir. Gece saatlerinde kendi oluşturduğu bir hesabı Domain Admins grubuna ekler, ihtiyaç duyduğu işlemleri yapar ve dikkat çekmemek için hesabı kısa süre sonra gruptan çıkarır. Loglarda bu, işlemi yapan hesabın normalde grup yönetmediği bir 4728 kaydı ve kısa süre sonra gelen 4729 kaydı olarak görünür.</p>
<h2>Örnek Event ID 4728 Kaydı</h2>
<pre><code>A member was added to a security-enabled global group.

Subject:
    Security ID:        CORP\\helpdesk.ops
    Account Name:       helpdesk.ops
    Account Domain:     CORP
    Logon ID:           0x6E1D2A7

Member:
    Security ID:        CORP\\svc_backup2
    Account Name:       CN=svc_backup2,OU=Servis,DC=corp,DC=local

Group:
    Security ID:        CORP\\Domain Admins
    Group Name:         Domain Admins
    Group Domain:       CORP

Additional Information:
    Privileges:         -</code></pre>
<p>Subject bölümü ekleme işlemini yapan hesabı, Member bölümü eklenen hesabı (ayırt edici adıyla), Group bölümü ise hedef grubu gösterir.</p>
<h2>Hangi Grup Hangi Olay Kimliğini Üretir?</h2>
<table><thead><tr><th>Grup türü</th><th>Ekleme</th><th>Çıkarma</th><th>Kritik örnekler</th></tr></thead><tbody><tr><td>Global</td><td>4728</td><td>4729</td><td>Domain Admins, Group Policy Creator Owners</td></tr><tr><td>Universal</td><td>4756</td><td>4757</td><td>Enterprise Admins, Schema Admins</td></tr><tr><td>Domain local ve yerleşik (Builtin)</td><td>4732</td><td>4733</td><td>Administrators, Account Operators, Backup Operators, Server Operators, DnsAdmins</td></tr></tbody></table>
<p>Bir sunucunun ya da bilgisayarın yerel Administrators grubuna yapılan eklemeler de 4732 üretir, ancak bu kayıt Domain Controller'da değil o makinenin kendi logunda oluşur. Grup adları farklı dildeki kurulumlarda değişebileceği için kritik grupları SID ile izlemek daha güvenilirdir: Domain Admins için RID 512, Schema Admins için 518, Enterprise Admins için 519, yerleşik Administrators için S-1-5-32-544.</p>
<h2>4728 Kaydı Nasıl Açılır?</h2>
<p>Gelişmiş denetim ilkesinde <strong>Account Management &gt; Audit Security Group Management</strong> alt kategorisinin <strong>Success</strong> seçeneği Domain Controller'larda açık olmalıdır:</p>
<pre><code>auditpol /set /subcategory:"Security Group Management" /success:enable</code></pre>
<h2>ACKLOG'da Sorgu Örnekleri</h2>
<p>Kritik yönetici gruplarına yapılan eklemeler:</p><pre><code>EventID=[4728, 4732, 4756] | where TargetUserName in ["Domain Admins", "Enterprise Admins", "Schema Admins", "Administrators"] | table EventTime, SubjectUserName, MemberName, TargetUserName</code></pre>
<p>Aynı dönemde gruba eklenip gruptan çıkarılan üyeler (geçici yetki):</p><pre><code>EventID=[4728, 4729] | agg count where EventID = 4728 as Eklendi, count where EventID = 4729 as Cikarildi by MemberName, TargetUserName | where Cikarildi &gt; 0</code></pre>
<h2>İlişkili Olay Kimlikleri</h2><ul><li><a href="/event-id/4720-kullanici-hesabi-olusturma">Event ID 4720 (hesap oluşturma)</a>: Gruba eklenen hesabın ne zaman açıldığı.</li><li><a href="/event-id/4672-admin-yetkisi-atama">Event ID 4672 (yetkili oturum)</a>: Yeni yöneticinin ilk yetkili girişi.</li><li><a href="/wiki/domain-admin-yetkisi-verilen-kullanicilari-bulma">Domain Admin yetkisi verilen kullanıcıları bulma</a>: Mevcut üyelerin listesini çıkarma.</li></ul>
    `,
    faqs: [
      { question: "4728 ile 4732 arasındaki fark nedir?", answer: "Event ID 4728 global güvenlik grubuna (Domain Admins gibi), 4732 ise yerel güvenlik grubuna (Administrators gibi) üye eklenmesini kaydeder." },
      { question: "Enterprise Admins grubuna ekleme neden 4728 üretmiyor?", answer: "Enterprise Admins ve Schema Admins universal gruplardır. Universal gruba üye eklendiğinde 4728 değil 4756 kaydedilir. Kritik grupları izlerken 4728, 4732 ve 4756 birlikte takip edilmelidir." },
      { question: "Bir üyenin gruptan çıkarıldığını hangi olay gösterir?", answer: "Global gruplar için 4729, domain local ve yerleşik gruplar için 4733, universal gruplar için 4757 kaydedilir." }
    ]
  },
  "4776-ntlm-dogrulama": {
    title: "Event ID 4776 Nedir? NTLM Doğrulama ve Pass-the-Hash | ACKLOG",
    description: "Windows Event ID 4776 nedir? NTLM ile kimlik doğrulama kaydı, pass-the-hash saldırısının nasıl çalıştığı ve bu saldırıyı loglardan tespit etme.",
    badge: "Event ID Referans",
    publishedAt: "2026-06-16",
    updatedAt: "2026-12-16",
    heroTitle: "Event ID 4776: NTLM Doğrulama",
    heroSubtitle: "NTLM protokolü ile kimlik doğrulama yapıldığında oluşur. Pass-the-Hash saldırılarının göstergesi olabilir.",
    shortAnswer: "Event ID 4776, Domain Controller'ın NTLM protokolü ile kimlik doğrulaması yaptığında kaydedilir. Modern Active Directory ortamlarında Kerberos tercih edilir, NTLM kullanımı eski sistemlerin varlığına veya saldırganların Pass-the-Hash tekniğiyle hash değerini kullanarak kimlik doğrulamasına işaret edebilir.",
    technicalSummary: [
      "NTLM doğrulamanın başarı/başarısızlık durumu ve kaynak bilgisi loglanır.",
      "Kerberos yerine NTLM kullanımı güvenlik riski olarak değerlendirilir.",
      "Pass-the-Hash, 4776'da sıradan bir NTLM doğrulaması gibi görünür; kaynak makine ve hesap türüyle birlikte değerlendirilir.",
      "NTLM kullanımını azaltmak için Kerberos'a geçiş yol haritası sunulur."
    ],
    resultParagraph: "NTLM protokolünün izlenmesi, Pass-the-Hash gibi gelişmiş kimlik hırsızlığı saldırılarının tespiti için kritiktir. ACKLOG, Event ID 4776'yı analiz ederek NTLM kullanım kalıplarını ve potansiyel hash saldırılarını tespit eder.",
    content: `
      <h2>NTLM ve Pass-the-Hash Saldırıları</h2>
      <p>NTLM (NT LAN Manager), Windows ağlarında kullanılan eski bir kimlik doğrulama protokolüdür. Kerberos'a göre daha zayıf güvenlik sunar. Saldırganlar, sistemlerden elde ettikleri NTLM hash değerlerini kullanarak şifre bilmeden oturum açabilir (Pass-the-Hash).</p>
      <h3>Pass-the-Hash Nasıl Çalışır?</h3>
      <p>Saldırgan, bir sistemin belleğinden (lsass.exe) NTLM hash değerlerini çalar (mimikatz vb.). Bu hash değerini kullanarak ağdaki diğer sistemlere NTLM ile kimlik doğrulaması yapar. Şifreyi bilmesine gerek yoktur.</p>
      <h3>ACKLOG Tespit Stratejisi</h3>
      <p>ACKLOG, NTLM kullanım haritasını çıkarır ve Kerberos beklenirken NTLM ile yapılan oturumları şüpheli olarak işaretler. Özellikle admin hesaplarının NTLM ile oturum açması kritik alarm üretir.</p>
      <h2>Örnek Event ID 4776 Kaydı</h2>
<pre><code>The computer attempted to validate the credentials for an account.

Authentication Package: MICROSOFT_AUTHENTICATION_PACKAGE_V1_0
Logon Account:          ayse.kaya
Source Workstation:     LAPTOP-AYSE
Error Code:             0xC000006A</code></pre>
<p>Kayıt, hesabın bilgilerini doğrulamaya yetkili bilgisayarda oluşur: etki alanı hesapları için Domain Controller'da, yerel hesaplar için o hesabın bulunduğu makinede. Kayıtta IP adresi yoktur; <strong>Source Workstation</strong> değeri istemcinin kendi bildirdiği addır, boş gelebilir ya da değiştirilebilir.</p>
<h2>Error Code Tablosu</h2>
<table><thead><tr><th>Kod</th><th>Anlamı</th></tr></thead><tbody><tr><td>0x0</td><td>Doğrulama başarılı</td></tr><tr><td>0xC0000064</td><td>Böyle bir kullanıcı yok</td></tr><tr><td>0xC000006A</td><td>Şifre yanlış</td></tr><tr><td>0xC0000234</td><td>Hesap kilitli</td></tr><tr><td>0xC0000072</td><td>Hesap devre dışı</td></tr><tr><td>0xC0000071</td><td>Şifrenin süresi dolmuş</td></tr><tr><td>0xC0000193</td><td>Hesabın süresi dolmuş</td></tr><tr><td>0xC0000224</td><td>Şifre değişikliği zorunlu</td></tr><tr><td>0xC000006F</td><td>İzin verilen saatler dışında giriş</td></tr><tr><td>0xC0000070</td><td>Bu bilgisayardan girişe izin yok</td></tr></tbody></table>
<h2>4776 Tek Başına Pass-the-Hash'i Kanıtlar mı?</h2>
<p>Hayır. Pass-the-Hash, şifre yerine çalınmış NTLM özetiyle yapılan bir NTLM doğrulamasıdır ve 4776'da sıradan bir başarılı doğrulama (0x0) gibi görünür. Şüphe, bağlamdan doğar:</p>
<ul><li>Yönetici hesaplarının normalde kullanmadığı bir makineden, Kerberos yerine NTLM ile doğrulanması.</li><li>Tek bir kaynaktan kısa sürede çok sayıda sunucuya NTLM ile oturum açılması. Hedef sunuculardaki Logon Type 3 ve Authentication Package NTLM olan <a href="/wiki/windows-event-id-4624-analizi-nasil-yapilir">Event ID 4624 (başarılı oturum açma)</a> kayıtları, isteğin geldiği IP adresini gösterir.</li><li><strong>Protected Users</strong> grubundaki hesaplarda NTLM kullanılamaz. Bu gruptaki bir hesap için NTLM denemesi görülmesi başlı başına anormaldir.</li></ul>
<h2>NTLM Kullanımını Azaltmadan Önce</h2>
<p>NTLM'i kapatmadan önce hangi sistemlerin hâlâ kullandığını görmek gerekir. 4776 kayıtları kaynak makine bazında gruplandığında NTLM'e bağımlı uygulamalar ve cihazlar ortaya çıkar. Daha ayrıntılı görünüm için <strong>Network security: Restrict NTLM: Audit NTLM authentication in this domain</strong> ilkesi denetim modunda açılabilir; bu durumda Domain Controller'larda Microsoft-Windows-NTLM/Operational logunda 8004 kayıtları oluşur.</p>
<h2>4776 Kaydı Nasıl Açılır?</h2>
<p>Gelişmiş denetim ilkesinde <strong>Account Logon &gt; Audit Credential Validation</strong> alt kategorisinin <strong>Success</strong> ve <strong>Failure</strong> seçenekleri açık olmalıdır:</p>
<pre><code>auditpol /set /subcategory:"Credential Validation" /success:enable /failure:enable</code></pre>
<h2>ACKLOG'da Sorgu Örnekleri</h2>
<p>Başarısız NTLM doğrulamaları: hangi makineden, hangi hata koduyla, kaç farklı hesap için?</p><pre><code>EventID=4776 Status!=0x0 | agg count, dc(TargetUserName) as Kullanici by Workstation, Status | sort - count</code></pre>
<p>NTLM'i en çok kullanan makineler (Kerberos'a geçiş planı için):</p><pre><code>EventID=4776 Status=0x0 | agg count, dc(TargetUserName) as Kullanici by Workstation | sort - count | size 20</code></pre>
<h2>İlişkili Olay Kimlikleri</h2><ul><li><a href="/event-id/4625-basarisiz-oturum-acma">Event ID 4625 (başarısız oturum açma)</a>: Hedef makinedeki başarısız giriş ve kaynak IP.</li><li><a href="/event-id/4740-hesap-kilitleme">Event ID 4740 (hesap kilitlenmesi)</a>: Tekrarlanan 0xC000006A hatalarının sonucu.</li><li><a href="/wiki/windows-event-id-4624-analizi-nasil-yapilir">Event ID 4624 (başarılı oturum açma)</a>: NTLM ile açılan oturumun hedef makinedeki kaydı.</li></ul>
    `,
    faqs: [
      { question: "NTLM'i tamamen kapatabilir miyiz?", answer: "Eski uygulamalar ve cihazlar NTLM gerektirebilir. ACKLOG, NTLM kullanan sistemleri raporlayarak Kerberos'a geçiş planı oluşturmanıza yardımcı olur." },
      { question: "Event ID 4776 neden IP adresi göstermiyor?", answer: "4776 yalnızca kimlik bilgisinin doğrulandığını kaydeder ve istemcinin kendi bildirdiği bilgisayar adını (Source Workstation) içerir. İsteğin geldiği IP adresi, oturumun açıldığı makinedeki 4624 veya 4625 kaydından bulunur." },
      { question: "Event ID 4776 ile 4624 arasındaki fark nedir?", answer: "4776 kimlik bilgisinin doğrulanmasıdır ve doğrulamayı yapan bilgisayarda (çoğunlukla Domain Controller) oluşur. 4624 ise oturumun açıldığı makinede oluşur ve kaynak IP, oturum türü gibi bilgileri içerir." }
    ]
  },
  "41-6008-1074-sunucu-yeniden-baslatma": {
    publishedAt: "2026-12-16",
    title: "Sunucu Neden Yeniden Başladı? Event ID 1074, 6008, 41 | ACKLOG",
    description: "Windows sunucu neden yeniden başladı? Event ID 1074 (planlı), 6008 ve 41 (beklenmedik kapanış), Reason Code, BugcheckCode ve PowerShell sorgusu.",
    badge: "Event ID Referans",
    heroTitle: "Event ID 1074, 6008 ve 41: Sunucu Neden Yeniden Başladı?",
    heroSubtitle: "Planlı yeniden başlatmayı beklenmedik kapanıştan ayıran üç kayıt. Üçü de Security logunda değil, System logundadır.",
    shortAnswer: "Bir Windows sunucunun neden yeniden başladığını System logundaki üç kayıt anlatır. Event ID 1074 (User32), kapatmayı veya yeniden başlatmayı bir süreç ya da kullanıcı başlattığında yazılır; hangi programın, kimin adına ve hangi nedenle istediğini gösterir. Event ID 6008, önceki kapanışın beklenmedik olduğunu bir sonraki açılışta kaydeder. Event ID 41 (Kernel-Power) ise sistemin temiz kapanmadan yeniden başladığını gösterir; BugcheckCode ve PowerButtonTimestamp alanları nedeni daraltır.",
    technicalSummary: [
      "Event ID 1074 (User32): Yeniden başlatmayı isteyen süreç, kullanıcı, neden, Reason Code, kapatma türü ve yorum.",
      "Reason Code 0x80020011 = planlı bayrağı + işletim sistemi + hotfix. Planlı bayrağı isteği yapanın beyanıdır.",
      "Event ID 6008 ve 41: Beklenmedik kapanış, bir sonraki açılışta kaydedilir.",
      "BugcheckCode ondalık yazılır (159 = 0x9F). Sıfırdan farklıysa stop hatası, tüm alanlar sıfırsa güç kaybı ya da donma."
    ],
    resultParagraph: "Sunucunun neden yeniden başladığı sorusunun cevabı System logundadır. Merkezde yalnızca Security kanalı toplanıyorsa bu kayıtlar hiç görünmez ve sıfır sonuç yanıltıcı olur. System kanalı ACKLOG'un toplama kapsamına alındığında 41 ve 6008 için bildirim kurulabilir ve aynı soru tüm sunucular için tek seferde sorulabilir.",
    content: `
      <h2>Üç Kayıt, Üç Farklı Cevap</h2>
      <p>Bir sunucu gece yeniden başladığında ilk soru şudur: Biri mi yaptı, yoksa kendiliğinden mi oldu? Windows bu sorunun cevabını System logunda üç kayıtla verir.</p>
<table><thead><tr><th>Olay</th><th>Kaynak (Source)</th><th>Ne zaman yazılır?</th><th>Ne anlatır?</th></tr></thead><tbody><tr><td>1074</td><td>User32</td><td>Kapatma veya yeniden başlatma istendiği anda</td><td>Bir süreç ya da kullanıcı kapatmayı başlattı: hangi program, kimin adına, hangi nedenle</td></tr><tr><td>6008</td><td>EventLog</td><td>Bir sonraki açılışta</td><td>Önceki kapanış beklenmedikti</td></tr><tr><td>41</td><td>Microsoft-Windows-Kernel-Power</td><td>Bir sonraki açılışta</td><td>Sistem temiz kapanmadan yeniden başladı (Critical düzeyinde)</td></tr></tbody></table>
<p>Bunların yanında iki yardımcı kayıt vardır: <strong>6005</strong> açılış (startup) olayıdır, <strong>6006</strong> ise temiz kapanış olayıdır. Kayıtları sırayla okumak çoğu zaman cevabı verir:</p>
<ul><li><strong>1074, ardından 6006, ardından 6005:</strong> Yeniden başlatma istenmiş ve temiz tamamlanmış.</li><li><strong>1074 var, 6006 yok, açılışta 6008 veya 41:</strong> Yeniden başlatma istenmiş ama kapanış temiz tamamlanmamış.</li><li><strong>1074 ve 6006 yok, açılışta 6008 veya 41:</strong> Kimse yeniden başlatma istememiş. Neden 41 kaydının alanlarındadır.</li></ul>
<h2>Event ID 1074: Yeniden Başlatmayı Kim İstedi?</h2>
<p>1074, kapatma ya da yeniden başlatma bir süreç veya kullanıcı tarafından başlatıldığında yazılır. Kayıt şu bilgileri taşır: kapatmayı başlatan süreç, adına işlem yapılan kullanıcı, neden (reason) metni, neden kodu (Reason Code), kapatma türü (Shutdown Type) ve varsa yorum (Comment).</p>
<pre><code>Log Name:   System
Source:     User32
Event ID:   1074
Level:      Information

The process C:\\Windows\\system32\\shutdown.exe (SRV-APP01) has initiated the restart of computer SRV-APP01 on behalf of user CORP\\it.admin for the following reason: Operating System: Hot fix (Planned)
 Reason Code: 0x80020011
 Shutdown Type: restart
 Comment: Aylık güncelleme bakımı</code></pre>
<p>Bu örnekte yönetici sunucuyu <strong>shutdown /r /d p:2:17 /c "Aylık güncelleme bakımı"</strong> komutuyla yeniden başlatmıştır. Güncelleme servisleri ve yönetim araçları da aynı kaydı üretir. Süreç alanı, kapatmayı doğrudan başlatan programı gösterir.</p>
<h3>Süreç wmiprvse.exe ise</h3>
<p>Süreç alanında <strong>C:\\Windows\\system32\\wbem\\wmiprvse.exe</strong> görünüyorsa yeniden başlatma isteği WMI üzerinden, WMIPrvSE süreci aracılığıyla gelmiştir. Bu durumda isteği asıl gönderen program 1074 kaydından anlaşılmaz. Microsoft, çağıranı bulmak için WMI-Activity izlemesini (trace) açmayı ve Process Monitor kullanmayı öneriyor.</p>
<h2>Reason Code Nasıl Okunur?</h2>
<p>Reason Code birkaç değerin toplamıdır: bayraklar, ana neden (major) ve alt neden (minor). Sık görülen parçalar:</p>
<table><thead><tr><th>Değer</th><th>Anlamı</th></tr></thead><tbody><tr><td>0x80000000</td><td>Planlı (planned) bayrağı</td></tr><tr><td>0x40000000</td><td>Kullanıcı tanımlı (user-defined) neden</td></tr><tr><td>0x00020000</td><td>Ana neden: İşletim sistemi</td></tr><tr><td>0x00060000</td><td>Ana neden: Güç</td></tr><tr><td>0x00000011</td><td>Alt neden: Hotfix</td></tr></tbody></table>
<p>Örnekteki <strong>0x80020011</strong>, 0x80000000 (planlı) + 0x00020000 (işletim sistemi) + 0x00000011 (hotfix) demektir. Komuttaki <strong>p:2:17</strong> ifadesi de aynı şeyi söyler: planlı, ana neden 2, alt neden 17 (onaltılık 0x11).</p>
<p><strong>Dikkat:</strong> Planlı bayrağı, yeniden başlatmayı isteyen kişinin ya da programın beyanıdır. "Planned" yazan bir kayıt, işin onaylı bir bakım penceresinde yapıldığını tek başına kanıtlamaz; bunu değişiklik kayıtlarınızla karşılaştırmak gerekir.</p>
<h2>Event ID 6008: Önceki Kapanış Beklenmedikti</h2>
<p>6008, sunucu açılırken önceki kapanışın temiz yapılmadığını tespit ettiğinde yazılır. Kayıt kapanış anında değil, bir sonraki açılışta oluşur. Bu yüzden kaydın zamanı sunucunun yeniden açıldığı anı gösterir; önceki kapanışın zamanı mesajın içinde yazar.</p>
<pre><code>Log Name:   System
Source:     EventLog
Event ID:   6008
Level:      Error

The previous system shutdown at 3:12:45 AM on 12/14/2026 was unexpected.</code></pre>
<h2>Event ID 41 (Kernel-Power): Temiz Kapanmadan Yeniden Başladı</h2>
<p>41, Critical düzeyinde ve Microsoft-Windows-Kernel-Power kaynağıyla yazılır. Mesajı, sistemin önce temiz kapanmadan yeniden başladığını söyler ve 6008 gibi bir sonraki açılışta kaydedilir. Asıl bilgi, Olay Görüntüleyicisi'nin Ayrıntılar (Details) sekmesindeki alanlardadır.</p>
<pre><code>Log Name:   System
Source:     Microsoft-Windows-Kernel-Power
Event ID:   41
Level:      Critical

The system has rebooted without cleanly shutting down first. This error could be caused if the system stopped responding, crashed, or lost power unexpectedly.

Event Data:
    BugcheckCode            159
    SleepInProgress         0
    PowerButtonTimestamp    0</code></pre>
<p><strong>BugcheckCode ondalık (decimal) yazılır.</strong> Örnekteki 159, onaltılık 0x9F değerine (DRIVER_POWER_STATE_FAILURE) karşılık gelir. Stop kodlarının belgeleri onaltılık değerle arandığı için önce çevirmek gerekir.</p>
<table><thead><tr><th>Alanlar</th><th>Ne anlama gelir?</th><th>Sonraki adım</th></tr></thead><tbody><tr><td>BugcheckCode sıfırdan farklı</td><td>Sistem bir stop hatasıyla (mavi ekran) yeniden başladı</td><td>System logundaki 1001 (BugCheck) kaydına ve bellek dökümüne (dump) bakın</td></tr><tr><td>BugcheckCode 0, PowerButtonTimestamp sıfırdan farklı</td><td>Güç düğmesine basılı tutularak kapatıldı</td><td>Zorla kapatmayı kimin yaptığını ve öncesinde sunucunun yanıt verip vermediğini araştırın</td></tr><tr><td>Tüm alanlar 0</td><td>Güç kesintisi, arızalı ya da gücü yetersiz güç kaynağı veya sistemin yanıt vermez hale gelmesi</td><td>UPS ve güç kaynağı kayıtlarını kontrol edin; sanal sunucularda sanallaştırma platformunun kayıtlarına da bakın</td></tr></tbody></table>
<h2>PowerShell ile Tek Sunucuda Sorgulama</h2>
<p>Son 30 gündeki yeniden başlatma ve kapanış kayıtlarını tek komutla listelemek için:</p>
<pre><code>Get-WinEvent -FilterHashtable @{ LogName='System'; Id=1074,6005,6006,6008,41,1001; StartTime=(Get-Date).AddDays(-30) } |
  Select-Object TimeCreated, Id, ProviderName, Message |
  Format-Table -AutoSize -Wrap</code></pre>
<ul><li><strong>FilterHashtable</strong> süzmeyi log okunurken yapar. Tüm kayıtları çekip <strong>Where-Object</strong> ile süzmekten çok daha hızlıdır.</li><li><strong>Get-EventLog</strong> yalnızca klasik logları (System, Application, Security gibi) okur. Get-WinEvent hem klasik logları hem de yeni nesil olay kanallarını okur.</li></ul>
<h2>En Önemli Ders: Bu Kayıtlar Security Logunda Değil</h2>
<p>1074, 6005, 6006, 6008, 41 ve 1001 kayıtlarının hepsi <strong>System</strong> logundadır. Pek çok kurumda SIEM'e yalnızca Security kanalı gönderilir. Bu durumda "son 30 günde yeniden başlayan sunucular" sorgusu sıfır sonuç döner; ama bu sıfır "yeniden başlama yok" değil, "bilinmiyor" demektir. Sonuca güvenmeden önce aynı sunucudan merkeze herhangi bir System kaydı gelip gelmediğini kontrol edin.</p>
<h2>ACKLOG ile Tüm Sunucularda</h2>
<ul><li><strong>Ajansız toplama:</strong> ACKLOG, Windows sunuculardaki logları ajan kurmadan WMI ile toplayabilir. Toplama kapsamına System kanalı da eklendiğinde bu sayfadaki kayıtlar tüm sunucular için tek yerde olur.</li><li><strong>Log göndermeyi bırakan kaynak:</strong> Bir sunucudan log gelmesi kesildiğinde ACKLOG uyarı üretir. Kapalı kalan ya da log toplaması bozulan bir sunucu böylece fark edilir.</li><li><strong>41 ve 6008 için bildirim:</strong> Bu iki kayıt için gerçek zamanlı kural ve bildirim tanımlanabilir. Kayıtlar sunucu yeniden açıldığında yazıldığı için bildirim de o anda gelir; bu kayıtlarla bir çöküşü önceden haber vermek mümkün değildir.</li><li><strong>Türkçe soru:</strong> <a href="/mcp">ACKLOG MCP</a> ile "son 30 günde hangi sunucular beklenmedik şekilde yeniden başladı?" sorusunu düz Türkçe sorabilirsiniz. MCP araçları yalnızca okur, ACKLOG'da değişiklik yapmaz.</li></ul>
<h2>ACKLOG'da Sorgu Örnekleri</h2>
<p>Seçilen dönemde beklenmedik şekilde yeniden başlayan sunucular:</p><pre><code>EventID=[41, 6008] | table EventTime, Hostname, EventID</code></pre>
<p>Sunucu başına planlı (1074) ve beklenmedik (6008, 41) yeniden başlatma sayıları:</p><pre><code>EventID=[1074, 6008, 41] | agg count by Hostname, EventID | sort - count</code></pre>
<h2>İlişkili Olay Kimlikleri</h2><ul><li><a href="/event-id/7045-yeni-servis-kurulumu">Event ID 7045 (yeni servis)</a>: System logundaki bir başka önemli kayıt.</li><li><a href="/event-id/1102-audit-log-temizleme">Event ID 1102 (log temizleme)</a>: Bir makineden log gelmesinin kesilmesi neden ayrı bir sinyaldir.</li><li><a href="/wiki/windows-server-sistem-hatalari-ve-cozumleri">Windows Server sistem hataları ve çözümleri</a>: Servis ve disk hataları gibi diğer sistem kayıtları.</li><li><a href="/log-kaynagi/windows-event-log">Windows olay loglarını merkezde toplama</a>: WEF, WMI ve ajan seçenekleri.</li></ul>
<h2>Kaynaklar</h2><ul><li><a href="https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/event-id-41-restart" target="_blank" rel="noopener noreferrer">Microsoft Learn: Event ID 41 "The system has rebooted without cleanly shutting down first"</a></li><li><a href="https://learn.microsoft.com/en-us/troubleshoot/windows-server/system-management-components/identify-cause-of-wmi-shutdown" target="_blank" rel="noopener noreferrer">Microsoft Learn: Identify the cause of unexpected WMI shutdowns</a></li><li><a href="https://learn.microsoft.com/en-us/windows/win32/shutdown/system-shutdown-reason-codes" target="_blank" rel="noopener noreferrer">Microsoft Learn: System Shutdown Reason Codes</a></li><li><a href="https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-2000-server/bb742446(v=technet.10)" target="_blank" rel="noopener noreferrer">Microsoft Learn: Monitoring Reliability and Availability (6005, 6006, 6008)</a></li><li><a href="https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2003/cc759722(v=ws.10)" target="_blank" rel="noopener noreferrer">Microsoft Learn: How Shutdown Event Tracker Works</a></li><li><a href="https://learn.microsoft.com/en-us/troubleshoot/windows-server/performance/troubleshoot-stop-errors-best-practices-dump-configuration-recommendations" target="_blank" rel="noopener noreferrer">Microsoft Learn: Troubleshoot stop errors (Event ID 1001)</a></li><li><a href="https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.diagnostics/get-winevent" target="_blank" rel="noopener noreferrer">Microsoft Learn: Get-WinEvent</a></li></ul>
    `,
    faqs: [
      { question: "Event ID 41 ile 6008 arasındaki fark nedir?", answer: "İkisi de bir sonraki açılışta yazılır ve önceki kapanışın temiz olmadığını gösterir. 6008 (EventLog) yalnızca önceki kapanışın beklenmedik olduğunu ve zamanını söyler. 41 (Kernel-Power) ise BugcheckCode ve PowerButtonTimestamp alanlarıyla nedeni daraltır: stop hatası, güç düğmesiyle zorla kapatma ya da güç kaybı veya donma." },
      { question: "1074 kaydında \"Planned\" yazıyorsa yeniden başlatma onaylı mıdır?", answer: "Hayır. Planlı bayrağı (0x80000000), yeniden başlatmayı isteyen kişinin ya da programın beyanıdır. Onaylı olup olmadığını isteği yapan kullanıcıya, yorum alanına ve değişiklik kayıtlarınıza bakarak anlarsınız." },
      { question: "BugcheckCode 159 ne demek?", answer: "BugcheckCode ondalık yazılır; 159 onaltılık 0x9F'dir (DRIVER_POWER_STATE_FAILURE). Sıfırdan farklı her değer, sistemin bir stop hatasıyla yeniden başladığını gösterir. Ayrıntı için System logundaki 1001 (BugCheck) kaydına ve bellek dökümüne bakılır." },
      { question: "SIEM'de bu kayıtları arıyorum ama hiç sonuç çıkmıyor, neden?", answer: "1074, 6008 ve 41 System logundadır. SIEM'e yalnızca Security kanalı gönderiliyorsa sorgu sıfır sonuç döner. Bu, sunucuların yeniden başlamadığı anlamına gelmez; yalnızca bilinmediği anlamına gelir. Önce System kanalının toplandığını doğrulayın." }
    ]
  }
};
