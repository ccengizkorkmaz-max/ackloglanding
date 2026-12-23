import type { NextConfig } from "next";

// Thin "best / domestic SIEM" wiki articles merged into the domestic SIEM comparison page (Dec 2026).
const mergedIntoSiemComparison = [
  'yerli-siem-yazilimlari-listesi',
  'en-iyi-yerli-siem-yazilimi-hangisi',
  'en-iyi-siem-cozumleri-2026-karsilastirma',
  'kurumsal-siem-cozumleri-karsilastirma',
  'siem-satin-alma-rehberi-dikkat-edilmesi-gerekenler',
  'yerli-siem-mi-global-siem-mi',
  'en-iyi-turk-siem-firmalari',
  'turk-muhendislerin-gelistirdigi-siem',
  'milli-siem-projeleri',
  'log-yonetimi-yazilimi-secerken-yapilan-5-hata',
  'yerli-ve-milli-loglama-yazilimi',
  'yerli-log-yonetimi-cozumleri',
  'en-iyi-log-analiz-araclari-2026',
];

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      {
        source: '/wiki/log-yonetimi-nedir',
        destination: '/wiki/5651-log-yonetimi-rehberi',
        permanent: true,
      },
      {
        source: '/wiki/kvkk-ve-log-uyumluluk',
        destination: '/wiki/kvkk-siem-log-yonetimi-rehberi',
        permanent: true,
      },
      {
        source: '/wiki/soc-nedir',
        destination: '/wiki/soc-kurulum-rehberi-maliyetler',
        permanent: true,
      },
      // Old addresses Google still requests (Search Console 404 list, Dec 2026) and the merged 4624 page.
      { source: '/kanit/uyum-mimarisi', destination: '/regulasyon/kvkk-teknik-tedbirler-siem', permanent: true },
      { source: '/sehir/istanbul-siem-cozumu', destination: '/', permanent: true },
      { source: '/sehir/ankara-siem-cozumu', destination: '/', permanent: true },
      { source: '/sehir/bursa-5651-loglama-cozumu', destination: '/regulasyon/5651-uyumlu-log-yonetimi', permanent: true },
      { source: '/sektor/fabrikalar-icin-ot-it-log-yonetimi', destination: '/sektor/uretim-tesisleri-icin-siem', permanent: true },
      { source: '/sektor/hastaneler-icin-kvkk-log-yonetimi', destination: '/sektor/hastaneler-icin-siem', permanent: true },
      { source: '/sektor/oteller-icin-5651-loglama', destination: '/wiki/otel-hotspot-guvenligi-ve-5651-log-yonetimi', permanent: true },
      { source: '/regulasyon/pci-dss-siem', destination: '/regulasyon/pci-dss-log-yonetimi', permanent: true },
      { source: '/regulasyon/bddk-siem-gereksinimleri', destination: '/regulasyon/bddk-siber-guvenlik-gereksinimleri', permanent: true },
      { source: '/karsilastirma/qradar-alternatifi', destination: '/wiki/qradar-alternatifi', permanent: true },
      { source: '/karsilastirma/logsign-alternatifi', destination: '/alternatif/logsign-alternatifi', permanent: true },
      { source: '/karsilastirma/splunk-alternatifi', destination: '/karsilastirma/splunk-vs-acklog', permanent: true },
      { source: '/karsilastirma/microsoft-sentinel-vs-acklog', destination: '/karsilastirma/sentinel-vs-acklog', permanent: true },
      { source: '/event-id/4624-basarili-oturum-acma', destination: '/wiki/windows-event-id-4624-analizi-nasil-yapilir', permanent: true },
      ...mergedIntoSiemComparison.map((slug) => ({
        source: `/wiki/${slug}`,
        destination: '/karsilastirma/yerli-siem-yazilimlari',
        permanent: true,
      })),
    ]
  },
};

export default nextConfig;
