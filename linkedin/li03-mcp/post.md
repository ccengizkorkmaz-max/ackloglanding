# LinkedIn 03 · MCP karuseli (BT Proses şirket sayfası)

- **Sayfa:** https://www.linkedin.com/company/bt-proses/ (yönetici: https://www.linkedin.com/company/120674331/admin/)
- **Yayın:** Çarşamba 30.12.2026, 09:30
- **Biçim:** Belge gönderisi (PDF karusel, 8 sayfa, 1080×1350)
- **Dosya:** `out/BTProses-MCP-karusel.pdf`
- **Belge başlığı (yüklerken istenir):** Loglarınıza Türkçe soru sorabilir misiniz? MCP ile SIEM
- **Bağlantılı video:** w03 "Loglarınızla Türkçe Konuşun: SIEM'e MCP ile Claude Bağladık", 05.01.2027 19:00'da yayında: https://youtu.be/k8Rj38P_uBA
- **Takvim notu:** Sayfada 29.12 09:00'da kullanıcının kendi gönderisi var; bu gönderi ertesi gün. w02 videosu da 29.12 19:00'da açılıyor.

## Yayından önce

1. Gönderi oluştur > Belge ekle > PDF'i seçin > belge başlığını yazın > metni yapıştırın > Gönderiyi planla (30.12 09:30).
2. Paylaşıldıktan hemen sonra ilk yorumu BT Proses olarak ekleyin (ilk iki satır).
3. 05.01 19:00'da video herkese açık olunca ilk yorumu düzenleyip video satırını ekleyin.

## Gönderi metni

```text
Bir SIEM'de sorgu yazmak için sorgu dilini, olay kimliklerini ve alan adlarını bilmek gerekir. MCP ile Türkçe soru sormak yetiyor.

MCP (Model Context Protocol), yapay zekâ uygulamalarını veri kaynaklarına ve araçlara bağlamak için açık bir standart. SIEM'e bağlandığında bir soru şu yolu izler:

1️⃣ "Dün gece en çok hatalı giriş alan hesaplar hangileri?" diye sorarsınız.
2️⃣ Asistan SIEM'in arama aracını seçer, 4625 sorgusunu kendisi yazar.
3️⃣ SIEM sorguyu kendi verisinde çalıştırır.
4️⃣ Asistan sonucu Türkçe özetler; isterseniz yazdığı sorguyu da gösterir.

Ama sorumluluk kalkmaz, yer değiştirir: eskiden sorguyu yazan sorumluydu, şimdi yanıtı kontrol eden. Özet bir başlangıçtır; karar ham kayda bakılarak verilir.

İyi bir soruda dört şey olur: dönem, kapsam, çıktı biçimi ve kanıt (kullanılan sorgu ve birkaç örnek kayıt).

Bağlamadan önce SIEM tarafına beş soru sorun: Araçlar yalnız okuyor mu? Anahtar süreli mi? IP kısıtlı mı? Tek tıkla iptal edilebiliyor mu? Her çağrı loglanıyor mu? ACKLOG'un MCP bağlantısında beşi de var.

Bir de şunu unutmayın: log satırını saldırgan da yazabilir. Modelin log içeriğinden çıkardığı öneriyi körü körüne uygulamayın. MCP alarm kurallarının yerini tutmaz; soru sormak içindir.

5 Ocak'ta YouTube'da, ACKLOG'u Claude'a MCP ile bağlayıp gerçek loglarla 6 soru sorduğumuz videoyu yayınlıyoruz. MCP sayfası ve canlı demo bağlantısı ilk yorumda.

BT Proses olarak, ACKLOG çözüm ortağı ekibimizle her hafta log yönetimi ve siber güvenlik üzerine pratik notlar paylaşıyoruz.

#SiberGüvenlik #SIEM #YapayZeka #MCP #LogYönetimi
```

## İlk yorum

Paylaşımda (30.12):

```text
🤖 ACKLOG MCP (Türkçe soru, gerçek log yanıtı, güvenlik modeli): https://logsiem.com/mcp?utm_source=linkedin&utm_medium=social&utm_campaign=li03-mcp&utm_content=first_comment
📅 Kendi loglarınızla canlı demo: https://logsiem.com/demo-talep?utm_source=linkedin&utm_medium=social&utm_campaign=li03-mcp&utm_content=first_comment
```

05.01 19:00'dan sonra iki satırın arasına eklenecek:

```text
🎬 Video (SIEM'e MCP ile Claude): https://youtu.be/k8Rj38P_uBA
```

## Ölçüm

- GA4: Edinme > Trafik edinme, kaynak `linkedin`, kampanya `li03-mcp`.
- Lead e-postalarında "Lead Kaynağı" bloğu, Supabase'te `leads.answers.attribution`.

## Kaynaklar (karuseldeki bilgiler için)

- w03 anlatımı, `youtube/scripts/episodes/w03-mcp-claude.mjs`:
  - 04-mcp-tanim: açık standart, Anthropic Kasım 2024, Aralık 2025'ten beri Linux Vakfı / Agentic AI Foundation, USB-C benzetmesi.
  - 05-mcp-mimari: host, istemci, sunucu.
  - 06-mcp-akis: sorunun yolculuğu.
  - 07-fark: sorumluluk yer değiştirir.
  - 12-guvenlik-acklog: ACKLOG'un beş ilkesi (yalnız okuma, süreli anahtar, IP kısıtı, tek tıkla iptal, her çağrının loglanması).
  - 13-guvenlik-siz: sonuçların yapay zekâ hizmetine gitmesi, kişiye ayrı anahtar, saldırganın yazabileceği log satırı.
  - 24-iyi-soru: dönem, kapsam, çıktı biçimi, kanıt.
  - 25-dogru-kullanim: sabah kontrolleri, ilk inceleme, MCP kuralların yerini tutmaz.
- Videodaki 6 soru: hatalı giriş, hesap kilidi, firewall, yeniden başlatma, ACKLOG AI raporu, envanter.
- Kapaktaki sorgu (`EventID=4625 | agg count by TargetUserName, IpAddress | sort - count | size 10`) ACKLOG `check_query` ile geçerli bulundu (16.12.2026). Karuselde sonuç değeri ya da gerçek log verisi yoktur.
- Karuselin kaynağı: `carousel.html`. Yeniden üretmek için: `node linkedin/scripts/render-carousel.mjs linkedin/li03-mcp BTProses-MCP-karusel.pdf`
