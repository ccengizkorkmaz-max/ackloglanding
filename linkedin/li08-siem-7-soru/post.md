# LinkedIn 08 · SIEM alırken sorulacak 7 soru karuseli (BT Proses şirket sayfası)

- **Sayfa:** https://www.linkedin.com/company/bt-proses/ (yönetici: https://www.linkedin.com/company/120674331/admin/)
- **Yayın:** Çarşamba 03.02.2027, 09:30 (17.12.2026'da LinkedIn'de planlandı)
- **Biçim:** Belge gönderisi (PDF karusel, 9 sayfa, 1080×1350)
- **Dosya:** `out/BTProses-SIEM-7-soru-karusel.pdf`
- **Belge başlığı (yüklerken istenir, en çok 58 karakter):** SIEM alırken sorulacak 7 soru: EPS, lisans, saklama
- **Bağlantılı video:** w08 "SIEM Alırken Sorulacak 7 Soru: EPS, Lisans, Saklama Süresi, Yerli Ürün", 09.02.2027 19:00'da yayında: https://youtu.be/285kvI7rf0o (17.12.2026'da 4734 m.63 düzeltmesiyle yeniden yüklendi; eski UIymIkyF1wc private, silinmedi)
- **Takvim notu:** w07 videosu 02.02 19:00'da açılıyor, li07'nin video satırı görevi 02.02 19:15'te; bu gönderi ertesi sabah. Araya giren Short'lar: s07a 04.02, s07b 06.02. w08'in Short'ları: s08a 11.02 (SIEM nedir), s08b 13.02 (EPS nedir).

## Yayından önce

1. Gönderi oluştur > Belge ekle > PDF'i seçin > belge başlığını yazın > metni yapıştırın > Gönderiyi planla (03.02 09:30).
2. Paylaşıldıktan hemen sonra ilk yorumu BT Proses olarak ekleyin (ilk iki satır). Zamanlanmış görev: `linkedin-li08-ilk-yorum`, 03.02 09:40.
3. 09.02 19:00'da video herkese açık olunca ilk yorumu düzenleyip video satırını ekleyin. Zamanlanmış görev: `linkedin-li08-video-satiri`, 09.02 19:15 (yeni kimlik 285kvI7rf0o; önce oEmbed ile videonun açık olduğunu kontrol eder).

## Gönderi metni

```text
Bir SIEM teklifi aldınız, belki üç tane. Biri EPS'e göre fiyatlıyor, biri günlük GB'a, biri cihaz sayısına. Hangisi ucuz? Bu haliyle bilinemez; önce teklifleri aynı varsayımla karşılaştırılabilir hale getirmek gerekiyor.

Üreticiden bağımsız 7 soru:

1️⃣ Kaç EPS üretiyorum? Ortalama, günlük olay sayısının 86.400'e bölümüdür. Ama sistemi ortalamaya değil tepeye göre boyutlandırın ve tahmin yerine birkaç günlük gerçek logu sayın.

2️⃣ Lisans neye göre ölçülüyor? EPS modelinde tepe aşımında ne olduğunu, GB/gün modelinde hacmin ham mı sıkıştırılmış mı ölçüldüğünü sorun. Cihaz modelinde çok log üreten bir firewall da tek cihazdır.

3️⃣ Ne kadar, nerede saklayacağım? 1.000 EPS ve olay başına 500 bayt, yılda yaklaşık 15,8 TB ham veri eder. Sıcak ve soğuk katmanın süresini ayrı yazdırın.

4️⃣ Kaynaklarımı ayrıştırabiliyor mu? Hazır ayrıştırıcı sizin model ve sürümünüz için mi, özel uygulama loglarını kim yazacak?

5️⃣ Neyi tespit ediyor? Kural sayısı yerine senaryo listesi isteyin, ince ayarı kimin yapacağını sorun.

6️⃣ Kendi sunucum mu, bulut mu? Loglar yurt dışında tutulacaksa KVKK madde 9 devreye girer; aktarım KVK Kurulu'nun standart sözleşmesine dayanıyorsa sözleşme imzadan sonra 5 iş günü içinde KVK Kurumu'na bildirilir.

7️⃣ Destek ve yerli ürün: yanıt süresi sözleşmede olsun. Kamu ihalelerinde 4734 sayılı Kanun'un 63. maddesine göre yerli yazılım ürünü teklif eden istekliye %15 fiyat avantajı sağlanması mecburidir; yerli malı belgesini isteyin.

Gerçek bir ortamda ACKLOG'a MCP ile son 7 günün saatlik olay sayısını sorduk: ortalama saniyede 511 olay, hafta içi mesai saatlerinde 822, hafta sonu 361. Kapasite ortalamaya göre seçilseydi, her iş günü mesai boyunca yük bunun yaklaşık %60 üstünde olurdu.

Teklifleri yan yana koymadan önce en az üç yıllık toplam maliyeti çıkarın: lisans, donanım ve depolama, bakım, kurulum, insan, eğitim. Sonra deneme kurulumunda kendi loglarınızla ölçün. ACKLOG'u bu listeyle deneyebilirsiniz: Windows loglarını ajansız (WMI) toplar, ayrıştırma kurallarını kod yazmadan ham log üzerinde test edersiniz, bir kaynak susarsa alarm üretir.

Karuselde 7 sorunun kontrol listesini özetledik. 9 Şubat'ta YouTube'da adım adım anlatıyoruz. EPS hesaplayıcı ve demo talep sayfası ilk yorumda.

BT Proses olarak, ACKLOG çözüm ortağı ekibimizle her hafta log yönetimi ve siber güvenlik üzerine pratik notlar paylaşıyoruz.

#SIEM #EPS #KVKK #SiberGüvenlik #LogYönetimi
```

