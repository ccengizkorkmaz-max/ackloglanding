# LinkedIn 05 · Event ID 4740 karuseli (BT Proses şirket sayfası)

- **Sayfa:** https://www.linkedin.com/company/bt-proses/ (yönetici: https://www.linkedin.com/company/120674331/admin/)
- **Yayın:** Çarşamba 13.01.2027, 09:30
- **Biçim:** Belge gönderisi (PDF karusel, 8 sayfa, 1080×1350)
- **Dosya:** `out/BTProses-4740-karusel.pdf`
- **Belge başlığı (yüklerken istenir):** Hesap neden kilitlendi? Event ID 4740 ile kaynağı bulma
- **Bağlantılı video:** w05 "Active Directory'de Hesap Neden Kilitlendi? Event ID 4740 ile Kaynağı Bulma", 19.01.2027 19:00'da yayında: https://youtu.be/S7IiJr8-L7w
- **Takvim notu:** w04 videosu 12.01 19:00'da açılıyor; li04'ün video satırı görevi 12.01 19:15'te. Bu gönderi ertesi gün sabah. w05'in Short'ları: s05a 21.01, s05b 23.01.

## Yayından önce

1. Gönderi oluştur > Belge ekle > PDF'i seçin > belge başlığını yazın > metni yapıştırın > Gönderiyi planla (13.01 09:30).
2. Paylaşıldıktan hemen sonra ilk yorumu BT Proses olarak ekleyin (ilk iki satır).
3. 19.01 19:00'da video herkese açık olunca ilk yorumu düzenleyip video satırını ekleyin.

## Gönderi metni

```text
Aynı kullanıcı bu sabah üçüncü kez arıyor: "Hesabım yine kilitlendi." Kilidi açıyorsunuz, kısa süre sonra yine kilitleniyor.

Çoğu zaman sorun kullanıcıda değil; eski parolayı hâlâ deneyen bir servis, zamanlanmış görev ya da cihazdadır. Kaynağı bulmanın yolu Event ID 4740'tan geçer:

📌 4740'ı PDC emulator'da arayın. Hatalı parola, kullanıcıya bildirilmeden önce PDC'ye iletilir; hesap kilitleme orada işlenir.
📌 En değerli alan Caller Computer Name: hatalı denemenin geldiği bilgisayar. Olayın XML'inde bu değer TargetDomainName alanında durur.
📌 Ad bir Exchange, RADIUS ya da RDS sunucusuysa, o sunucu yalnız aracıdır; asıl cihazı onun loglarında arayın.
📌 Kaynağı iki kayıtla doğrulayın: domain controller'da 4771 (Client Address, yani IP) ya da 4776, kaynak bilgisayarda 4625 (oturum türü ve süreç adı).

En sık suçlular: belirli bir hesapla çalışan servisler, zamanlanmış görevler, kalıcı ağ sürücüleri, telefondaki e-posta hesabı ve kurumsal Wi-Fi profili. Önce kaynağı düzeltin, sonra kilidi açın. Kısa sürede çok sayıda hesap kilitleniyorsa bir parola saldırısını da düşünün.

Gerçek bir ortamda aynı soruyu ACKLOG'a MCP ile sorduk. Domain controller'larda 4740 ve 4625 vardı, ama 4771 ve 4776 tek bir tane bile yoktu. Kerberos ve NTLM hata denetimi kapalıysa ya da bu olaylar SIEM'e gelmiyorsa, elinizde yalnız Caller Computer Name kalır. Gelişmiş denetim ilkesini kontrol etmek için iyi bir neden.

ACKLOG, domain controller'lardaki 4740, 4771 ve 4625 kayıtlarını ajan kurmadan, WMI ile tek yerde toplar; örneğin bir yönetici hesabı kilitlendiğinde alarm üretebilir.

Karuselde ilke ayarlarını, alanların nasıl okunacağını ve doğrulama akışını özetledik. 19 Ocak'ta YouTube'da PowerShell sorgularıyla anlatıyoruz. 4740 rehberi ilk yorumda.

BT Proses olarak, ACKLOG çözüm ortağı ekibimizle her hafta log yönetimi ve siber güvenlik üzerine pratik notlar paylaşıyoruz.

#ActiveDirectory #EventID4740 #SiberGüvenlik #SIEM #LogYönetimi
```

