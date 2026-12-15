export default {
  id: 's05b-4740-4625-farki',
  kind: 'short',
  week: 5,
  publishDate: '2027-01-23',
  title: '4740 ile 4625 farkı #Shorts',
  landing: 'https://logsiem.com/event-id/4740-hesap-kilitleme',
  secondary: { label: 'Event ID 4625 rehberi', url: 'https://logsiem.com/event-id/4625-basarisiz-oturum-acma' },
  description: `Hesap kilitlendiğinde Event ID 4740 mı, 4625 mi? 4740 kilitlenmenin ne zaman ve hangi bilgisayardan geldiğini, 4625 ise denemenin neden başarısız olduğunu ve hangi sürecin denediğini söyler. Kerberos hataları için domain controller'daki 4771'e de bakın.

{{LINKS}}

{{SOURCES}}`,
  hashtags: '#Shorts #ActiveDirectory #ACKLOG',
  tags: [
    'event id 4740',
    'event id 4625',
    '4740 4625 farkı',
    'hesap kilitleme',
    'başarısız oturum açma',
    'active directory',
    'pdc emulator',
    'event id 4771',
    'windows event log',
    'acklog',
    'shorts',
  ],
  pinnedComment: 'İki olayın tüm alanları 4740 ve 4625 rehberlerinde. Kilitlenmelerde ilk hangisine bakıyorsunuz?',
  sources: [
    { label: 'Microsoft Learn: 4740(S) A user account was locked out', url: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4740' },
    { label: 'Microsoft Learn: 4625(F) An account failed to log on', url: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4625' },
    { label: 'Microsoft Learn: 4771(F) Kerberos pre-authentication failed', url: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4771' },
    { label: 'Microsoft Learn: Active Directory FSMO rolleri (PDC emulator)', url: 'https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/fsmo-roles' },
  ],
  terms: ['ACKLOG', 'domain', 'PDC emulator', 'Caller Computer Name', 'Kerberos', 'domain controller', 'WMI'],
  scenes: [
    {
      id: '01-hook',
      type: 'hook',
      badge: 'EVENT ID',
      headline: '4740 mı, 4625 mi?',
      narration: 'Hesap kilitlendiğinde hangi olaya bakmalısınız: 4740 mı, 4625 mi? İkisi farklı sorulara yanıt verir.',
    },
    {
      id: '02-4740',
      type: 'point',
      headline: '4740 · Hesap kilitlendi',
      text: "Kilitlemeyi işleyen DC'de, özellikle PDC emulator'da yazılır. Kaynak: Caller Computer Name.",
      narration:
        "4740, hesabın kilitlendiği anı kaydeder. Domain hesaplarında kilitleme PDC emulator'da işlendiği için onu önce orada ararsınız. Size kaynağı, yani Caller Computer Name alanını verir.",
    },
    {
      id: '03-4625',
      type: 'point',
      headline: '4625 · Oturum açılamadı',
      text: 'Denemenin yapıldığı bilgisayarda yazılır; süreç adı ve oturum türü burada.',
      narration:
        '4625 ise her başarısız oturum açma denemesidir ve denemenin yapıldığı bilgisayarda yazılır. Hangi sürecin, hangi oturum türüyle denediğini burada görürsünüz.',
    },
    {
      id: '04-kisaca',
      type: 'list',
      headline: 'Kısaca',
      items: [
        '4740: ne zaman, nereden?',
        '4625: neden, hangi süreç?',
        'Kilitliyken deneme: 4625 + 0xC0000234',
        "Kerberos hatası DC'de: 4771",
      ],
      narration:
        "Kısacası 4740 ne zaman ve nereden sorusunu, 4625 neden ve hangi süreç sorusunu yanıtlar. Hesap kilitliyken yapılan denemeler de 4625 olarak, hesap kilitli koduyla düşer. Kerberos kullanılıyorsa domain controller'daki 4771 kaydına da bakın.",
    },
    {
      id: '05-cta',
      type: 'cta',
      headline: '4740 rehberi',
      url: 'logsiem.com/event-id/4740-hesap-kilitleme',
      subline: "ACKLOG ile 4740 ve 4625'i tek yerde toplayın",
      narration: 'ACKLOG bu iki kaydı ajan kurmadan, WMI ile tek yerde toplar. Ayrıntılı rehber açıklamada.',
    },
  ],
};
