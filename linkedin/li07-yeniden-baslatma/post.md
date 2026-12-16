# LinkedIn 07 · Sunucu yeniden başlatma karuseli (BT Proses şirket sayfası)

- **Sayfa:** https://www.linkedin.com/company/bt-proses/ (yönetici: https://www.linkedin.com/company/120674331/admin/)
- **Yayın:** Çarşamba 27.01.2027, 09:30 (16.12.2026'da LinkedIn'de planlandı)
- **Biçim:** Belge gönderisi (PDF karusel, 8 sayfa, 1080×1350)
- **Dosya:** `out/BTProses-yeniden-baslatma-karusel.pdf`
- **Belge başlığı (yüklerken istenir, en çok 58 karakter):** Sunucu neden yeniden başladı? 1074, 6008 ve 41
- **Bağlantılı video:** w07 "Sunucu Neden Yeniden Başladı? Event ID 1074, 6008 ve 41", 02.02.2027 19:00'da yayında: https://youtu.be/5sXvtRc_O2c
- **Takvim notu:** w06 videosu 26.01 19:00'da açılıyor, li06'nın video satırı görevi 26.01 19:15'te; bu gönderi ertesi sabah. w07'nin Short'ları: s07a 04.02 (susan log kaynağı), s07b 06.02.

## Yayından önce

1. Gönderi oluştur > Belge ekle > PDF'i seçin > belge başlığını yazın > metni yapıştırın > Gönderiyi planla (27.01 09:30).
2. Paylaşıldıktan hemen sonra ilk yorumu BT Proses olarak ekleyin (ilk iki satır). Zamanlanmış görev: `linkedin-li07-ilk-yorum`, 27.01 09:40.
3. 02.02 19:00'da video herkese açık olunca ilk yorumu düzenleyip video satırını ekleyin. Zamanlanmış görev: `linkedin-li07-video-satiri`, 02.02 19:15.

## Gönderi metni

```text
Sabah geldiniz, sunucunun çalışma süresi sıfırlanmış. Biri mi yeniden başlattı, bir güncelleme mi, elektrik mi kesildi, yoksa mavi ekran mı? Cevap tahminde değil, Windows'un System günlüğünde.

Her yeniden başlatmada üç soru sorun:

1️⃣ Planlı mıydı? Event ID 1074 (User32), kapanışı isteyen süreci, kullanıcıyı, Reason Code'u ve kapatma türünü yazar. Süreç wmiprvse.exe ise istek WMIPrvSE sürecinden gelmiştir; Microsoft asıl kaynağı bulmak için WMI-Activity izini öneriyor.

2️⃣ Beklenmedik miydi? Bunu 6008 ve 41 (Kernel-Power) söyler. İkisi de kapanış anında değil, bir sonraki açılışta yazılır.

3️⃣ Neden oldu? 41 kaydının alanlarına bakın. BugcheckCode doluysa mavi ekran: 1001 kaydına ve dump dosyasına geçin. Bu alan ondalık yazılır; 159, belgelerdeki 0x9F'dir. PowerButtonTimestamp doluysa biri güç düğmesine basılı tutmuştur. Hepsi sıfırsa Windows kod yazamamıştır: elektrik kesintisi, yetersiz güç kaynağı ya da yanıt vermeyen bir sistem.

Gerçek bir ortamda aynı soruyu ACKLOG'a MCP ile sorduk: son 30 günde yalnız bir sunucuda planlı yeniden başlatma vardı, 6008 ve 41 hiç yoktu. İyi haber gibi. Ama Security logu 23 sunucudan gelirken System logu yalnız birinden geliyordu. Bu kayıtlar System günlüğüne yazıldığı için diğer 22 sunucuda sıfır, "olmadı" değil "bilinmiyor" demek. Sıfır sonuç, ancak doğru log toplanıyorsa iyi haberdir.

ACKLOG, Windows loglarını ajan kurmadan, WMI ile tek yerde toplar; bir sunucudan log gelmezse alarm üretir, 41 ve 6008 için kural yazıp bildirim alabilirsiniz.

Karuselde 1074, 6008 ve 41'i okumayı, Reason Code'u ve tek bir PowerShell sorgusunu özetledik. 2 Şubat'ta YouTube'da adım adım anlatıyoruz. 1074, 6008 ve 41 rehberi ile MCP sayfası ilk yorumda.

BT Proses olarak, ACKLOG çözüm ortağı ekibimizle her hafta log yönetimi ve siber güvenlik üzerine pratik notlar paylaşıyoruz.

#WindowsServer #EventID #PowerShell #SIEM #LogYönetimi
```