## İlk yorum

Paylaşımda (03.02):

```text
📊 EPS hesaplayıcı (ilk boyutlandırma için): https://logsiem.com/araclar/eps-hesaplayici?utm_source=linkedin&utm_medium=social&utm_campaign=li08-siem-7-soru&utm_content=first_comment
🧪 Deneme kurulumu için demo talebi: https://logsiem.com/demo-talep?utm_source=linkedin&utm_medium=social&utm_campaign=li08-siem-7-soru&utm_content=first_comment
```

09.02 19:00'dan sonra iki satırın arasına eklenecek:

```text
🎬 Video (SIEM alırken sorulacak 7 soru): https://youtu.be/285kvI7rf0o
```

## Ölçüm

- GA4: Edinme > Trafik edinme, kaynak `linkedin`, kampanya `li08-siem-7-soru`.
- Lead e-postalarında "Lead Kaynağı" bloğu, Supabase'te `leads.answers.attribution`.

## Kaynaklar (karuseldeki bilgiler için)

- w08 anlatımı, `youtube/scripts/episodes/w08-siem-alirken-7-soru.mjs`:
  - 01-giris: üç teklif, üç ölçü.
  - 03-eps-nedir, 04-eps-olcum: EPS tanımı, 86.400 bölmesi, tepe ve ölçüm adımları.
  - 06-lisans-modelleri, 07-lisans-sorular: üç lisans modeli ve teklif soruları.
  - 09-depolama, 10-sicak-soguk, 11-kvkk-saklama: depolama hesabı, katmanlar, KVKK 3 ve 4/2-d.
  - 13-kaynaklar, 15-tespit: ayrıştırma ve tespit soruları.
  - 17-kurum-ici-bulut, 18-kvkk-yurt-disi: kurulum yeri ve KVKK 9.
  - 20-destek-yerli, 22-tco, 23-poc: destek, yerli malı, toplam maliyet, deneme kurulumu.
  - 25-acklog: ACKLOG cümlesi (ajansız WMI toplama, kodsuz ayrıştırma ve ham log üzerinde test, susan kaynak alarmı).
- Depolama hesabı: 1.000 × 500 bayt = 500 KB/sn; × 86.400 = 43,2 GB/gün; × 365 = 15,77 TB/yıl (ondalık birimler).
- KVKK, 17.12.2026'da kvkk.gov.tr'deki kanun metniyle kontrol edildi (https://www.kvkk.gov.tr/Icerik/6649/Personal-Data-Protection-Law, Türkçe metin esastır):
  - Madde 3 kişisel veri tanımı ve madde 4/2-d saklama ilkesi.
  - Madde 9 "Değişik: 2/3/2024-7499/34". Aktarım için 5. ya da 6. maddedeki bir şart ve yeterlilik kararı; karar yoksa uygun güvencelerden biri (dördü var: Kurul izniyle anlaşma, bağlayıcı şirket kuralları, Kurul'un ilan ettiği standart sözleşme, Kurul izniyle yazılı taahhüt). Standart sözleşme imzadan sonra beş iş günü içinde Kuruma bildirilir (bildirmemenin idari para cezası 18/1-d'de). Arızi aktarım istisnaları ancak güvence sağlanamıyorsa geçerlidir.
- 4734 madde 63, 17.12.2026'da KİK'in yayımladığı kanun metninden okundu (https://dosyalar.kik.gov.tr/genel/IhaleGovTr/Kanunlar/4734.docx):
  - 63/c (Değişik: 18/06/2017-7033/74): mal alımında yerli malı teklif edene %15'e kadar fiyat avantajı sağlanabilir.
  - Aynı bentte, Bakanlıkça belirlenip Kurumca ilan edilen listedeki mallarda ve yerli yazılım ürünü teklif edene %15 avantaj mecburidir.
  - 63/e: yerli malı, yerli malı belgesiyle belgelendirilir.
  - **Not:** w08 anlatımı (20-destek-yerli) 17.12.2026'da düzeltildi: artık hem genel kuralı (%15'e kadar) hem yerli yazılım ürününde %15'in mecburi olduğunu söylüyor ve yerli malı belgesini istemeyi öneriyor. Video yeniden yüklendi (285kvI7rf0o); karusel, metin ve video aynı hükmü kullanıyor.
- Sayfa 9'daki bulgu gerçek bir ortamın verisidir (ACKLOG, 17.12.2026'da MCP ile sorgulandı: `* | agg count | timespan 1h`, son 7 gün, alım zamanına göre). 10.12 09:00 ile 17.12 08:00 arasındaki 167 tam saatte 307,35 milyon olay. Saatlik ortalamaların EPS karşılıkları: 7 gün ortalaması 511; hafta içi 09:00-17:00 ortalaması 822; hafta içi 00:00-07:00 ortalaması 408; hafta sonu (12-13.12) ortalaması 361; en yoğun saat 877 (pazartesi 14.12, 13:00). 822 / 511 = 1,61, metinde "yaklaşık %60". Hafta içi günlük toplam 48-51 milyon, hafta sonu 31 milyon olay. Kurum ve kaynak adları kullanılmadı.
- Karuselin kaynağı: `carousel.html`. Yeniden üretmek için: `node linkedin/scripts/render-carousel.mjs linkedin/li08-siem-7-soru BTProses-SIEM-7-soru-karusel.pdf`
