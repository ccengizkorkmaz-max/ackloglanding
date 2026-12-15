export default {
  id: 's07a-susan-log-kaynagi',
  kind: 'short',
  week: 7,
  publishDate: '2027-02-04',
  title: 'Hangi Log Kaynağı Sustu? Tek Soruda Bulmak #Shorts',
  landing: 'https://logsiem.com/mcp',
  secondary: { label: 'Log kaybı nasıl önlenir?', url: 'https://logsiem.com/wiki/log-kaybi-nasil-onlenir' },
  description: `Firewall'unuz günlerdir log göndermiyorsa bunu ne zaman fark edersiniz? Susan bir log kaynağı hem güvenlikte kör nokta hem de denetimde açıklanması gereken bir boşluktur. Bu kısa videoda ACKLOG'a MCP ile hangi kaynakların sustuğunu soruyoruz.

{{LINKS}}

{{SOURCES}}`,
  hashtags: '#LogYönetimi #SIEM #ACKLOG #Shorts',
  tags: [
    'log kaynağı log göndermiyor',
    'susan log kaynağı',
    'log kaybı',
    'firewall log gelmiyor',
    'siem kör nokta',
    '5651 log',
    'log izleme',
    'acklog mcp',
    'acklog',
    'logsiem',
  ],
  pinnedComment: 'Sizin ortamınızda en son hangi kaynak sessizce sustu? Aynı soruyu kendi loglarınıza sormak için ACKLOG MCP sayfasına bakın.',
  sources: [
    {
      label: '5651 sayılı Kanun (mevzuat.gov.tr)',
      url: 'https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=5651&MevzuatTur=1&MevzuatTertip=5',
    },
  ],
  terms: ['ACKLOG', 'MCP', 'firewall', '5651'],
  scenes: [
    {
      id: '01-hook',
      type: 'hook',
      badge: 'ACKLOG · MCP',
      headline: 'Hangi log kaynağı sustu?',
      narration:
        'Firewall\'unuz günlerdir log göndermiyorsa, bunu ne zaman fark edersiniz? Çoğu zaman, o loga ihtiyaç duyduğunuz gün.',
    },
    {
      id: '02-kor-nokta',
      type: 'point',
      headline: 'Susan kaynak, kör noktadır',
      text: 'Log gelmeyen cihazda olanı göremezsiniz.',
      narration:
        'Log göndermeyen bir kaynak kör noktadır. O cihazda olan saldırıyı da arızayı da göremezsiniz; ekranda her şey sakin görünür.',
    },
    {
      id: '03-mcp',
      type: 'mcp',
      question: 'Son 24 saatte hiç log göndermeyen kaynaklar hangileri, ne zamandan beri sessizler?',
      want: 'Tanımlı log kaynakları (NodeName) içinde son 24 saatte hiç log göndermeyenler; her biri için son log zamanı ve kaç gündür sessiz olduğu, cihaz türü; toplam tanımlı kaynak sayısı',
      period: 'now-24h',
      tool: 'acklog_search',
      query: 'NodeName=* | agg count, max(EventTime) as SonLog by NodeName | sort SonLog',
      resultTitle: "46 kaynaktan 8'i sessiz",
      columns: ['Kaynak', 'Tür', 'Son log'],
      rows: [
        ['FW_ISKENDERUN', 'FortiGate', '30 günde yok'],
        ['FW_ODAK_MADEN', 'FortiGate', '30 günde yok'],
        ['MENGINE', 'Windows', '01.12.2026'],
        ['SECURE_GATEWAY', 'Windows', '01.12.2026'],
      ],
      insight: 'İki şube firewall\'u 30 gündür tek log göndermemiş.',
      dataNote: 'Negmar · 14 Ara 2026',
      narration:
        "ACKLOG'a soralım: son 24 saatte hiç log göndermeyen kaynaklar hangileri, ne zamandan beri sessizler? Tanımlı 46 kaynaktan 8'i sessiz. İki şube firewall'u otuz gündür tek log göndermemiş, iki sunucu da on iki gündür susuyor.",
    },
    {
      id: '04-denetim',
      type: 'point',
      headline: 'Denetimde de boşluk',
      text: 'Sustuğu günlerin kaydı hiç oluşmaz.',
      narration:
        'Bu yalnız güvenlik sorunu değil. Örneğin 5651 kapsamında log tutuyorsanız, kaynağın sustuğu günlerin kaydı hiç oluşmamıştır; denetimde bu boşluğu açıklamanız gerekir.',
    },
    {
      id: '05-alarm',
      type: 'point',
      headline: 'Sessizliğe alarm kurun',
      text: 'ACKLOG, bir kaynaktan log gelmezse alarm üretir.',
      narration:
        'Çözüm, sessizliği raporda değil alarmla öğrenmek. ACKLOG, bir kaynaktan log gelmezse alarm üretir; MCP ile de istediğiniz an hangi kaynağın sustuğunu sorabilirsiniz.',
    },
    {
      id: '06-cta',
      type: 'cta',
      headline: 'Loglarınıza Türkçe sorun',
      url: 'logsiem.com/mcp',
      subline: 'ACKLOG MCP',
      narration: 'Aynı soruyu kendi loglarınıza sormak için ACKLOG MCP sayfası açıklamada.',
    },
  ],
};