## İlk yorum

Paylaşımda (27.01):

```text
📖 Event ID 1074, 6008 ve 41 rehberi (alanlar, PowerShell sorgusu): https://logsiem.com/event-id/41-6008-1074-sunucu-yeniden-baslatma?utm_source=linkedin&utm_medium=social&utm_campaign=li07-yeniden-baslatma&utm_content=first_comment
🤖 Tüm sunuculara Türkçe soru, ACKLOG MCP: https://logsiem.com/mcp?utm_source=linkedin&utm_medium=social&utm_campaign=li07-yeniden-baslatma&utm_content=first_comment
```

02.02 19:00'dan sonra iki satırın arasına eklenecek:

```text
🎬 Video (sunucu neden yeniden başladı?): https://youtu.be/5sXvtRc_O2c
```

Not: İlk satırdaki rehber sayfası 16.12.2026'da eklendi (commit 9296103, birleştirme 63c71e1) ve yayında doğrulandı.

## Ölçüm

- GA4: Edinme > Trafik edinme, kaynak `linkedin`, kampanya `li07-yeniden-baslatma`.
- Lead e-postalarında "Lead Kaynağı" bloğu, Supabase'te `leads.answers.attribution`.

## Kaynaklar (karuseldeki bilgiler için)

- w07 anlatımı, `youtube/scripts/episodes/w07-sunucu-yeniden-basladi.mjs`:
  - 02-uc-soru: üç soru yöntemi.
  - 04-1074-olay, 06-1074-ipuclari: 1074 alanları, wmiprvse.exe, WMI-Activity izi.
  - 05-reason-code: bayraklar.
  - 08-6008-olay, 09-41-olay, 10-41-senaryo, 12-diziler: 6008, 41, BugcheckCode ve PowerButtonTimestamp, dört tipik dizi.
  - 14-ps-temel, 19-sinirlar: Get-WinEvent sorgusu ve sunucu sunucu sorgulamanın sınırları.
  - 21-acklog, 22-mcp-restart, 23-mcp-41: ACKLOG ve gerçek veri bulgusu.
- Microsoft Learn ile 16.12.2026'da ayrıca kontrol edildi:
  - Event ID 41 sorun giderme makalesi: 41 mesajı ve bir sonraki açılışta yazılması; BugcheckCode'un ondalık yazılması (159 = 0x9F); PowerButtonTimestamp senaryosu; tüm alanlar sıfırken güç kesintisi, yetersiz güç kaynağı, yanıt vermeyen sistem. Aşırı ısınma bu senaryonun nedeni olarak geçmediği için yazılmadı.
  - WMI kaynaklı kapanış makalesi: örnek 1074 kaydı (wmiprvse.exe, Reason Code 0x80070015, Shutdown Type shutdown), WMIPrvSE süreci ve WMI-Activity izi.
  - System Shutdown Reason Codes: 0x80000000 planlı, 0x40000000 kullanıcı tanımlı, 0x00020000 işletim sistemi, 0x00060000 güç, 0x00070000 eski API (InitiateSystemShutdown), 0x00000011 hotfix, 0x00000015 WMI.
  - Monitoring Reliability and Availability (Windows 2000): 6008 beklenmedik kapanış ve yeniden açılışta yazılması; 6005 açılış, 6006 temiz kapanış kaydı. "Son canlı zaman damgası" ayrıntısı yalnız Windows 2000 Server için yazıldığından kullanılmadı.
  - Get-WinEvent ve FilterHashtable sayfaları: filtre olaylar okunurken uygulanır, Where-Object'ten verimlidir; Get-EventLog yalnız klasik günlükleri okur, Get-WinEvent onun yerine tasarlanmıştır.
  - Event ID 1076 kaynak sayfada geçmediği için karusele alınmadı.
- Sayfa 8'deki bulgu gerçek bir ortamın verisidir (ACKLOG, 16.12.2026'da yeniden sorgulandı): son 30 günde 1074 altı kez, 6005 ve 6006 beşer kez, hepsi tek sunucuda; 6008 ve 41 sıfır. Son 7 günde Security kanalı 23 sunucudan, System kanalı yalnız 1 sunucudan geliyor. Sunucu, kurum ve kullanıcı adları kullanılmadı.
- Kapaktaki tarih ve saat (16.12.2026 02:47:13) örnektir.
- Karuselin kaynağı: `carousel.html`. Yeniden üretmek için: `node linkedin/scripts/render-carousel.mjs linkedin/li07-yeniden-baslatma BTProses-yeniden-baslatma-karusel.pdf`
