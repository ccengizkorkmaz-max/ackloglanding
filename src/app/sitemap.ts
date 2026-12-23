import { MetadataRoute } from 'next';
import { articles } from '@/data/wiki-content';
import { kanitArticles } from '@/data/kanit-content';
import { 
  programmaticSectors, 
  programmaticRegulations, 
  programmaticComparisons, 
  programmaticIntegrations 
} from '@/data/programmatic-seo';
import { eventIdPages } from '@/data/pseo/event-ids';
import { useCasePages } from '@/data/pseo/use-cases';
import { logSourcePages } from '@/data/pseo/log-sources';
import { attackTypePages } from '@/data/pseo/attack-types';
import { rolePages } from '@/data/pseo/roles';
import { checklistPages } from '@/data/pseo/checklists';
import { competitorComparisonPages } from '@/data/pseo/competitor-comparisons';
import { competitorAlternativePages } from '@/data/pseo/competitor-alternatives';
import { competitorMigrationPages } from '@/data/pseo/competitor-migrations';
import { partnerPages } from '@/data/pseo/partner-pages';
import { siemUseCasesData } from '@/data/siem-use-cases';
import { REGULATION_PATH, regulationPage } from '@/data/siber-dayaniklilik';
import { SELECTION_PATH, selectionPage } from '@/data/siem-secim';
import { entryLastModified, type PageDateFields } from '@/lib/page-dates';

