export default {
  id: 's08b-eps-nedir',
  kind: 'short',
  week: 8,
  publishDate: '2027-02-13',
  title: 'EPS Nedir, Nasıl Hesaplanır? #Shorts',
  landing: 'https://logsiem.com/araclar/eps-hesaplayici',
  secondary: { label: 'EPS sınırı aşılınca ne olur?', url: 'https://logsiem.com/wiki/eps-siniri-asildiginda-loglar-kaybolur-mu' },
  description: `EPS (Events Per Second) nedir, ortalama EPS nasıl hesaplanır ve SIEM boyutlandırmasında neden tepe değerine bakılır? Kısa formül: günlük olay sayısı / 86.400.

{{LINKS}}

{{SOURCES}}`,
  hashtags: '#SIEM #EPS #ACKLOG #Shorts',
  tags: [
    'eps nedir',
    'eps hesaplama',
    'events per second',
    'siem eps',
    'siem boyutlandırma',
    'siem lisans',
    'log hacmi hesaplama',
    'eps hesaplayıcı',
    'acklog',
    'logsiem',
  ],
  pinnedComment: 'Ortamınızın EPS değerini biliyor musunuz? Hesaplamak için EPS hesaplayıcının bağlantısı açıklamada.',
  sources: [],
  terms: ['EPS', 'Events Per Second', 'SIEM', 'ACKLOG'],
  scenes: [
    {
      id: '01-hook',
      type: 'hook',
      badge: 'SIEM · EPS',
      headline: 'EPS nedir, nasıl hesaplanır?',
      narration: 'SIEM tekliflerinde ilk sorulan sayılardan biri: EPS. Nedir, nasıl hesaplanır?',
    },
    {
      id: '02-tanim',
      type: 'point',
      headline: 'Events Per Second',
      text: 'Saniyede gelen olay sayısı.',
      narration:
        'EPS, Events Per Second, yani saniyede gelen olay sayısı. Bir log satırı çoğu zaman bir olaydır.',
    },
    {
      id: '03-formul',
      type: 'code',
      headline: 'Ortalama EPS',
      lang: 'text',
      lines: [
        'Günlük olay: 8.640.000',
        'Bir gün: 86.400 saniye',
        '',
        '8.640.000 / 86.400',
        '= 100 EPS (ortalama)',
      ],
      narration:
        'Hesap basit: günlük olay sayısını bir gündeki saniye sayısına, yani 86.400\'e bölün. Günde 8.640.000 olay, ortalama 100 EPS eder.',
    },
    {
      id: '04-tepe',
      type: 'point',
      headline: 'Ortalama yetmez: tepe',
      text: 'Mesai başı, yedek saati, saldırı anı.',
      narration:
        'Ama ortalama yanıltır. Mesai başında, yedek saatinde ya da bir saldırı anında EPS birkaç katına çıkabilir. Sistemi tepe değerine göre boyutlandırın.',
    },
    {
      id: '05-olcum',
      type: 'point',
      headline: 'Tahmin değil, ölçüm',
      text: 'Birkaç gün gerçek logla ölçün.',
      narration:
        'En doğrusu, kaynaklarınızdan birkaç gün log toplayıp gerçek değeri ölçmek. ACKLOG ya da başka bir SIEM denerken bu ölçümü deneme kurulumunda yapın ve teklifteki limitle karşılaştırın.',
    },
    {
      id: '06-cta',
      type: 'cta',
      headline: 'EPS hesaplayıcı',
      url: 'logsiem.com/araclar/eps-hesaplayici',
      subline: 'İlk tahmininiz için',
      narration: 'İlk tahmininiz için EPS hesaplayıcının bağlantısı açıklamada; sonucu yorumlarda paylaşabilirsiniz.',
    },
  ],
};
