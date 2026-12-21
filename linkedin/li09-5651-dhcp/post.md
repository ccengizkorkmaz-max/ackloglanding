# LinkedIn 09 · 5651 DHCP karuseli (BT Proses şirket sayfası)

- **Sayfa:** https://www.linkedin.com/company/bt-proses/ (yönetici: https://www.linkedin.com/company/120674331/admin/)
- **Yayın:** Çarşamba 10.02.2027, 09:30 (onaylandı 21.12.2026; **henüz planlanmadı**: 21.12'de LinkedIn "İsteğiniz yerine getirilemedi" hatası verdi, ayrıntı aşağıda)
- **Biçim:** Belge gönderisi (PDF karusel, 8 sayfa, 1080×1350)
- **Dosya:** `out/BTProses-5651-DHCP-karusel.pdf`
- **Belge başlığı (yüklerken istenir, en çok 58 karakter):** 5651'in kayıp parçası: DHCP logu ve IP–MAC eşleşmesi
- **Bağlantılı video:** yok. Son uzun video w08 (09.02) li08'e bağlı; li09 için video satırı görevi gerekmez.
- **Takvim notu:** w08 09.02 19:00'da açılıyor, li08'in video satırı görevi 09.02 19:15'te; bu gönderi ertesi sabah. Sonraki Short'lar: s08a 11.02 (SIEM nedir), s08b 13.02 (EPS nedir).
- **Bağlantılı site sayfası:** /wiki/5651-uyumlu-firewall-loglama (20.12.2026'da derinleştirildi, commit 279a153: FortiGate, Sophos, pfSense ve DHCP kayıtları).

## Planlama denemesi 21.12.2026

- Belge, başlık ve metin (SHA-256 376fa5c7…, 1702 karakter) eklendi, tarih "Yayınlama Çar, 10 Şub - 09:30" seçildi; Planla dört kez denendi, gönderi planlı listeye düşmedi (liste 14 gönderide, son gönderi li08 3 Şub).
- İlk yüklenen belge "Belgeniz yükleniyor" durumunda kaldı (varlık durum sorgusu 403); belge kaldırılıp yeniden yüklendi (yükleme 201), yine planlanmadı.
- Kullanıcı da kendi denemesinde aynı hatayı aldı. Sıfırdan açılan yeni bir taslakta (yükleme 201, belge durum sorgusu 200) Planla bir kez daha denendi: istek 200 döndü ama gönderi planlanmadı. Planlı listede hâlâ 14 gönderi var.
- Tekrar: `linkedin-li09-planla` görevi 22.12.2026 10:00'da önce listeyi kontrol edip planlamayı yeniden deneyecek. O saatte 22.12 09:00 ve 09:30 gönderileri yayınlanmış olacak; LinkedIn'in planlı gönderi sayısına sınır koyduğu varsayımı da böylece sınanacak.
- İlk yorum görevi `linkedin-li09-ilk-yorum` (10.02.2027 09:40) kullanıcı onayıyla kuruldu ("Evet, kur", 21.12.2026). Gönderi yayınlanmamışsa hiçbir şey yapmadan durur.

## Yayından önce

1. Gönderi oluştur > Belge ekle > PDF'i seçin > belge başlığını yazın > metni yapıştırın > Gönderiyi planla (10.02 09:30).
2. Paylaşıldıktan hemen sonra ilk yorumu BT Proses olarak ekleyin. Zamanlanmış görev planlama onayından sonra kurulacak (`linkedin-li09-ilk-yorum`, 10.02 09:40).

## Gönderi metni

```text
Firewall loglarınızı iki yıl saklıyorsunuz. Peki geçen yılın bir gününde, saat 14:32'de iç ağdaki 192.168.20.57 adresi hangi cihazdaydı?

Bu sorunun cevabı firewall'da değil, DHCP sunucusunda. 5651'deki erişim kaydının dört parçasından ikisi, yani IP adresinin kullanım başlangıç ve bitiş zamanı ile o IP'yi kullanan cihazın MAC adresi, DHCP kayıtlarından gelir. Firewall IP'yi söyler; cihazı DHCP söyler.

Sık gözden kaçan nokta: Windows DHCP sunucusu denetim logunu haftanın her günü için ayrı bir dosyaya yazar (DhcpSrvLog-Mon, DhcpSrvLog-Tue…). Bir günden uzun süre değişmemiş dosya üzerine yazılır. Yani sunucu kendi kaydını en fazla bir hafta tutar; merkeze taşınmayan kayıt sekizinci gün sessizce gider.

Karuselde:

🔹 Bir log satırında hangi alanlar var, 10, 11 ve 12 kodları ne anlama geliyor
🔹 Aynı IP'nin bir günde üç cihaza geçtiği örnek ve doğru eşleştirme kuralı
🔹 Logun sessizce durduğu anlar: boş disk 20 MB'ın altına inince ya da boyut sınırına takılınca
🔹 Statik IP'li cihazlar, saat farkı ve DHCP'yi firewall'un verdiği ağlar
🔹 Haftalık logu iki yıllık yapmak için dört adım

Kendinize tek bir soru sorun: "Geçen yılın bir saatinde bu IP ve port hangi cihazdaydı?" Cevap iç IP'de bitiyorsa zincirin bir halkası eksik.

ACKLOG topladığı log dosyalarını kendi imzasıyla imzalar ve her dosya için SHA-256 hesaplar. Bir kaynaktan log gelmediğinde de alarm üretir; DHCP sunucusu sustuğunda haftayı beklemeden haberiniz olur.

FortiGate, Sophos ve pfSense için adım adım 5651 rehberi ve kontrol listesi ilk yorumda.

BT Proses olarak, ACKLOG çözüm ortağı ekibimizle her hafta log yönetimi ve siber güvenlik üzerine pratik notlar paylaşıyoruz.

#5651 #DHCP #LogYönetimi #SiberGüvenlik #SIEM
```

## İlk yorum

Paylaşımda (10.02):

```text
📖 Firewall ve DHCP için 5651 rehberi: https://logsiem.com/wiki/5651-uyumlu-firewall-loglama?utm_source=linkedin&utm_medium=social&utm_campaign=li09-5651-dhcp&utm_content=first_comment
✅ Ücretsiz 5651 Kontrol Listesi: https://logsiem.com/araclar/5651-checklist?utm_source=linkedin&utm_medium=social&utm_campaign=li09-5651-dhcp&utm_content=first_comment
```

## Ölçüm

- GA4: Edinme > Trafik edinme, kaynak `linkedin`, kampanya `li09-5651-dhcp`.
- Lead e-postalarında "Lead Kaynağı" bloğu, Supabase'te `leads.answers.attribution`.

## Kaynaklar (karuseldeki bilgiler için)

- **Erişim kaydı tanımı:** İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik md. 3 (iç IP, kullanım başlangıç ve bitiş zamanı, MAC adresi, hedef IP, NAT ile tahsis edilen gerçek IP ve port). İki yıl saklama md. 4. Aynı tanım li01 karuselinde ve site sayfalarında kullanıldı.
- **Windows DHCP denetim logu,** Microsoft "Audit logging" (Windows Server 2003, https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2003/cc758251(v=ws.10)), 21.12.2026'da okundu:
  - Dosya adı günün adından gelir (örnek "DhcpSrvLog-Mon"); varsayılan yer %windir%\System32\Dhcp.
  - "If the file already existed without modification for more than a day, it is overwritten." Son 24 saatte değişmişse sonuna eklenir. Varsayılan en fazla yedi dosya, haftanın her günü için bir tane.
  - Toplam boyut için bir üst sınır vardır; günün dosyası bunun yedide birini aşarsa ya da disk dolarsa sunucu dosyayı kapatır ve gece yarısına kadar (ya da disk durumu düzelene kadar) denetim olaylarını yazmaz. Disk denetimi varsayılan olarak her 50 olayda bir.
- **Güncel parametreler,** Microsoft Set-DhcpServerAuditLog (https://learn.microsoft.com/en-us/powershell/module/dhcpserver/set-dhcpserverauditlog): Enable, Path, MaxMBFileSize ("maximum disk space available for all DHCP service audit log files"), DiskCheckInterval, MinMBDiskSpace. MinMBDiskSpace verilmezse en az boş alan 20 MB; "If minimum disk space is not available, the DHCP server service stops audit logging until the required minimum disk space is available." MaxMBFileSize'ın varsayılan değeri belgede yazmıyor; karuselde rakam verilmedi. Get-DhcpServerAuditLog ayarları okur (https://learn.microsoft.com/en-us/powershell/module/dhcpserver/get-dhcpserverauditlog).
- **Alan sırası ve kodlar,** Microsoft "Analyze DHCP Server Log Files" ve "More About DHCP Audit and Event Logging" (https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/dd759178(v=ws.11)): alanlar ID, Date, Time, Description, IP Address, Host Name, MAC Address; 02 düşük disk nedeniyle log geçici durdu, 10 yeni kira, 11 yenileme, 12 bırakma, 13 IP ağda kullanımda, 15 kira reddedildi. Kira bitişi için bu tablolarda ayrı kod yok; karuseldeki eşleştirme kuralı bu yüzden "12 veya kira bitişi" diyor.
- **FortiGate DHCP Ack (26001) ve pfSense DHCP Events:** /wiki/5651-uyumlu-firewall-loglama sayfasındaki, 20.12.2026'da Fortinet log referansı ve Netgate belgeleriyle doğrulanmış bilgiler.
- **ACKLOG cümlesi:** li04'teki doğrulanmış cümle (w04 anlatımı 22-acklog, 23-mcp-kaynak): kendi imzası, dosya başına SHA-256, log gelmeyen kaynak alarmı. ACKLOG'un Windows DHCP denetim dosyalarını topladığı ayrıca iddia edilmedi.
- **Örnekler temsilidir:** 203.0.113.10 belgeleme aralığından, 192.168.20.57 özel ağ adresi; MAC, cihaz adı ve saatler uydurmadır. Gerçek ACKLOG verisi kullanılmadı (ACKLOG MCP bağlantısı 21.12.2026'da kapalıydı).
- Karuselin kaynağı: `carousel.html`. Yeniden üretmek için: `node linkedin/scripts/render-carousel.mjs linkedin/li09-5651-dhcp BTProses-5651-DHCP-karusel.pdf`
