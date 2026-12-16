# LinkedIn 04 · 5651 log imzalama karuseli (BT Proses şirket sayfası)

- **Sayfa:** https://www.linkedin.com/company/bt-proses/ (yönetici: https://www.linkedin.com/company/120674331/admin/)
- **Yayın:** Çarşamba 06.01.2027, 09:30
- **Biçim:** Belge gönderisi (PDF karusel, 8 sayfa, 1080×1350)
- **Dosya:** `out/BTProses-5651-imza-karusel.pdf`
- **Belge başlığı (yüklerken istenir):** 5651 log imzalama: zorunlu mu, nasıl doğrulanır?
- **Bağlantılı video:** w04 "5651 Log İmzalama ve Zaman Damgası: Zorunlu mu, Nasıl Doğrulanır?", 12.01.2027 19:00'da yayında: https://youtu.be/ISwkUhpPgi8
- **Takvim notu:** w03 videosu 05.01 19:00'da açılıyor; li03'ün video satırı görevi 05.01 19:15'te. Bu gönderi ertesi sabah.

## Yayından önce

1. Gönderi oluştur > Belge ekle > PDF'i seçin > belge başlığını yazın > metni yapıştırın > Gönderiyi planla (06.01 09:30).
2. Paylaşıldıktan hemen sonra ilk yorumu BT Proses olarak ekleyin (ilk iki satır).
3. 12.01 19:00'da video herkese açık olunca ilk yorumu düzenleyip video satırını ekleyin.

## Gönderi metni

```text
Bir denetimde iki yıl önceki bir günün internet erişim kayıtları istendi. Dosyayı verdiniz. Peki o günden beri değişmediğini nasıl kanıtlarsınız?

5651 kapsamında log imzalama ve zaman damgası en çok sorulan konulardan biri. Resmî metinlere bakınca tablo şöyle:

📌 5651 sayılı Kanun (md. 5 ve 6) trafik bilgisinin doğruluğunu, bütünlüğünü ve gizliliğini ister; yöntemini yazmaz.
📌 Usul ve Esaslar Yönetmeliği (md. 7 ve 8), dosya bütünlük değerlerinin zaman damgası ile saklanmasını yer sağlayıcıdan ve vekil sunucu hizmeti veren erişim sağlayıcıdan ister.
📌 Toplu Kullanım Sağlayıcıları Yönetmeliği (md. 5), ticari olanlardan bütünlüğü teyit eden bir değerin her gün kaydedilmesini ister; zaman damgası kelimesi geçmez.

Yani "zaman damgası herkese zorunlu" demek metinle örtüşmez. Ama kayıtların o tarihte var olduğunu bağımsız bir tarafla kanıtlamanızı sağlayan odur.

Üç kavram sık karıştırılır: hash dosyanın değişip değişmediğini, imza kimin imzaladığını, zaman damgası o tarihte var olup olmadığını gösterir. Zaman damgası alırken logun kendisi değil, yalnız hash'i gönderilir.

Denetimde doğrulama üç kontrol ve bir tutanaktır: hash (Get-FileHash, sha256sum), imza ve zaman damgası (openssl ts -verify). En sinsi sorun ise doğrulamada değil, daha önce başlar: o güne ait dosya hiç yoktur, çünkü kaynak log göndermemiştir. İmza yalnız gelen logu korur.

ACKLOG log dosyalarını kendi imzasıyla imzalar ve her dosya için SHA-256 hesaplar; TÜBİTAK Kamu SM zaman damgası isteğe bağlıdır. Bir kaynaktan log gelmediğinde de alarm üretir.

Karuselde kimin için ne yazılı olduğunu, doğrulama adımlarını ve 5 maddelik bir kontrol listesini özetledik. 12 Ocak'ta YouTube'da madde numaralarıyla anlatıyoruz. Rehber ve uyumluluk testi ilk yorumda.

Not: Bu paylaşım hukuki danışmanlık değildir; mevzuat bilgileri Aralık 2026 itibarıyladır.

BT Proses olarak, ACKLOG çözüm ortağı ekibimizle her hafta log yönetimi ve siber güvenlik üzerine pratik notlar paylaşıyoruz.

#5651 #ZamanDamgası #LogYönetimi #SiberGüvenlik #SIEM
```

