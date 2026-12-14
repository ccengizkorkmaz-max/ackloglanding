export const video01 = {
  id: 'video-01-acklog-mcp',
  title: 'Loglarınızla Konuşun: ACKLOG MCP ile Karmaşık Sorgulara Son! (SIEM + IT Operasyon Asistanı)',
  // YouTube bölümleri: zamanlar render sonrası ses manifest'inden hesaplanır (chapters.mjs), her biri >= 10 sn.
  chapters: [
    { from: '01-hook', title: 'ACKLOG MCP Nedir? Karmaşık SIEM Sorgularına Son' },
    { from: '03-before-after', title: 'Eski Yöntem vs ACKLOG MCP' },
    { from: '04-beyond-security', title: 'IT Operasyon Asistanı: Sistem Hataları ve Kök Neden' },
    { from: '06-config-gaps', title: 'Konfigürasyon, Yedekleme ve Performans Örnekleri' },
    { from: '09-mttr-impact', title: 'Sonuç ve Canlı MCP Demosu' },
  ],
  scenes: [
    {
      id: '01-hook',
      type: 'hook',
      badge: 'LOGSIEM • ACKLOG',
      headline: 'Hâlâ Karmaşık SIEM Sorguları mı Yazıyorsunuz?',
      subline: 'Saatler süren log ayıklama devri bitti.',
      narration:
        'Hâlâ bir sistem hatasını ya da siber tehdidi bulmak için karmaşık SIEM sorguları mı yazıyorsunuz? Artık buna gerek yok.',
      subtitle:
        'Hâlâ bir sistem hatasını ya da siber tehdidi bulmak için karmaşık SIEM sorguları mı yazıyorsunuz? Artık buna gerek yok.',
    },
    {
      id: '02-mcp-intro',
      type: 'mcp-intro',
      badge: 'YENİ ÖZELLİK • NATIVE MCP',
      headline: 'LOGLARINIZLA KONUŞUN',
      subline: 'ACKLOG Model Context Protocol (MCP) Desteği',
      narration:
        "ACKLOG'a doğrudan MCP, yani Model Context Protocol desteği geldi. Artık karmaşık filtreler ve regex'lerle uğraşmadan, loglarınızla tıpkı bir uzmanla konuşur gibi sohbet edebilirsiniz.",
      subtitle:
        "ACKLOG'a doğrudan MCP, yani Model Context Protocol desteği geldi. Artık karmaşık filtreler ve regex'lerle uğraşmadan, loglarınızla tıpkı bir uzmanla konuşur gibi sohbet edebilirsiniz.",
    },
    {
      id: '03-before-after',
      type: 'comparison',
      badge: 'ESKİ YÖNTEM VS ACKLOG MCP',
      headline: 'Onlarca Satır Sorgu Yerine Tek Cümle',
      oldQuery: 'source IN ("veeam","win_event") AND severity>=4 | rex field=msg "(?<err>0x[0-9a-f]+)" | stats count by host | join host [search disk>90]',
      newPrompt: '"Dün gece başarısız olan yedeklemeleri ve disk darboğazı yaşayan sunucuları özetle."',
      narration:
        'Eskiden tek bir arızanın kaynağını bulmak için onlarca satır sorgu yazmak ve dakikalarca log ayıklamak gerekiyordu. ACKLOG MCP ile tek bir doğal Türkçe soru soruyorsunuz; saniyeler içinde derin analitik yanıt alıyorsunuz.',
      subtitle:
        'Eskiden tek bir arızanın kaynağını bulmak için onlarca satır sorgu yazmak ve dakikalarca log ayıklamak gerekiyordu. ACKLOG MCP ile tek bir doğal Türkçe soru soruyorsunuz; saniyeler içinde derin analitik yanıt alıyorsunuz.',
    },
    {
      id: '04-beyond-security',
      type: 'dual-role',
      badge: 'SADECE GÜVENLİK DEĞİL',
      headline: 'IT Operasyonlarınızın Akıllı Asistanı',
      subline: 'Güvenlik + Sistem Operasyonları Tek Yapay Zeka Asistanında',
      narration:
        "Üstelik bu özellik, ACKLOG'u sadece bir siber güvenlik aracı olmaktan çıkarıp tüm IT operasyonlarınız için güçlü bir yapay zeka asistanına dönüştürüyor.",
      subtitle:
        "Üstelik bu özellik, ACKLOG'u sadece bir siber güvenlik aracı olmaktan çıkarıp tüm IT operasyonlarınız için güçlü bir yapay zeka asistanına dönüştürüyor.",
    },
    {
      id: '05-system-errors',
      type: 'demo-card',
      category: 'IT OPERASYON • 01',
      accent: '#fb7185',
      title: 'Sistem Hataları & Kök Neden',
      prompt: 'Son 2 saatte en çok kritik hata üreten servisler ve kök nedenleri neler?',
      tool: 'acklog_mcp.analyze_errors(window="2h")',
      resultTitle: '2 Kritik Servis Tespit Edildi (0.38 sn)',
      rows: [
        { host: 'APP-GATEWAY-01', detail: 'Connection pool tükendi — 1.284 adet HTTP 503', tag: 'KRİTİK' },
        { host: 'SQL-PROD-01', detail: 'Job #412 kaynaklı kilitlenme (deadlock) saptandı', tag: 'YÜKSEK' },
      ],
      action: 'Öneri: Raporlama işini read-replica düğümüne yönlendirin.',
      narration:
        'Operasyonel loglarınız üzerinden son iki saatte hata üreten sunucuları ve kök nedenlerini tek soruda anında görebilirsiniz.',
      subtitle:
        'Operasyonel loglarınız üzerinden son iki saatte hata üreten sunucuları ve kök nedenlerini tek soruda anında görebilirsiniz.',
    },
    {
      id: '06-config-gaps',
      type: 'demo-card',
      category: 'IT OPERASYON • 02',
      accent: '#fbbf24',
      title: 'Konfigürasyon Eksikleri',
      prompt: 'Konfigürasyon eksiği veya politika dışı kural olan cihazları listele.',
      tool: 'acklog_mcp.audit_configurations(baseline="cis")',
      resultTitle: '3 Acil Konfigürasyon Bulundu (0.49 sn)',
      rows: [
        { host: 'FW-BRANCH-04', detail: 'Any-to-Any geçici kural 14 gündür açık ve loglanmıyor', tag: 'KRİTİK' },
        { host: 'WEB-PROD-03', detail: 'TLS 1.1 aktif, HSTS güvenlik başlığı eksik', tag: 'YÜKSEK' },
      ],
      action: 'Öneri: Geçici firewall kuralını daraltın ve TLS 1.3 şablonuna geçin.',
      narration:
        'Konfigürasyon eksiği, açık kalan firewall kuralı ya da politika dışı ayarları saniyeler içinde tespit edip raporlayabilirsiniz.',
      subtitle:
        'Konfigürasyon eksiği, açık kalan firewall kuralı ya da politika dışı ayarları saniyeler içinde tespit edip raporlayabilirsiniz.',
    },
    {
      id: '07-backups',
      type: 'demo-card',
      category: 'IT OPERASYON • 03',
      accent: '#38bdf8',
      title: 'Yedekleme (Backup) Takibi',
      prompt: 'Dün geceki yedeklemelerden hangileri başarısız oldu, neden düştü?',
      tool: 'acklog_mcp.verify_backups(range="24h")',
      resultTitle: '48/50 Başarılı — 2 Kritik Hata (0.42 sn)',
      rows: [
        { host: 'DB-PROD-02', detail: 'VSS Snapshot zaman aşımı (03:14) — Disk %96 dolu', tag: 'KRİTİK' },
        { host: 'FILE-SRV-01', detail: 'NAS paylaşım erişim reddi (Error 0x80070005)', tag: 'YÜKSEK' },
      ],
      action: 'Öneri: DB-PROD-02 temp loglarını temizleyin, servis yetkisini yenileyin.',
      narration:
        'Dün gece başarısız olan yedeklemeleri ve tam olarak neden düştüklerini sabah tek bir cümleyle öğrenebilirsiniz.',
      subtitle:
        'Dün gece başarısız olan yedeklemeleri ve tam olarak neden düştüklerini sabah tek bir cümleyle öğrenebilirsiniz.',
    },
    {
      id: '08-performance',
      type: 'demo-card',
      category: 'IT OPERASYON • 04',
      accent: '#34d399',
      title: 'Performans Değerleri',
      prompt: 'CPU, bellek veya disk darboğazı yaşayan kritik servisleri sırala.',
      tool: 'acklog_mcp.performance_bottlenecks(range="today")',
      resultTitle: '2 Kaynak Darboğazı Tespit Edildi (0.35 sn)',
      rows: [
        { host: 'SQL-CLUSTER-01', detail: 'Disk okuma gecikmesi 48ms (normal: <8ms)', tag: 'YÜKSEK' },
        { host: 'ESXI-HOST-03', detail: 'RAM kullanımı %93 seviyesinde, ballooning aktif', tag: 'YÜKSEK' },
      ],
      action: 'Öneri: SQL indeks bakımını mesai dışına alın, 2 VM i DRS ile taşıyın.',
      narration:
        'CPU, RAM ve disk performans darboğazlarını kullanıcılarınız şikayet etmeden önce anında yakalayabilirsiniz.',
      subtitle:
        'CPU, RAM ve disk performans darboğazlarını kullanıcılarınız şikayet etmeden önce anında yakalayabilirsiniz.',
    },
    {
      id: '09-mttr-impact',
      type: 'impact',
      badge: 'SONUÇ • ÖLÇÜLEBİLİR HIZ',
      headline: 'Sorun Tespiti ve Çözüm Süresi Saatlerden Saniyelere İniyor',
      stats: [
        { value: '0 Satır', label: 'Karmaşık Sorgu Kodu' },
        { value: '< 1 sn', label: 'Anında Kök Neden' },
        { value: 'SIEM + IT', label: 'Tek AI Asistan' },
      ],
      narration:
        'Güvenlik ve IT operasyonları artık tek merkezde. Sorun tespiti ve çözüm süresi inanılmaz derecede kısalıyor.',
      subtitle:
        'Güvenlik ve IT operasyonları artık tek merkezde. Sorun tespiti ve çözüm süresi inanılmaz derecede kısalıyor.',
    },
    {
      id: '10-cta',
      type: 'cta',
      badge: 'LOGSIEM.COM/MCP',
      headline: 'Loglarınızla Konuşmaya Bugün Başlayın',
      url: 'logsiem.com/mcp',
      subline: 'Ücretsiz Canlı MCP Demosu • Abone Olmayı Unutmayın',
      narration:
        'Loglarınızla konuşmaya bugün başlayın. ACKLOG MCP canlı demo için [ES] logsiem.com adresini ziyaret edin ve kanala abone olmayı unutmayın.',
      subtitle:
        'Loglarınızla konuşmaya bugün başlayın. ACKLOG MCP canlı demo için; logsiem.com adresini ziyaret edin ve kanala abone olmayı unutmayın.',
    },
  ],
};
