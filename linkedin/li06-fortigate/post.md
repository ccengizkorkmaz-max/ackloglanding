# LinkedIn 06 · FortiGate logları karuseli (BT Proses şirket sayfası)

- **Sayfa:** https://www.linkedin.com/company/bt-proses/ (yönetici: https://www.linkedin.com/company/120674331/admin/)
- **Yayın:** Çarşamba 20.01.2027, 09:30 (16.12.2026'da LinkedIn'de planlandı)
- **Biçim:** Belge gönderisi (PDF karusel, 8 sayfa, 1080×1350)
- **Dosya:** `out/BTProses-FortiGate-karusel.pdf`
- **Belge başlığı (yüklerken istenir):** FortiGate logları: syslog ayarı, sık hatalar, raporlar (LinkedIn belge başlığına en çok 58 karakter izin veriyor; bu 54 karakter)
- **Bağlantılı video:** w06 "FortiGate Loglarını Merkezi Toplamak ve Raporlamak (5651 uyumlu)", 26.01.2027 19:00'da yayında: https://youtu.be/RYXXlwmCApI
- **Takvim notu:** w05 videosu 19.01 19:00'da açılıyor; li05'in video satırı görevi 19.01 19:15'te. Bu gönderi ertesi gün sabah. w06'nın Short'ları: s06a 28.01, s06b 30.01.

## Yayından önce

1. Gönderi oluştur > Belge ekle > PDF'i seçin > belge başlığını yazın > metni yapıştırın > Gönderiyi planla (20.01 09:30).
2. Paylaşıldıktan hemen sonra ilk yorumu BT Proses olarak ekleyin (ilk iki satır).
3. 26.01 19:00'da video herkese açık olunca ilk yorumu düzenleyip video satırını ekleyin.

## Gönderi metni

```text
FortiGate'iniz her gün oturumlara izin veriyor, saldırıları engelliyor, VPN bağlantılarını kabul ediyor. Bu kayıtlar yalnız cihazın üzerinde duruyorsa, bir olay anında geriye bakmak da denetimde kanıt sunmak da zorlaşır.

Logları syslog ile merkeze göndermek tek bir CLI bloğu: config log syslogd setting. Ama "syslog açık, log yok" şikâyetinin çoğu bu bloktan değil, şu beş noktadan gelir:

📌 Politikada logtraffic varsayılan olarak utm'dir; yalnız güvenlik profili olayı olan oturumlar loglanır. Tüm oturumlar için all seçin.
📌 Örtük ret loglanmıyorsa hiçbir kurala uymayan trafik görünmez (fwpolicy-implicit-log).
📌 source-ip sabitlenmezse loglar beklenmeyen bir arayüzden çıkar ve SIEM kaynağı tanımaz.
📌 Aradaki bir güvenlik duvarı 514 numaralı portu kapatmış olabilir.
📌 NTP yoksa zaman damgalarına güvenemezsiniz; bu 5651 açısından da ciddi bir sorundur.

Mod seçimi de önemli: varsayılan UDP'de teslim garantisi yoktur. Log kaybı istemiyorsanız reliable (TCP), logun ağda şifreli gitmesini istiyorsanız reliable ile enc-algorithm (TLS).

Loglar merkezde olunca her hafta en az altı rapora bakın: en çok engellenen IP'ler, VPN girişleri, yönetici girişleri, ayar değişiklikleri, güvenlik profili bulguları ve log gelmeyen dönemler. Gerçek bir ortamda en çok engellenenleri ACKLOG'a MCP ile sorduk: bazı adresler binlerce farklı portu yokluyordu, bazıları yalnız iki portu yüz binden fazla kez deniyordu. Birincisi tarama, ikincisi tek bir servise yüklenme; ikisi farklı önlem ister.

5651 tarafında erişim kaydı iki logdan çıkar: iç IP, MAC ve kullanım zamanı DHCP logundan; hedef IP ile adres dönüşümü sonrası gerçek IP ve port forward trafik logundan.

ACKLOG, FortiGate loglarını syslog ile toplar ve bir kaynaktan log gelmezse alarm üretir; ayrıştırma kuralları kod yazmadan arayüzde kurulur.

Karuselde CLI ayarını, mod seçimini ve sık hataları özetledik. 26 Ocak'ta YouTube'da adım adım anlatıyoruz. FortiGate rehberi ve 5651 kontrol listesi ilk yorumda.

BT Proses olarak, ACKLOG çözüm ortağı ekibimizle her hafta log yönetimi ve siber güvenlik üzerine pratik notlar paylaşıyoruz.

#FortiGate #Syslog #LogYönetimi #SiberGüvenlik #SIEM
```

