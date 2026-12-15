// Hafta 2 (Windows Event ID) · Shorts · MCP demosu
// mcp sahnesi üretimde ACKLOG'dan (acklog-negmar) gelen gerçek veriyle doldurulur; seslendirme sonuca göre güncellenir.
export default {
  id: 's02b-4625-acklog-sordum',
  kind: 'short',
  week: 2,
  publishDate: '2027-01-02',
  title: "4625'i ACKLOG'a Türkçe sordum #Shorts",
  landing: 'https://logsiem.com/mcp',
  secondary: { label: 'Event ID 4625 rehberi', url: 'https://logsiem.com/event-id/4625-basarisiz-oturum-acma' },
  description: `Başarısız oturum açma (Windows Event ID 4625) loglarını sorgu yazmadan, ACKLOG'a MCP üzerinden Türkçe sorduk: Son 7 günde en çok denenen hesaplar ve kaynak IP adresleri hangileri? MCP araçları yalnız veri okur, ACKLOG'da ayar değiştirmez; anahtar süreli ve IP kısıtlıdır, tek tıkla iptal edilir, her çağrı loglanır.

{{LINKS}}

{{SOURCES}}`,
  hashtags: '#ACKLOG #MCP #EventID4625 #Shorts',
  tags: [
    'acklog mcp',
    'event id 4625',
    'başarısız oturum açma',
    'brute force tespiti',
    'password spraying',
    'siem yapay zeka',
    'model context protocol',
    'loglara türkçe soru',
    'acklog',
    'logsiem',
    'shorts',
  ],
  pinnedComment: "Kendi loglarınıza Türkçe sormak için ACKLOG MCP canlı demosu logsiem.com/mcp adresinde.",
  sources: [
    { label: 'Microsoft Learn: 4625(F) An account failed to log on', url: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4625' },
    { label: 'MITRE ATT&CK T1110.003: Password Spraying', url: 'https://attack.mitre.org/techniques/T1110/003/' },
  ],
  terms: ['ACKLOG', 'logsiem.com', 'MCP', 'IP', 'brute force'],
  scenes: [
    {
      id: '01-hook',
      type: 'hook',
      badge: 'ACKLOG MCP',
      headline: 'Sorgu yazmadan 4625 analizi',
      narration: "Başarısız oturum açma loglarını incelemek için tek satır sorgu yazmadım. ACKLOG'a Türkçe sordum, bakın ne çıktı.",
    },
    {
      id: '02-mcp',
      type: 'mcp',
      question: "Son 7 günde en çok başarısız oturum açma denenen hesaplar ve kaynak IP'ler hangileri?",
      want: 'EventID 4625, TargetUserName ve IpAddress bazında sayı, ilk 5',
      period: 'now-7d',
      tool: 'acklog_search',
      query: 'EventID=4625 | agg count by TargetUserName, IpAddress | sort - count | size 5',
      resultTitle: '7 günde 3.035 deneme, 70 hesap',
      columns: ['Hesap', 'Kaynak IP', 'Deneme'],
      rows: [
        ['SRV-TERMINAL02', 'fe80::fd8e:c9fa:f935:2e12', '1.161'],
        ['ismail.gurol', '172.16.50.72', '593'],
        ['Guest', '-', '563'],
        ['Administrator', '192.168.1.227', '340'],
      ],
      insight: '192.168.1.227 = SRV-AKNSFTERP: Administrator denemeleri tek sunucudan.',
      dataNote: 'Negmar · 7-14 Ara 2026',
      narration:
        'Soru şu: Son yedi günde en çok başarısız oturum açma denenen hesaplar ve kaynak IP adresleri hangileri? Yedi günde yetmiş hesapta üç bin otuz beş başarısız deneme var. Administrator hesabına tek bir sunucudan 340 deneme gelmiş; ilk bakılacak yer orası.',
    },
    {
      id: '03-okuma',
      type: 'point',
      headline: 'Sonucu nasıl okuruz?',
      text: 'Tek kaynak, çok hesap: parola püskürtme. Tek hesap, çok deneme: brute force.',
      narration: 'Okuma kuralı basit: Tek kaynak çok sayıda hesabı deniyorsa parola püskürtme, tek hesap defalarca deneniyorsa brute force olabilir.',
    },
    {
      id: '04-guvenlik',
      type: 'list',
      headline: 'MCP güvenli mi?',
      items: ['Araçlar yalnız veri okur', 'Anahtar süreli ve IP kısıtlı', 'Tek tıkla iptal', 'Her çağrı loglanır'],
      narration: "MCP araçları yalnız veri okur, ACKLOG'da ayar değiştirmez. Anahtar süreli ve IP kısıtlı, tek tıkla iptal edilir; her çağrı loglanır.",
    },
    {
      id: '05-cta',
      type: 'cta',
      headline: 'ACKLOG MCP canlı demo',
      url: 'logsiem.com/mcp',
      subline: 'Loglarınıza Türkçe sorun',
      narration: "Siz de kendi loglarınıza Türkçe sormak isterseniz, ACKLOG MCP canlı demosu logsiem.com adresinde. Bağlantı açıklamada.",
    },
  ],
};
