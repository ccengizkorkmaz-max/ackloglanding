import { utm } from './utm.mjs';

const UTM = { campaign: 'short-01', medium: 'shorts' };

export const short01 = {
  id: 'short-01-backup-mcp',
  uploadTitle: 'Başarısız Yedeklemeleri 1 Cümlede Nasıl Buldum? 😱 #ACKLOG #MCP #Shorts',
  uploadDescription: `Sabah işe geldiğinizde tüm sunucuların yedekleme loglarını tek tek kontrol etmek için saatler harcamayın!

ACKLOG MCP (Model Context Protocol) ile karmaşık sorgular yazmadan sadece konuşur gibi sorun:
"Dün gece başarısız olan yedeklemeleri ve neden düştüklerini özetle."

1 saniyeden kısa sürede kök neden ve çözüm önerisi önünüzde! 🚀

👉 Canlı ACKLOG MCP Demosu: ${utm('https://logsiem.com/mcp', UTM)}

#ACKLOG #Logsiem #MCP #SIEM #ITOperasyon #Backup #Yedekleme #SiberGüvenlik #Shorts`,
  tags: 'acklog, acklog mcp, logsiem, yedekleme, backup hatası, siem, it operasyon, mcp, model context protocol, shorts, siber güvenlik',
  scenes: [
    {
      id: 's01-hook',
      type: 'hook',
      badge: 'IT OPERASYON GERÇEĞİ',
      topTag: 'SABAH 08:30',
      headline: 'Dün Geceki Yedeklemeler Gerçekten Alındı mı?',
      accent: '#f87171',
      narration:
        'Sabah ofise geldiniz. Dün gece 50 sunucunun backup işlemleri gerçekten sorunsuz alındı mı, emin misiniz?',
      subtitle:
        'Sabah ofise geldiniz. Dün gece 50 sunucunun yedeklemesi gerçekten sorunsuz alındı mı, emin misiniz?',
    },
    {
      id: 's02-pain',
      type: 'pain',
      badge: 'ESKİ YÖNTEM',
      headline: 'Karmaşık Sorgu & Tek Tek Log Kontrolü',
      code: 'source="veeam" AND (id=1001 OR err=0x8007) | join host [search disk_pct>90]',
      timeBadge: '35 DAKİKA KAYIP',
      narration:
        'Normalde her yedekleme paneline girip karmaşık SIEM sorguları yazmak en az yarım saatinizi alır.',
      subtitle:
        'Normalde her yedekleme paneline girip karmaşık SIEM sorguları yazmak en az yarım saatinizi alır.',
    },
    {
      id: 's03-prompt',
      type: 'prompt',
      badge: 'ACKLOG MCP',
      headline: 'Sorgu Yazma, Sadece Sor!',
      prompt: 'Dün gece başarısız olan yedeklemeleri ve neden düştüklerini özetle.',
      tool: 'acklog_mcp.verify_backups("24h")',
      narration:
        'ACKLOG MCP ile tek satır sorgu yazmadan sadece soruyorsunuz: Dün gece başarısız olan yedeklemeleri ve neden düştüklerini özetle.',
      subtitle:
        'ACKLOG MCP ile tek satır sorgu yazmadan sadece soruyorsunuz: Dün gece başarısız olan yedeklemeleri ve neden düştüklerini özetle.',
    },
    {
      id: 's04-result',
      type: 'result',
      badge: '0.42 SANİYEDE YANIT',
      headline: '48/50 Başarılı • 2 Kritik Hata',
      rows: [
        { host: 'DB-PROD-02', detail: 'VSS Snapshot hatası — Disk %96 dolu', tag: 'KRİTİK' },
        { host: 'FILE-SRV-01', detail: 'NAS erişim reddi (0x80070005)', tag: 'YÜKSEK' },
      ],
      action: 'Disk temizliği + yetki yenileme önerisi hazır!',
      narration:
        'Yarım saniyeden kısa sürede iki kritik hatayı, disk doluluğunu ve çözüm önerisini anında önünüze getiriyor.',
      subtitle:
        'Yarım saniyeden kısa sürede iki kritik hatayı, disk doluluğunu ve çözüm önerisini anında önünüze getiriyor.',
    },
    {
      id: 's05-cta',
      type: 'cta',
      badge: 'SIEM + IT OPERASYON ASİSTANI',
      headline: 'Loglarınızla Konuşun',
      url: 'logsiem.com/mcp',
      subline: 'Canlı MCP Demosu • Abone Olun 👇',
      narration:
        'ACKLOG artık sadece güvenlik değil, IT operasyonlarınızın en hızlı asistanı. Canlı demo için [ES] logsiem.com.',
      subtitle:
        'ACKLOG artık sadece güvenlik değil, IT operasyonlarınızın en hızlı asistanı. Canlı demo için; logsiem.com.',
    },
  ],
};