## İlk yorum

Paylaşımda (20.01):

```text
📖 FortiGate log rehberi (CLI komutları, log alanları): https://logsiem.com/log-kaynagi/fortinet-fortigate-log?utm_source=linkedin&utm_medium=social&utm_campaign=li06-fortigate&utm_content=first_comment
✅ 5651 kontrol listesi: https://logsiem.com/araclar/5651-checklist?utm_source=linkedin&utm_medium=social&utm_campaign=li06-fortigate&utm_content=first_comment
```

26.01 19:00'dan sonra iki satırın arasına eklenecek:

```text
🎬 Video (FortiGate loglarını merkezde toplamak): https://youtu.be/RYXXlwmCApI
```

## Ölçüm

- GA4: Edinme > Trafik edinme, kaynak `linkedin`, kampanya `li06-fortigate`.
- Lead e-postalarında "Lead Kaynağı" bloğu, Supabase'te `leads.answers.attribution`.

## Kaynaklar (karuseldeki bilgiler için)

- w06 anlatımı, `youtube/scripts/episodes/w06-fortigate-loglari.mjs`:
  - 04-neden: logu yalnız cihazda tutmanın dört sorunu.
  - 05-log-turleri, 06-forward-alanlar: traffic (forward, local), event, security; srcip, srcmac, dstip, dstport, transip, transport, policyid, action.
  - 09-cli-syslog, 10-mod-secimi: syslogd setting bloğu, varsayılanlar, source-ip, ikinci alıcı (syslogd2); udp, reliable, legacy-reliable, enc-algorithm.
  - 11-cli-politika, 13-hatalar, 14-dogrulama: logtraffic, fwpolicy-implicit-log, beş sık hata, diagnose log test ve sniffer.
  - 16-raporlar, 17-mcp-engellenen: altı haftalık rapor; tarama ve tek servise yüklenme ayrımı.
  - 22-erisim-kaydi: erişim kaydı alanlarının DHCP ve forward trafik loguna eşlenmesi.
  - 25-acklog: syslog ile toplama, log gelmeyen kaynak alarmı, kodsuz ayrıştırma.
- Fortinet belgeleriyle 16.12.2026'da ayrıca kontrol edildi: config log syslogd setting (mode udp/legacy-reliable/reliable, varsayılan udp; port 514; facility local7; format default; reliable RFC 6587, legacy-reliable RFC 3195; enc-algorithm varsayılan disable; status varsayılan disable), config firewall policy (logtraffic varsayılan utm), config log setting (fwpolicy-implicit-log ve local-in-deny-unicast varsayılan disable), config log syslogd filter (severity varsayılan information), log 13 ve 26001 alanları, CLI sorun giderme sayfası (diagnose log test, diagnose sniffer packet).
- Sayfa 7'deki bulgu gerçek bir ortamın verisidir (ACKLOG, FortiGate engellenen trafik, son 7 gün; 16.12.2026'da yeniden sorgulandı: bazı adresler 3.000'den fazla farklı port, bazıları yalnız 2 port ve 100.000'den fazla deneme). IP adresi, ülke, cihaz ve yönetici adı kullanılmadı. Yönetici girişi ve ayar değişikliği sonuçları LinkedIn'de kullanılmadı.
- 5651 erişim kaydı tanımı: İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik md. 3 (w06 açıklamasındaki kaynak listesi).
- Karuseldeki IP adresleri (10.10.10.x, 192.168.10.24, 203.0.113.10, 198.51.100.7), MAC adresi ve politika numarası örnektir.
- Karuselin kaynağı: `carousel.html`. Yeniden üretmek için: `node linkedin/scripts/render-carousel.mjs linkedin/li06-fortigate BTProses-FortiGate-karusel.pdf`
