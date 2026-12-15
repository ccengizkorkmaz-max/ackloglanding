export default {
  id: 's06b-engellenen-ipler',
  kind: 'short',
  week: 6,
  publishDate: '2027-01-30',
  title: "En çok engellenen IP'ler tek soruda #Shorts",
  landing: 'https://logsiem.com/mcp',
  secondary: { label: 'FortiGate log raporlama', url: 'https://logsiem.com/wiki/fortigate-log-raporlama-nasil-yapilir' },
  description: `FortiGate'in en çok engellediği kaynak IP'leri görmek için sorgu yazmanız gerekmiyor. Bu kısa videoda ACKLOG'a MCP ile son 24 saatin engellenen oturumlarını (action=deny) soruyor ve gerçek verilerle hangi adreslerin hangi portları denediğine bakıyoruz.

{{LINKS}}

{{SOURCES}}`,
  hashtags: '#Shorts #FortiGate #ACKLOG',
  tags: [
    'fortigate engellenen ip',
    'fortigate log',
    'fortigate deny log',
    'fortigate raporlama',
    'firewall log analizi',
    'port tarama',
    'acklog mcp',
    'mcp',
    'siem',
    'yapay zeka log analizi',
    'shorts',
  ],
  pinnedComment: 'FortiGate loglarından her hafta hangi raporlara bakılmalı? FortiGate log raporlama rehberinde.',
  sources: [
    { label: 'Fortinet Docs: Sample logs by log type (FortiOS 7.4.0)', url: 'https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/986892' },
    { label: 'Fortinet Docs: 13 LOG_ID_TRAFFIC_END_FORWARD (FortiOS 7.4.2)', url: 'https://docs.fortinet.com/document/fortigate/7.4.2/fortios-log-message-reference/13/13-log-id-traffic-end-forward' },
    { label: 'Fortinet Docs: config log setting (FortiOS 7.4.0)', url: 'https://docs.fortinet.com/document/fortigate/7.4.0/cli-reference/441620/config-log-setting' },
  ],
  terms: ['FortiGate', 'action', 'deny', 'ACKLOG', 'MCP', 'IP', 'logsiem.com'],
  scenes: [
    {
      id: '01-hook',
      type: 'hook',
      badge: 'ACKLOG · MCP',
      headline: 'Sizi en çok kim yokluyor?',
      narration: "FortiGate'iniz her gün birilerini engelliyor. Peki en çok kimi engelliyor ve bu adresler neyi zorluyor?",
    },
    {
      id: '02-log',
      type: 'point',
      headline: 'Log nerede?',
      text: 'Engellenen oturumlar trafik logunda action=deny olarak görünür.',
      narration:
        'Engellenen oturumlar FortiGate trafik loglarında, action alanında deny olarak görünür. Örtük ret logu açık değilse, hiçbir kurala uymayan trafik hiç kaydedilmez.',
    },
    {
      id: '03-mcp',
      type: 'mcp',
      question: "Son 24 saatte FortiGate'in en çok engellediği IP'ler hangileri?",
      want: 'FortiGate forward trafik logları, action=deny: srcip bazında oturum sayısı ve en çok denenen dstport, ilk 5',
      period: 'now-24h',
      tool: 'acklog_search',
      query: 'NodeName=FW* type=traffic action=deny SourceIPCountryName!=Reserved | agg count, dc(DestinationPort) as Port by SourceIP, SourceIPCountryName | sort - count | size 5',
      resultTitle: 'Dört ülke, aynı iki port: 8383 ve 8027',
      columns: ['Kaynak IP', 'Ülke', 'Engellenen'],
      rows: [
        ['179.65.108.141', 'Malezya', '35.620'],
        ['9.246.176.154', 'Bulgaristan', '21.272'],
        ['185.60.178.194', 'Birleşik Krallık', '19.683'],
        ['31.141.201.24', 'Türkiye', '12.397'],
      ],
      insight: 'Hepsi yalnız 8383 ve 8027 portlarını deniyor.',
      dataNote: 'Negmar · 13-14 Ara 2026',
      narration:
        "ACKLOG'a MCP ile soruyoruz: son yirmi dört saatte en çok engellenen kaynak IP adresleri hangileri? Yanıt gerçek loglardan: Dört farklı ülkeden gelen adresler, binlerce kez aynı iki portu deniyor. Rastgele tarama değil; bu portlarda bir şey arıyorlar.",
    },
    {
      id: '04-yorum',
      type: 'point',
      headline: 'Neye bakmalı?',
      text: 'Tek portu zorlayan mı, her portu yoklayan mı?',
      narration:
        'Listede şuna bakın: adres tek bir portu mu zorluyor, yoksa her portu mu yokluyor? İlki hedefli bir deneme, ikincisi tarama olabilir. Listede kendi iç adresinizi görüyorsanız bir kural hatalı olabilir.',
    },
    {
      id: '05-guvenli',
      type: 'point',
      headline: 'Yalnız okur',
      text: 'Anahtar süreli ve IP kısıtlı; her çağrı loglanır.',
      narration: "ACKLOG'un MCP araçları yalnızca veri okur; anahtar süreli ve IP kısıtlıdır, her çağrı loglanır.",
    },
    {
      id: '06-cta',
      type: 'cta',
      headline: 'ACKLOG MCP',
      url: 'logsiem.com/mcp',
      subline: 'FortiGate loglarınıza Türkçe soru sorun',
      narration: "MCP kurulumunu ve güvenlik ayrıntılarını logsiem.com'daki MCP sayfasında bulabilirsiniz; bağlantı açıklamada.",
    },
  ],
};
