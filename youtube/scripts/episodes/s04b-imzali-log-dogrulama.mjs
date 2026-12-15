export default {
  id: 's04b-imzali-log-dogrulama',
  kind: 'short',
  week: 4,
  publishDate: '2027-01-16',
  title: 'İmzalı log nasıl doğrulanır? #Shorts',
  landing: 'https://logsiem.com/wiki/zaman-damgasi-dogrulamasi-basarisiz-hatasi-cozumu',
  secondary: { label: '5651 Uyumluluk Testi', url: 'https://logsiem.com/uyumluluk-testi' },
  description: `İmzalı bir log üç adımda doğrulanır: SHA-256 hash'i yeniden hesaplayın (Windows'ta Get-FileHash, Linux'ta sha256sum), imzayı imzalayan sertifikanın açık anahtarıyla doğrulayın, RFC 3161 zaman damgasını OpenSSL ile orijinal dosyaya karşı kontrol edin. Doğrulamayı her zaman bir kopya üzerinde yapın.

Örnek komutlar:
Get-FileHash erisim.log
sha256sum erisim.log
openssl ts -verify -data erisim.log -in erisim.log.tsr -CAfile kok.pem

{{LINKS}}

{{SOURCES}}`,
  hashtags: '#5651 #LogDoğrulama #ACKLOG #Shorts',
  tags: [
    'imzalı log doğrulama',
    'zaman damgası doğrulama',
    'openssl ts verify',
    'rfc 3161',
    'sha256 doğrulama',
    'get-filehash',
    'sha256sum',
    '5651 log imzalama',
    'kamu sm zaman damgası',
    'acklog',
    'logsiem',
    'shorts',
  ],
  pinnedComment: 'Hangi adımda takılıyorsunuz: hash, imza mı zaman damgası mı? Yorumlara yazın. 5651 uyumluluk testi:',
  sources: [
    { label: 'Microsoft Learn: Get-FileHash', url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash' },
    { label: 'GNU Coreutils: sha2 utilities (sha256sum)', url: 'https://www.gnu.org/software/coreutils/manual/html_node/sha2-utilities.html' },
    { label: 'OpenSSL Docs: openssl-ts', url: 'https://docs.openssl.org/master/man1/openssl-ts/' },
    { label: 'RFC 3161: Time-Stamp Protocol (TSP)', url: 'https://www.rfc-editor.org/rfc/rfc3161' },
    { label: 'TÜBİTAK Kamu SM: Zaman Damgası Uygulama Esasları, sürüm 4', url: 'https://kamusm.bilgem.tubitak.gov.tr/BilgiDeposu/KSM_ZDUE/YON.01.02_04_KAMU_SM_ZAMAN_DAMGASI_UYGULAMA_ESASLARI.pdf' },
  ],
  terms: ['SHA-256', 'Windows', 'Get-FileHash', 'Linux', 'sha256sum', 'hash', 'RFC 3161', 'OpenSSL', 'Verification OK', 'ACKLOG', 'Kamu SM'],
  scenes: [
    {
      id: '01-hook',
      type: 'hook',
      badge: 'DENETİMDEN ÖNCE',
      headline: 'İmzalı logunuz gerçekten sağlam mı?',
      narration: `İmzalı logunuz denetimde gerçekten doğrulanır mı? Üç adımda kontrol edelim.`,
    },
    {
      id: '02-hash',
      type: 'code',
      headline: 'Adım 1: Hash',
      lang: 'powershell',
      lines: ['# Windows PowerShell', 'Get-FileHash erisim.log', '', '# Linux', 'sha256sum erisim.log'],
      narration: `Önce dosyanın SHA-256 değerini yeniden hesaplayın: Windows'ta Get-FileHash, Linux'ta sha256sum. Sonuç, saklanan değerle birebir aynı olmalı.`,
    },
    {
      id: '03-imza',
      type: 'point',
      headline: 'Adım 2: İmza',
      text: 'İmza, imzalayan sertifikanın açık anahtarıyla tutuyor mu?',
      narration: `Sonra imzayı, imzalayan sertifikanın açık anahtarıyla doğrulayın. Biri hash dosyasıyla oynadıysa burada yakalanır.`,
    },
    {
      id: '04-zaman-damgasi',
      type: 'code',
      headline: 'Adım 3: Zaman damgası',
      lang: 'text',
      lines: ['openssl ts -verify \\', '  -data erisim.log \\', '  -in erisim.log.tsr \\', '  -CAfile kok.pem', '', 'Verification: OK'],
      narration: `Son olarak zaman damgası. RFC 3161 damgasını OpenSSL ile orijinal dosyaya ve hizmet sağlayıcının kök sertifikasına karşı doğrulayın; sonuç Verification OK olmalı.`,
    },
    {
      id: '05-kural',
      type: 'point',
      headline: 'Altın kural',
      text: "Kopya üzerinde çalışın. Açıp kaydetmek bile hash'i değiştirebilir.",
      narration: `Doğrulamayı her zaman bir kopya üzerinde yapın; dosyayı bir düzenleyicide açıp kaydetmek bile hash'i değiştirebilir.`,
    },
    {
      id: '06-acklog',
      type: 'point',
      headline: 'ACKLOG',
      text: 'Her log dosyası için SHA-256 ve kendi imzası. Kamu SM zaman damgası isteğe bağlı.',
      narration: `ACKLOG her log dosyası için SHA-256 hash hesaplar ve dosyayı kendi imzasıyla imzalar; Kamu SM zaman damgası isteğe bağlıdır.`,
    },
    {
      id: '07-cta',
      type: 'cta',
      headline: 'Komutlar açıklamada',
      url: 'logsiem.com/uyumluluk-testi',
      subline: '5651 uyumluluk testi',
      narration: `Komutların tamamı ve kaynaklar açıklamada. 5651 uyumluluk testi de logsiem.com adresinde.`,
    },
  ],
};
