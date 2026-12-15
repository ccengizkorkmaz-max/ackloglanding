export default {
  id: 's07b-yapay-zeka-analizi',
  kind: 'short',
  week: 7,
  publishDate: '2027-02-06',
  title: 'Hesap Neden Kilitleniyor? Yapay Zekâya Sordum #Shorts',
  landing: 'https://logsiem.com/mcp',
  description: `Bir kullanıcının Active Directory hesabı günde ondan fazla kez kilitleniyordu. ACKLOG'un yapay zekâ analizine (Ask Now) tek cümle sorduk: Hesap nerede bloke oluyor? Analiz ilgili logları ve varlık envanterini kendisi sorguladı; raporu MCP ile, get_llm_report aracıyla okuyoruz. Her bulgu dayandığı sorguya bağlı, bu yüzden ham loglarda doğrulamak da kolay.

{{LINKS}}

{{SOURCES}}`,
  hashtags: '#YapayZeka #SIEM #ACKLOG #Shorts',
  tags: [
    'siem yapay zeka',
    'yapay zeka log analizi',
    'hesap kilitlenmesi',
    'event id 4740',
    'acklog yapay zeka',
    'acklog mcp',
    'get_llm_report',
    'log analizi',
    'acklog',
    'logsiem',
  ],
  pinnedComment: 'Kilitlenen hesabın kaynağını sizin ortamınızda nasıl bulduğunu görmek isterseniz ACKLOG MCP sayfasına bakın.',
  sources: [],
  terms: ['ACKLOG', 'MCP', 'Ask Now', 'get LLM report', 'IP'],
  scenes: [
    {
      id: '01-hook',
      type: 'hook',
      badge: 'ACKLOG · YAPAY ZEKÂ',
      headline: 'Hesap neden kilitleniyor?',
      narration:
        "Bir kullanıcının hesabı günde ondan fazla kez kilitleniyordu. ACKLOG'un yapay zekâ analizine tek cümle sordum. Bakın ne buldu.",
    },
    {
      id: '02-ask-now',
      type: 'point',
      headline: 'Ask Now: soruyu Türkçe yazın',
      text: 'İlgili logları ve varlık envanterini kendisi sorgular.',
      narration:
        "ACKLOG'da Ask Now ile soruyu Türkçe yazarsınız. Analiz ilgili logları ve varlık envanterini kendisi sorgular; rapor birkaç dakikada hazır olur.",
    },
    {
      id: '03-mcp',
      type: 'mcp',
      question: 'fadil.zeybek kullanıcısının hesabı nerede bloke oluyor?',
      want: 'get_llm_report ile Ask Now raporu: bulgu başlığı ve önem düzeyi',
      period: 'now-7d',
      tool: 'get_llm_report',
      query: '6b1aab15d48fd8f622032633',
      resultTitle: '7 günde 98 kilitlenme, tek kaynak',
      columns: ['Bulgu', 'Önem'],
      rows: [
        ['Kilitlenme kaynağı: SRV-BONITABYBS', 'Yüksek'],
        ['Her 1,5-2 saatte bir, aynı saniyelerde', 'Orta'],
        ['Hatalı oturum kayıtları eksik', 'Orta'],
      ],
      insight: 'Yorum: sunucuda eski parolayla çalışan otomatik bir bileşen var.',
      dataNote: 'Negmar · Ask Now raporu · 10 Ara 2026',
      narration:
        'Raporu MCP ile getiriyoruz. Yedi günde doksan sekiz kilitlenme, hepsi tek bir sunucudan; gece ve hafta sonu dahil, her bir buçuk iki saatte bir. Analizin yorumu: O sunucuda eski parolayla çalışan otomatik bir bileşen var.',
    },
    {
      id: '04-dogrula',
      type: 'point',
      headline: 'Her bulgu sorgusuna bağlı',
      text: 'Bulguyu ham loglarda kendiniz doğrulayın.',
      narration:
        "Rapora körü körüne güvenmeyin. ACKLOG'da her bulgu dayandığı sorguya bağlıdır; sorguyu açıp ham loglarda kendiniz doğrularsınız.",
    },
    {
      id: '05-zamanla',
      type: 'point',
      headline: 'İsterseniz her gece',
      text: 'Analizi zamanlayın, sabah raporu okuyun.',
      narration: 'Aynı analizi zamanlayabilirsiniz de; örneğin her gece çalışır, sabah raporu MCP ile okursunuz.',
    },
    {
      id: '06-yalniz-okur',
      type: 'point',
      headline: 'MCP yalnız okur',
      text: 'Ayar değiştirmez; anahtar süreli ve IP kısıtlı, her çağrı loglanır.',
      narration:
        "MCP araçları yalnız veri okur, ACKLOG'da hiçbir ayarı değiştirmez. Anahtar süreli ve IP kısıtlıdır, her çağrı loglanır.",
    },
    {
      id: '07-cta',
      type: 'cta',
      headline: 'Loglarınıza Türkçe sorun',
      url: 'logsiem.com/mcp',
      subline: 'ACKLOG MCP',
      narration: 'Kendi ortamınızda nasıl çalıştığını görmek için ACKLOG MCP sayfasının bağlantısı açıklamada.',
    },
  ],
};