## İlk yorum

Paylaşımda (13.01):

```text
📖 Event ID 4740 rehberi (alanlar, PowerShell sorguları): https://logsiem.com/event-id/4740-hesap-kilitleme?utm_source=linkedin&utm_medium=social&utm_campaign=li05-event-4740&utm_content=first_comment
🔒 Hesap neden sürekli kilitlenir? En sık 8 neden: https://logsiem.com/wiki/kullanici-hesap-kilitleme-nedenleri?utm_source=linkedin&utm_medium=social&utm_campaign=li05-event-4740&utm_content=first_comment
```

19.01 19:00'dan sonra iki satırın arasına eklenecek:

```text
🎬 Video (Event ID 4740 ile kilitlenmenin kaynağı): https://youtu.be/S7IiJr8-L7w
```

## Ölçüm

- GA4: Edinme > Trafik edinme, kaynak `linkedin`, kampanya `li05-event-4740`.
- Lead e-postalarında "Lead Kaynağı" bloğu, Supabase'te `leads.answers.attribution`.

## Kaynaklar (karuseldeki bilgiler için)

- w05 anlatımı, `youtube/scripts/episodes/w05-event-4740.mjs`:
  - 04-ilke-ayarlar: eşik, süre, sayaç; öneri 10 deneme ve 15 dakika; varsayılan etki alanı ilkesinde eşik 0.
  - 05-pdc-emulator: hatalı parola PDC'ye iletilir, kilitleme PDC emulator'da işlenir, `(Get-ADDomain).PDCEmulator`.
  - 06-denetim: 4740 Audit User Account Management, 4771 Audit Kerberos Authentication Service, 4776 Audit Credential Validation, 4625 Audit Logon.
  - 08-event-4740: Subject, Account That Was Locked Out, Caller Computer Name; XML'de TargetDomainName; kilit açılınca 4767.
  - 09-caller-yorum, 10-netlogon: aracı sunucular, etki alanı dışı adlar, Subject SYSTEM değilse; `nltest /dbflag:0x2080ffff`, `nltest /dbflag:0x0`.
  - 12-event-4625, 13-event-4771, 14-akis: 0xC000006A, 0xC0000234; oturum türü 3/4/5; süreç adı; 4771 yalnız DC'de, Client Address, 0x18 ve 0x17.
  - 16-nedenler-kayitli, 17-nedenler-cihaz: kök nedenler, parola saldırısı uyarısı.
  - 19-ps-4740: Get-WinEvent FilterHashtable sorgusu.
  - 23-acklog, 25-mcp-kaynak: ACKLOG ajansız WMI toplama, alarm; DC'lerde 4771 ve 4776 sıfır.
- Microsoft Learn ile 16.12.2026'da ayrıca kontrol edildi: Account lockout threshold (varsayılan 0, öneri 10), Reset account lockout counter after (öneri 15), Account lockout duration (0: yönetici açana kadar kilitli), 4740 (Caller Computer Name, izleme önerileri), 4771 (yalnız DC, Client Address, 0x18, 0x17), 4625 (0xC000006A, 0xC0000234, oturum türleri), FSMO rolleri (kilitleme PDC emulator'da işlenir).
- Sayfa 8'deki tablo gerçek bir ortamın verisidir (ACKLOG, son 7 gün; 16.12.2026'da yeniden sorgulandı: DC'lerde 4740 ve 4625 var, 4771 ve 4776 sıfır). Kurum, hesap ve sunucu adları kullanılmadı; yalnız var / 0 gösterildi.
- Sayfa 4'teki ACKLOG sorgusu `check_query` ile geçerli bulundu: `EventID=4740 | agg count by TargetUserName, TargetDomainName | sort - count`.
- Karuseldeki hesap ve bilgisayar adları (`kullanici01`, `PC-042`) ile saatler örnektir.
- Karuselin kaynağı: `carousel.html`. Yeniden üretmek için: `node linkedin/scripts/render-carousel.mjs linkedin/li05-event-4740 BTProses-4740-karusel.pdf`