## İlk yorum

Paylaşımda (06.01):

```text
📖 Zaman damgası rehberi (mevzuat maddeleri, doğrulama adımları): https://logsiem.com/wiki/loglarin-zaman-damgasi-ile-imzalanmasi?utm_source=linkedin&utm_medium=social&utm_campaign=li04-5651-imza&utm_content=first_comment
✅ 5651 uyumluluk testi: https://logsiem.com/uyumluluk-testi?utm_source=linkedin&utm_medium=social&utm_campaign=li04-5651-imza&utm_content=first_comment
```

12.01 19:00'dan sonra iki satırın arasına eklenecek:

```text
🎬 Video (5651 log imzalama ve zaman damgası): https://youtu.be/ISwkUhpPgi8
```

## Ölçüm

- GA4: Edinme > Trafik edinme, kaynak `linkedin`, kampanya `li04-5651-imza`.
- Lead e-postalarında "Lead Kaynağı" bloğu, Supabase'te `leads.answers.attribution`.

## Kaynaklar (karuseldeki bilgiler için)

- w04 anlatımı, `youtube/scripts/episodes/w04-5651-imzalama.mjs`:
  - 02-kisa-cevap, 04-kanun, 05-usul-esaslar, 06-toplu-kullanim, 10-ozet-tablo: kimin için ne yazılı.
  - 12-hash, 13-imza, 14-zaman-damgasi-tanim: üç kavram, 5070 sayılı Kanun tanımı, Kamu SM.
  - 15-zaman-damgasi-surec: yalnız hash gönderilir, RFC 3161, UTC ile en fazla 1 saniye sapma, kullanıcı adı/parola, kontör.
  - 17-dogrulama-adimlar, 18-hash-kod, 19-zaman-damgasi-kod: üç kontrol, tutanak, Get-FileHash, sha256sum -c, openssl ts -verify ("Verification: OK"), kopya üzerinde doğrulama.
  - 20-hatalar: başarısızlık nedenleri.
  - 22-acklog, 23-mcp-kaynak: ACKLOG imzası, SHA-256, isteğe bağlı Kamu SM, log gelmeyen kaynak alarmı; imza yalnız gelen logu korur.
  - 24-kontrol-listesi: beş adım.
- Resmî metinler (madde numaralarıyla), w04 video açıklamasındaki kaynak listesi:
  - 5651 sayılı Kanun md. 5, 6: https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=5651&MevzuatTur=1&MevzuatTertip=5
  - Usul ve Esaslar Hakkında Yönetmelik md. 3, 7, 8: https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=11746&MevzuatTur=7&MevzuatTertip=5
  - İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik md. 3, 4, 5: https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=23501&MevzuatTur=7&MevzuatTertip=5
  - 7590 sayılı Kanun md. 26, 27 (Resmî Gazete 31.07.2026): https://www.resmigazete.gov.tr/eskiler/2026/07/20260731-2.htm
  - 5070 sayılı Elektronik İmza Kanunu md. 3: https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=5070&MevzuatTur=1&MevzuatTertip=5
  - TÜBİTAK Kamu SM Zaman Damgası Uygulama Esasları; RFC 3161; OpenSSL `openssl-ts` belgeleri.
- Site rehberi aynı içerikte: logsiem.com/wiki/loglarin-zaman-damgasi-ile-imzalanmasi (16.12.2026'da kontrol edildi).
- Karuseldeki dosya adı (`erisim-2025-01-14.log`) ve komutlar örnektir; gerçek log verisi yoktur.
- Karuselin kaynağı: `carousel.html`. Yeniden üretmek için: `node linkedin/scripts/render-carousel.mjs linkedin/li04-5651-imza BTProses-5651-imza-karusel.pdf`
