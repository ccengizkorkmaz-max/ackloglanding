export default {
  id: 's06a-fortigate-syslog-ayari',
  kind: 'short',
  week: 6,
  publishDate: '2027-01-28',
  title: 'FortiGate syslog ayarı 60 saniyede #Shorts',
  landing: 'https://logsiem.com/log-kaynagi/fortinet-fortigate-log',
  secondary: { label: 'FortiGate syslog gönderilemedi hatası', url: 'https://logsiem.com/wiki/fortigate-syslog-gonderilemedi-hatasi-cozumu' },
  description: `FortiGate loglarını syslog ile merkeze göndermek için üç CLI bloğu (FortiOS 7.x): config log syslogd setting ile sunucu, politikada set logtraffic all ve config log setting altında örtük ret logu. Sonda diagnose log test ile doğrulama.

{{LINKS}}

{{SOURCES}}`,
  hashtags: '#Shorts #FortiGate #ACKLOG',
  tags: [
    'fortigate syslog',
    'fortigate syslog ayarı',
    'config log syslogd setting',
    'fortios 7',
    'fortigate logtraffic',
    'fortigate cli',
    'fortigate log',
    'firewall log',
    'acklog',
    'siem',
    'shorts',
  ],
  pinnedComment: 'Tüm komutlar, mod seçenekleri ve FortiGate log alanları FortiGate log rehberinde.',
  sources: [
    { label: 'Fortinet Docs: config log syslogd setting (FortiOS 7.4.0)', url: 'https://docs.fortinet.com/document/fortigate/7.4.0/cli-reference/405620/config-log-syslogd-setting' },
    { label: 'Fortinet Docs: config firewall policy (FortiOS 7.4.0)', url: 'https://docs.fortinet.com/document/fortigate/7.4.0/cli-reference/292620/config-firewall-policy' },
    { label: 'Fortinet Docs: config log setting (FortiOS 7.4.0)', url: 'https://docs.fortinet.com/document/fortigate/7.4.0/cli-reference/441620/config-log-setting' },
    { label: 'Fortinet Docs: CLI troubleshooting cheat sheet (FortiOS 7.4.0)', url: 'https://docs.fortinet.com/document/fortigate/7.4.0/cli-troubleshooting-cheat-sheet/420966/cli-troubleshooting-cheat-sheet' },
  ],
  terms: ['FortiGate', 'CLI', 'FortiOS', 'syslog', 'UDP', 'reliable', 'TCP', 'logtraffic', 'utm', 'all', 'diagnose log test', 'ACKLOG', 'logsiem.com'],
  scenes: [
    {
      id: '01-hook',
      type: 'hook',
      badge: 'FORTIGATE · FORTIOS 7.x',
      headline: 'Syslog ayarı 60 saniyede',
      narration: 'FortiGate loglarını merkeze göndermek için üç küçük CLI bloğu yeter. FortiOS 7 sözdizimiyle gidelim.',
    },
    {
      id: '02-syslog',
      type: 'code',
      headline: '1 · Syslog sunucusu',
      lang: 'fortios',
      lines: [
        'config log syslogd setting',
        '  set status enable',
        '  set server 10.10.10.50',
        '  set mode udp',
        '  set port 514',
        '  set format default',
        'end',
      ],
      narration:
        'Önce syslog sunucusu. Gönderimi açın ve sunucu adresini yazın. Mod UDP, port 514; ikisi de varsayılan değerdir. Log kaybı istemiyorsanız mod olarak reliable seçip TCP kullanın.',
    },
    {
      id: '03-politika',
      type: 'code',
      headline: '2 · Politikada log',
      lang: 'fortios',
      lines: ['config firewall policy', '  edit 5', '    set logtraffic all', '  next', 'end'],
      narration:
        "Sonra sık unutulan adım: politikanın kendisi. logtraffic varsayılan olarak utm'dir ve izin verilen oturumların çoğunu loglamaz. Tüm oturumlar için all yapın.",
    },
    {
      id: '04-ortuk-ret',
      type: 'code',
      headline: '3 · Örtük ret logu',
      lang: 'fortios',
      lines: ['config log setting', '  set fwpolicy-implicit-log enable', 'end'],
      narration: 'Son olarak örtük ret logunu açın; hiçbir kurala uymadığı için engellenen trafik de merkeze kaydedilsin.',
    },
    {
      id: '05-kontrol',
      type: 'point',
      headline: 'Kontrol',
      text: "diagnose log test ile test logu üretin, ACKLOG'da görün.",
      narration:
        "diagnose log test ile test logu üretin ve ACKLOG'a geldiğini görün. ACKLOG, bir kaynaktan log gelmezse ayrıca alarm üretir.",
    },
    {
      id: '06-cta',
      type: 'cta',
      headline: 'FortiGate log rehberi',
      url: 'logsiem.com/log-kaynagi/fortinet-fortigate-log',
      subline: 'Tüm komutlar ve log alanları',
      narration: "Mod seçeneklerini, tüm komutları ve log alanlarını logsiem.com'daki FortiGate rehberinde bulabilirsiniz.",
    },
  ],
};