function getAllRoutes(): MetadataRoute.Sitemap {
    const baseUrl = 'https://logsiem.com';

    // Sabit bir tarih kullan - new Date() Googlebot'a her ziyarette "yeni güncelleme" sinyali verir
    // Bu durum Google'ın güvenini sarsar ve "Discovered - currently not indexed" sorununa yol açar
    const lastBuildDate = new Date('2026-12-14');

    // pSEO girdisi kendi publishedAt/updatedAt tarihini taşıyorsa onu, yoksa lastBuildDate'i kullan
    const lastModifiedOf = (entry: PageDateFields) => entryLastModified(entry) ?? lastBuildDate;

    // Ana sayfalar - yüksek öncelik
    const mainRoutes = [
        { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
        { path: '/mcp', priority: 0.95, changeFrequency: 'weekly' as const },
        { path: '/ozellikler', priority: 0.9, changeFrequency: 'weekly' as const },
        { path: '/wiki', priority: 0.9, changeFrequency: 'daily' as const },
        { path: '/siem-use-cases', priority: 0.9, changeFrequency: 'weekly' as const },
        { path: '/cozumler', priority: 0.9, changeFrequency: 'weekly' as const },
        { path: '/uyumluluk-testi', priority: 0.8, changeFrequency: 'monthly' as const },
        { path: '/maliyet-hesaplayici', priority: 0.8, changeFrequency: 'monthly' as const },
        { path: '/analiz', priority: 0.7, changeFrequency: 'monthly' as const },
        { path: '/demo-talep', priority: 0.8, changeFrequency: 'monthly' as const },
        { path: '/sizinti-kontrol', priority: 0.7, changeFrequency: 'monthly' as const },
        { path: '/zafiyet-tarama', priority: 0.7, changeFrequency: 'monthly' as const },
        { path: '/araclar', priority: 0.9, changeFrequency: 'weekly' as const },
        { path: '/araclar/siem-roi-hesaplayici', priority: 0.8, changeFrequency: 'monthly' as const },
        { path: '/araclar/eps-hesaplayici', priority: 0.8, changeFrequency: 'monthly' as const },
        { path: '/araclar/soc-maliyeti-hesaplayici', priority: 0.8, changeFrequency: 'monthly' as const },
        { path: '/araclar/mttd-mttr-hesaplayici', priority: 0.8, changeFrequency: 'monthly' as const },
        { path: '/araclar/log-retention-hesaplayici', priority: 0.8, changeFrequency: 'monthly' as const },
        { path: '/araclar/kvkk-checklist', priority: 0.8, changeFrequency: 'monthly' as const },
        { path: '/araclar/5651-checklist', priority: 0.8, changeFrequency: 'monthly' as const },
        { path: '/araclar/acklog-scout', priority: 0.85, changeFrequency: 'weekly' as const },
    ].map((route) => ({
        url: `${baseUrl}${route.path}`,
        lastModified: lastBuildDate,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
    }));

    // Çözüm sayfaları - yüksek SEO değeri
    const solutionRoutes = [
        '/cozumler/denetim-ve-inceleme',
        '/cozumler/fidye-yazilimi-onleme',
        '/cozumler/ic-tehdit-izleme',
        '/cozumler/kaba-kuvvet-saldirilari',
        '/cozumler/log-maliyet-optimizasyonu',
        '/cozumler/tehdit-algilama',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: lastBuildDate,
        changeFrequency: 'weekly' as const,
        priority: 0.85,
    }));

    // Tüm Wiki makalelerini dinamik olarak ekle
    const wikiRoutes = Object.entries(articles).map(([slug, data]) => ({
        url: `${baseUrl}/wiki/${slug}`,
        lastModified: lastModifiedOf(data),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }));

    // Tüm Kanıt (Claim Proof) makalelerini dinamik olarak ekle
    const kanitRoutes = Object.entries(kanitArticles).map(([slug, data]) => ({
        url: `${baseUrl}/kanit/${slug}`,
        lastModified: lastModifiedOf(data),
        changeFrequency: 'weekly' as const,
        priority: 0.85,
    }));

    // Programmatic SEO sayfaları (Sektör, Regülasyon, Karşılaştırma, Entegrasyon)

    const sectorRoutes = Object.entries(programmaticSectors).map(([slug, data]) => ({
        url: `${baseUrl}/sektor/${slug}`,
        lastModified: lastModifiedOf(data),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
    }));

    const regRoutes = Object.entries(programmaticRegulations).map(([slug, data]) => ({
        url: `${baseUrl}/regulasyon/${slug}`,
        lastModified: lastModifiedOf(data),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
    }));

    // Kendi route'u olan ana sayfalar (veri kümelerinin içinde değiller)
    const flagshipRoutes = [
        { path: REGULATION_PATH, page: regulationPage },
        { path: SELECTION_PATH, page: selectionPage },
    ].map(({ path, page }) => ({
        url: `${baseUrl}${path}`,
        lastModified: lastModifiedOf(page),
        changeFrequency: 'weekly' as const,
        priority: 0.95,
    }));

    const compRoutes = Object.entries(programmaticComparisons).map(([slug, data]) => ({
        url: `${baseUrl}/karsilastirma/${slug}`,
        lastModified: lastModifiedOf(data),
        changeFrequency: 'monthly' as const,
        priority: 0.85,
    }));

    const intRoutes = Object.entries(programmaticIntegrations).map(([slug, data]) => ({
        url: `${baseUrl}/entegrasyon/${slug}`,
        lastModified: lastModifiedOf(data),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
    }));

    // Yeni Programmatic SEO Sayfaları
    const eventIdRoutes = Object.entries(eventIdPages).map(([slug, data]) => ({
        url: `${baseUrl}/event-id/${slug}`,
        lastModified: lastModifiedOf(data),
        changeFrequency: 'monthly' as const,
        priority: 0.75,
    }));

    const useCaseRoutes = Object.entries(useCasePages).map(([slug, data]) => ({
        url: `${baseUrl}/kullanim/${slug}`,
        lastModified: lastModifiedOf(data),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
    }));

    const logSourceRoutes = Object.entries(logSourcePages).map(([slug, data]) => ({
        url: `${baseUrl}/log-kaynagi/${slug}`,
        lastModified: lastModifiedOf(data),
        changeFrequency: 'monthly' as const,
        priority: 0.75,
    }));

    const attackRoutes = Object.entries(attackTypePages).map(([slug, data]) => ({
        url: `${baseUrl}/saldiri/${slug}`,
        lastModified: lastModifiedOf(data),
        changeFrequency: 'monthly' as const,
        priority: 0.75,
    }));

    const roleRoutes = Object.entries(rolePages).map(([slug, data]) => ({
        url: `${baseUrl}/kimler-icin/${slug}`,
        lastModified: lastModifiedOf(data),
        changeFrequency: 'monthly' as const,
        priority: 0.75,
    }));

    const checklistRoutes = Object.entries(checklistPages).map(([slug, data]) => ({
        url: `${baseUrl}/checklist/${slug}`,
        lastModified: lastModifiedOf(data),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
    }));

    // Rakip ürün hedefli pSEO sayfaları
    const competitorCompRoutes = Object.entries(competitorComparisonPages).map(([slug, data]) => ({
        url: `${baseUrl}/karsilastirma/${slug}`,
        lastModified: lastModifiedOf(data),
        changeFrequency: 'monthly' as const,
        priority: 0.85,
    }));

    const alternativeRoutes = Object.entries(competitorAlternativePages).map(([slug, data]) => ({
        url: `${baseUrl}/alternatif/${slug}`,
        lastModified: lastModifiedOf(data),
        changeFrequency: 'monthly' as const,
        priority: 0.85,
    }));

    const migrationRoutes = Object.entries(competitorMigrationPages).map(([slug, data]) => ({
        url: `${baseUrl}/gecis-rehberi/${slug}`,
        lastModified: lastModifiedOf(data),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
    }));
    const partnerProgramRoutes = Object.entries(partnerPages).map(([slug, data]) => ({
        url: `${baseUrl}/ortak/${slug}`,
        lastModified: lastModifiedOf(data),
        changeFrequency: 'weekly' as const,
        priority: 0.85,
    }));
    const siemUseCaseRoutes = Object.keys(siemUseCasesData)
        .filter((slug) => slug !== 'index')
        .map((slug) => ({
            url: `${baseUrl}/siem-use-cases/${slug}`,
            lastModified: lastBuildDate,
            changeFrequency: 'monthly' as const,
            priority: 0.8,
        }));

    return [
      ...mainRoutes, 
      ...flagshipRoutes,
      ...solutionRoutes, 
      ...wikiRoutes, 
      ...kanitRoutes,
      ...sectorRoutes,
      ...regRoutes,
      ...compRoutes,
      ...intRoutes,
      ...eventIdRoutes,
      ...useCaseRoutes,
      ...logSourceRoutes,
      ...attackRoutes,
      ...roleRoutes,
      ...checklistRoutes,
      ...competitorCompRoutes,
      ...alternativeRoutes,
      ...migrationRoutes,
      ...partnerProgramRoutes,
      ...siemUseCaseRoutes
    ];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    return getAllRoutes();
}
