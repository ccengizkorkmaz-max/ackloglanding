# LinkedIn 02 · Event ID 4625 karuseli (BT Proses şirket sayfası)

- **Sayfa:** https://www.linkedin.com/company/bt-proses/
- **Yayın:** Çarşamba 23.12.2026, 09:30
- **Biçim:** Belge gönderisi (PDF karusel, 8 sayfa, 1080×1350)
- **Dosya:** `out/BTProses-4625-karusel.pdf`
- **Belge başlığı (yüklerken istenir):** Event ID 4625: Başarısız girişin 3 sorusu
- **Bağlantılı video:** w02 "Event ID 4625: Başarısız Oturum Açmaları Okumak ve Brute Force'u Yakalamak", 29.12.2026 19:00'da yayında: https://youtu.be/rlmXwz5x8Sg

## Yayından önce

1. Gönderi oluştur > Belge ekle > PDF'i seçin > belge başlığını yazın > metni yapıştırın > Gönderiyi planla (23.12 09:30).
2. Paylaşıldıktan hemen sonra ilk yorumu BT Proses olarak ekleyin (ilk iki satır).
3. 29.12 19:00'da video herkese açık olunca ilk yorumu düzenleyip video satırını ekleyin.

## Gönderi metni

```text
Windows her başarısız oturum açmayı Event ID 4625 olarak kaydeder. Doğru okunduğunda bu tek kayıt üç soruya cevap verir.

🔎 Neden başarısız oldu?
Sub Status kodu söyler: 0xC000006A şifre yanlış, 0xC0000064 böyle bir kullanıcı yok, 0xC0000234 hesap kilitli.

🔎 Nasıl denendi?
Logon Type söyler: 2 makinenin başında, 3 ağ üzerinden, 10 uzak masaüstü (NLA açıksa RDP denemeleri de 3 görünür).

🔎 Nereden geldi?
Kaynak IP adresi ve makine adı söyler.

Üç alan birlikte okununca desenler ortaya çıkar. Tek hesaba çok sayıda deneme brute force'tur. Tek kaynaktan çok sayıda hesaba birer ikişer deneme password spraying'dir ve kilit eşiğine takılmaz. 0xC0000064 yoğunlaşması kullanıcı adı taramasıdır.

En kritik an: bir dizi 4625'in ardından aynı kaynaktan başarılı bir giriş (4624) gelmesi.

Bir not: kayıt, girişin denendiği makinede oluşur. Yalnız Domain Controller'a bakmak yetmez; internete açık sunucuların ve RDP sunucularının logları da toplanmalı.

Karuselde kodları, oturum türlerini, üç deseni ve 2 dakikalık bir kontrolü özetledik. Detaylı rehber ilk yorumda.

BT Proses olarak, ACKLOG çözüm ortağı ekibimizle her hafta log yönetimi ve siber güvenlik üzerine pratik notlar paylaşıyoruz.

#SiberGüvenlik #WindowsServer #ActiveDirectory #SIEM #LogYönetimi
```

## İlk yorum

Paylaşımda (23.12):

```text
📖 Event ID 4625 rehberi (kodların tam tablosu, örnek kayıt, sorgular): https://logsiem.com/event-id/4625-basarisiz-oturum-acma?utm_source=linkedin&utm_medium=social&utm_campaign=li02-event-4625&utm_content=first_comment
🛡️ Brute force tespiti: https://logsiem.com/kullanim/brute-force-saldirisi-tespiti?utm_source=linkedin&utm_medium=social&utm_campaign=li02-event-4625&utm_content=first_comment
```

29.12 19:00'dan sonra iki satırın arasına eklenecek:

```text
🎬 Video (Event ID 4625): https://youtu.be/rlmXwz5x8Sg
```

## Ölçüm

- GA4: Edinme > Trafik edinme, kaynak `linkedin`, kampanya `li02-event-4625`.
- Lead e-postalarında "Lead Kaynağı" bloğu, Supabase'te `leads.answers.attribution`.

## Kaynaklar (karuseldeki bilgiler için)

- logsiem.com/event-id/4625-basarisiz-oturum-acma (Sub Status tablosu, Logon Type, desenler, auditpol, kaydın oluştuğu makine).
- Microsoft Learn, "4625(F): An account failed to log on" (Status/Sub Status kodları, Logon Type değerleri).
- Kodlar: 0xC000006D genel oturum açma hatası; 0xC000006A yanlış şifre; 0xC0000064 kullanıcı yok; 0xC0000234 hesap kilitli; 0xC0000072 hesap devre dışı; 0xC000015B oturum türü için yetki yok.
- Karuseldeki IP adresi 203.0.113.10 belgeleme için ayrılmış adrestir (RFC 5737); gerçek veri yoktur.
- Karuselin kaynağı: `carousel.html`. Yeniden üretmek için: `node linkedin/scripts/render-carousel.mjs linkedin/li02-event-4625 BTProses-4625-karusel.pdf`
