# LinkedIn 01 · 5651 karuseli (BT Proses şirket sayfası)

- **Sayfa:** https://www.linkedin.com/company/bt-proses/
- **Yayın:** Çarşamba 23.12.2026, 09:30
- **Biçim:** Belge gönderisi (PDF karusel, 8 sayfa, 1080×1350)
- **Dosya:** `out/BTProses-5651-karusel.pdf`
- **Belge başlığı (yüklerken istenir):** 5651: 2 yıl, 4 parça, 1 soru

## Yayından önce

1. Sayfanın "Hakkında" metnine log yönetimi / ACKLOG bölümünü ve logsiem.com bağlantısını ekleyin.
2. (Yapıldı 16.12) Video herkese açık: https://youtu.be/NDmAFyPFx9w (5651 okunuşu düzeltilmiş sürüm; eski 0uwOCuq8XIo gizli).
3. Gönderi oluştur > Belge ekle > PDF'i seçin > belge başlığını yazın > metni yapıştırın.
4. Paylaşır paylaşmaz ilk yorumu ekleyin.

## Gönderi metni

```text
Çalışanlarınıza ya da misafirlerinize internet veriyorsanız 5651 sizi de ilgilendiriyor.

Yönetmelik, kişilere belli bir yerde ve belli bir süre internet kullanım olanağı sağlayan herkesi "toplu kullanım sağlayıcı" sayıyor. Bu yüzden şirketler, oteller, hastaneler, okullar ve kafeler genellikle kapsamda.

Yükümlülük kısa: erişim kayıtlarını iki yıl saklamak.
Zor kısmı şu: "erişim kaydı" 4 parçadan oluşuyor.

1️⃣ İç IP adresi, kullanım başlangıç ve bitiş zamanı
2️⃣ O IP'yi kullanan cihazın MAC adresi
3️⃣ Hedef IP adresi
4️⃣ NAT varsa kullanıcıya verilen gerçek IP ve port

Bu parçalar DHCP, firewall ve NAT kayıtlarından ayrı ayrı gelir. Biri eksikse denetimde sorulan soruya cevap veremezsiniz: "Bu IP, o tarih ve saatte hangi cihazdaydı?"

Temmuz 2026'dan beri 5651'deki yetki Siber Güvenlik Başkanlığında; yeni düzenleme çıkana kadar mevcut yönetmelik uygulanıyor.

Karuselde 4 parçayı, nereden toplanacaklarını, en sık 3 hatayı ve 2 dakikalık bir testi özetledik. Ücretsiz 5651 kontrol listesi ve konuyu birincil kaynaklardan anlatan videomuz ilk yorumda.

BT Proses olarak, ACKLOG çözüm ortağı ekibimizle her hafta log yönetimi ve siber güvenlik üzerine pratik notlar paylaşacağız.

#5651 #LogYönetimi #SIEM #SiberGüvenlik #BilgiGüvenliği
```

## İlk yorum

```text
✅ Ücretsiz 5651 Kontrol Listesi: https://logsiem.com/araclar/5651-checklist?utm_source=linkedin&utm_medium=social&utm_campaign=li01-5651&utm_content=first_comment
🎬 Video (5651 Loglama 2026): https://youtu.be/NDmAFyPFx9w
📖 Detaylı rehber: https://logsiem.com/wiki/5651-sayili-kanun-log-tutma-suresi?utm_source=linkedin&utm_medium=social&utm_campaign=li01-5651&utm_content=first_comment
```

## Ölçüm

- GA4: Edinme > Trafik edinme, kaynak `linkedin`, kampanya `li01-5651`.
- Lead e-postalarında "Lead Kaynağı" bloğu, Supabase'te `leads.answers.attribution`.

## Kaynaklar (karuseldeki bilgiler için)

- İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik, md. 3 (tanımlar), md. 4 (iki yıl), md. 5 (ticari amaçlılar, günlük bütünlük değeri), md. 4/1-c (kamuya açık alanlarda kullanıcı tanımlama).
- 5651 sayılı Kanun md. 7; 7590 sayılı Kanun (24.07.2026) ile "Kurum" → "Başkanlık" (Siber Güvenlik Başkanlığı).
- Karuselin kaynağı: `carousel.html`. Yeniden üretmek için: `node linkedin/scripts/render-carousel.mjs linkedin/li01-5651 BTProses-5651-karusel.pdf`
