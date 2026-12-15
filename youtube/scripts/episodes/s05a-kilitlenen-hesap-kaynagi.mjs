export default {
  id: 's05a-kilitlenen-hesap-kaynagi',
  kind: 'short',
  week: 5,
  publishDate: '2027-01-21',
  title: 'Kilitlenen hesabın kaynağını tek soruda bulmak #Shorts',
  landing: 'https://logsiem.com/mcp',
  secondary: { label: 'Event ID 4740 rehberi', url: 'https://logsiem.com/event-id/4740-hesap-kilitleme' },
  description: `Active Directory'de kilitlenen hesabın kaynağı Event ID 4740 kaydındaki Caller Computer Name alanındadır. Bu kısa videoda ACKLOG'a MCP ile tek bir Türkçe soru soruyor ve son 7 günde kilitlenen hesapları kaynak bilgisayarlarıyla birlikte gerçek verilerle görüyoruz.

{{LINKS}}

{{SOURCES}}`,
  hashtags: '#Shorts #ActiveDirectory #ACKLOG',
  tags: [
    'hesap kilitleme',
    'kilitlenen hesap',
    'event id 4740',
    'caller computer name',
    'active directory',
    'acklog mcp',
    'mcp',
    'siem',
    'yapay zeka log analizi',
    'windows güvenlik logları',
    'shorts',
  ],
  pinnedComment: '4740 alanlarının tamamı ve kaynağı bulmak için PowerShell komutları 4740 rehberinde.',
  sources: [
    { label: 'Microsoft Learn: 4740(S) A user account was locked out', url: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4740' },
    { label: 'Microsoft Learn: 4625(F) An account failed to log on', url: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4625' },
  ],
  terms: ['ACKLOG', 'MCP', 'domain controller', 'Event ID', 'Caller Computer Name', 'IP', 'logsiem.com'],
  scenes: [
    {
      id: '01-hook',
      type: 'hook',
      badge: 'ACKLOG · MCP',
      headline: 'Hesap yine mi kilitlendi?',
      narration:
        "Hesap yine mi kilitlendi? Kaynağı bulmak için domain controller'larda tek tek log kazmanız gerekmiyor.",
    },
    {
      id: '02-ipucu',
      type: 'point',
      headline: 'İpucu 4740 kaydında',
      text: 'Caller Computer Name, hatalı denemenin geldiği bilgisayarı söyler.',
      narration:
        'Her kilitlenme Event ID 4740 olarak yazılır. İçindeki Caller Computer Name alanı, hatalı parolanın geldiği bilgisayarı söyler.',
    },
    {
      id: '03-mcp',
      type: 'mcp',
      question: 'Son 7 günde kilitlenen hesaplar hangi bilgisayardan kilitlendi?',
      want: 'Event ID 4740: TargetUserName ve Caller Computer Name (XML alanı TargetDomainName) bazında kilitlenme sayısı, ilk 5',
      period: 'now-7d',
      tool: 'acklog_search',
      query: 'EventID=4740 | agg count by TargetUserName, TargetDomainName | sort - count | size 5',
      resultTitle: 'Her hesap hep aynı bilgisayardan',
      columns: ['Hesap', 'Kaynak bilgisayar', '4740 kaydı'],
      rows: [
        ['lama.barri', 'SRV-MSSQL03', '84'],
        ['fadil.zeybek', 'SRV-BONITABYBS', '54'],
        ['erdem.arslan', 'HAL-9003', '6'],
        ['Administrator', 'SRV-AKNSFTERP', '2'],
      ],
      insight: 'Kaynak bir sunucuysa: eski parolayla çalışan servis.',
      dataNote: 'Negmar · 7-14 Ara 2026',
      narration:
        "ACKLOG'a MCP ile tek bir soru soruyoruz: son yedi günde kilitlenen hesaplar hangi bilgisayardan kilitlendi? Yanıt gerçek loglardan: En çok kilitlenen iki hesap, her seferinde aynı sunucudan kilitleniyor. Kaynak bir sunucuysa, eski parolayla çalışan bir servis aranır.",
    },
    {
      id: '04-kaynakta',
      type: 'point',
      headline: 'Sonra kaynakta 4625',
      text: 'Süreç adı ve oturum türü: servis mi, görev mi, uygulama mı?',
      narration:
        'Sonra o bilgisayardaki 4625 kayıtlarında süreç adına ve oturum türüne bakın. Suçlu çoğu zaman eski parolayı saklayan bir servis, zamanlanmış görev ya da telefondur.',
    },
    {
      id: '05-guvenli',
      type: 'point',
      headline: 'Yalnız okur',
      text: 'MCP araçları ayar değiştirmez; her çağrı loglanır.',
      narration:
        "ACKLOG'un MCP araçları yalnızca veri okur, hiçbir ayarı değiştirmez ve her çağrı loglanır. Anahtar süreli ve IP kısıtlıdır.",
    },
    {
      id: '06-cta',
      type: 'cta',
      headline: 'ACKLOG MCP',
      url: 'logsiem.com/mcp',
      subline: 'Loglarınıza Türkçe soru sorun',
      narration: "MCP kurulumunu ve güvenlik ayrıntılarını logsiem.com'daki MCP sayfasında bulabilirsiniz; bağlantı açıklamada.",
    },
  ],
};
