// Hafta 2 (Windows Event ID) · Shorts
// Dayanak: Microsoft Learn olay 4625, "Table 11: Windows Logon Types"; Audit Logon (ağ oturumunda olay, kaynağı barındıran bilgisayarda).
export default {
  id: 's02a-logon-type-3-10',
  kind: 'short',
  week: 2,
  publishDate: '2026-12-31',
  title: 'Logon Type 3 ve 10 nedir? #Shorts',
  landing: 'https://logsiem.com/event-id/4625-basarisiz-oturum-acma',
  secondary: { label: 'RDP bağlantılarını izleme', url: 'https://logsiem.com/wiki/rdp-uzak-masaustu-baglantilarini-izleme' },
  description: `Windows oturum açma olaylarında (4624, 4625) Logon Type 3 "Network", yani ağ üzerinden oturum açmadır; örneğin bir dosya paylaşımına erişim. Logon Type 10 "RemoteInteractive", yani Uzak Masaüstü (RDP) ile oturum açmadır. Başarısız denemelerde tipi kaynak IP adresiyle birlikte okuyun.

{{LINKS}}

{{SOURCES}}`,
  hashtags: '#EventID4625 #LogonType #ACKLOG #Shorts',
  tags: [
    'logon type 3',
    'logon type 10',
    'logon type nedir',
    'event id 4625',
    'rdp oturum açma logu',
    'remoteinteractive',
    'windows güvenlik logu',
    'brute force',
    'acklog',
    'logsiem',
    'shorts',
  ],
  pinnedComment: "Bütün Logon Type değerleri ve 4625'in diğer alanları logsiem.com'daki rehberde.",
  sources: [
    { label: 'Microsoft Learn: 4625(F) An account failed to log on (Table 11: Windows Logon Types)', url: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4625' },
    { label: 'Microsoft Learn: Audit Logon', url: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-logon' },
  ],
  terms: ['ACKLOG', 'logsiem.com', 'Logon Type', 'Network', 'RemoteInteractive', 'RDP', 'IP', 'Source Network Address'],
  scenes: [
    {
      id: '01-hook',
      type: 'hook',
      badge: 'EVENT ID 4625',
      headline: 'Logon Type 3 mü, 10 mu?',
      narration: 'Başarısız oturum açma kaydında Logon Type 3 ile 10 arasındaki fark, denemenin hangi kapıdan geldiğini söyler.',
    },
    {
      id: '02-tip-3',
      type: 'point',
      headline: 'Tip 3: Network',
      text: 'Ağ üzerinden oturum açma. Örneğin bir dosya paylaşımına erişim.',
      narration: 'Tip 3, Network: Biri ağ üzerinden bu bilgisayarda oturum açmaya çalışıyor; örneğin bir dosya paylaşımına bağlanırken.',
    },
    {
      id: '03-tip-10',
      type: 'point',
      headline: 'Tip 10: RemoteInteractive',
      text: 'Uzak Masaüstü (RDP) ile oturum açma.',
      narration: 'Tip 10, RemoteInteractive: Uzak Masaüstü ile, yani RDP üzerinden bu bilgisayarda yapılan bir oturum açma denemesi.',
    },
    {
      id: '04-okuma',
      type: 'list',
      headline: 'Kaynakla birlikte okuyun',
      items: ['Tip 10 + dış IP: RDP neden açık?', 'Tip 3 + çok hesap: toplu deneme?', 'Kaynak: Source Network Address'],
      narration:
        'Tip 10 ile bir dış IP adresi görüyorsanız ilk soru: RDP neden internete açık? Tip 3 ile tek kaynaktan çok sayıda hesap deneniyorsa toplu bir parola denemesi olabilir. Kaynağı Source Network Address alanında bulursunuz.',
    },
    {
      id: '05-digerleri',
      type: 'point',
      headline: 'Diğer tipler',
      text: '2 yerel, 4 zamanlanmış görev, 5 servis, 7 kilit açma, 11 önbellekteki kimlik bilgisi',
      narration: 'Diğerleri de var: 2 bilgisayarın başında oturum, 4 zamanlanmış görev, 5 servis, 7 kilit açma.',
    },
    {
      id: '06-cta',
      type: 'cta',
      headline: '4625 rehberi',
      url: 'logsiem.com/event-id/4625-basarisiz-oturum-acma',
      subline: 'ACKLOG: ajansız toplama, eşikli alarm',
      narration: "Tam tablo logsiem.com'da. ACKLOG bu kayıtları ajan kurmadan toplar ve sizin belirlediğiniz eşik aşılınca alarm üretir.",
    },
  ],
};
