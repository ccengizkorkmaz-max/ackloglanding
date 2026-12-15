export default {
  id: 's08a-siem-nedir',
  kind: 'short',
  week: 8,
  publishDate: '2027-02-11',
  title: 'SIEM Nedir? 60 Saniyede #Shorts',
  landing: 'https://logsiem.com/wiki/siem-nedir',
  secondary: { label: 'SIEM ve log yönetimi farkı', url: 'https://logsiem.com/wiki/siem-vs-log-yonetimi' },
  description: `SIEM (Security Information and Event Management) nedir, ne işe yarar, log yönetiminden farkı ne? Bir dakikadan kısa sürede: toplama, ayrıştırma, ilişkilendirme ve alarm.

{{LINKS}}

{{SOURCES}}`,
  hashtags: '#SIEM #SiberGüvenlik #ACKLOG #Shorts',
  tags: [
    'siem nedir',
    'siem ne işe yarar',
    'security information and event management',
    'siem ve log yönetimi farkı',
    'korelasyon nedir',
    'siber güvenlik',
    'log yönetimi',
    'soc',
    'acklog',
    'logsiem',
  ],
  pinnedComment: 'SIEM konusunda en çok merak ettiğiniz soru ne? Ayrıntılı SIEM rehberi açıklamada.',
  sources: [],
  terms: ['SIEM', 'Security Information and Event Management', 'firewall', 'IP', 'ACKLOG'],
  scenes: [
    {
      id: '01-hook',
      type: 'hook',
      badge: 'SIEM · 60 SANİYE',
      headline: 'SIEM nedir?',
      narration: 'SIEM nedir, ne işe yarar? Bir dakikadan kısa sürede anlatalım.',
    },
    {
      id: '02-tanim',
      type: 'point',
      headline: 'Security Information and Event Management',
      text: 'Logları toplar, anlamlandırır, alarma dönüştürür.',
      narration:
        'SIEM, Security Information and Event Management demek. Kısaca: kurumdaki logların toplandığı, anlamlandırıldığı ve alarma dönüştüğü yer.',
    },
    {
      id: '03-dort-is',
      type: 'list',
      headline: 'Dört temel iş',
      items: ['Toplar', 'Ayrıştırır', 'İlişkilendirir', 'Uyarır'],
      narration:
        'Dört iş yapar. Toplar: firewall, sunucu ve uygulama loglarını tek yerde. Ayrıştırır: her satırı kullanıcı, IP adresi gibi alanlara böler. İlişkilendirir: farklı kaynaklardaki olayları birbirine bağlar. Ve uyarır: bir kural tetiklenince alarm üretir.',
    },
    {
      id: '04-neden',
      type: 'point',
      headline: 'Neden tek yerde?',
      text: 'Tek olay masum, dağınık desen saldırı olabilir.',
      narration:
        'Bir sunucuda tek bir başarısız oturum açma normaldir. Aynı hesabın dakikalar içinde on sunucuda denenmesi ise saldırı işareti olabilir. Bunu ancak tüm logları birlikte gören bir sistem fark eder.',
    },
    {
      id: '05-fark',
      type: 'point',
      headline: 'Log yönetiminden farkı',
      text: 'Log yönetimi saklar; SIEM kural ve alarm ekler.',
      narration:
        'Log yönetimi kayıtları saklar ve aranabilir kılar; SIEM bunun üzerine kural ve alarm ekler. ACKLOG\'da kurallar gerçek zamanlı ya da zamanlanmış çalışır, eşikleme alarm yağmurunu önler.',
    },
    {
      id: '06-cta',
      type: 'cta',
      headline: 'Devamı: SIEM rehberi',
      url: 'logsiem.com/wiki/siem-nedir',
      subline: 'Logsiem wiki',
      narration: 'Daha ayrıntılı SIEM rehberinin bağlantısı açıklamada; log yönetimiyle farkını da orada bulabilirsiniz.',
    },
  ],
};
