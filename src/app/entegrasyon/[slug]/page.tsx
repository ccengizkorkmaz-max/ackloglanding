import { notFound } from "next/navigation";
import { programmaticIntegrations } from "@/data/programmatic-seo";
import { SeoTemplate } from "@/components/seo-template";
import { getArticleSchema } from "@/components/seo/json-ld";
import { resolvePageDates } from "@/lib/page-dates";

export async function generateStaticParams() {
  return Object.keys(programmaticIntegrations).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const data = programmaticIntegrations[slug];

  if (!data) return { title: "Sayfa Bulunamadı" };

  return {
    title: data.title,
    description: data.description,
    alternates: {
      canonical: `https://logsiem.com/entegrasyon/${slug}`,
    },
    openGraph: {
      title: data.title,
      description: data.description,
      url: `https://logsiem.com/entegrasyon/${slug}`,
      type: 'article',
      locale: 'tr_TR',
      siteName: 'ACKLOG SIEM',
    },
  };
}

export default async function IntegrationSeoPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const data = programmaticIntegrations[slug];

  if (!data) {
    notFound();
  }

  // Schema Markup
  // Tarihi girilmemiş sayfalar: JSON-LD eskisi gibi 2026-04-01, görünen etiket eskisi gibi
  // SeoTemplate'in yedeği (Haziran 2026). Girdiye publishedAt/updatedAt yazılınca ikisi de ona döner.
  const dates = resolvePageDates(data, '2026-04-01T10:00:00+03:00');
  const articleSchema = getArticleSchema(data.title, data.description, `https://logsiem.com/entegrasyon/${slug}`, dates.published, dates.modified);

  const faqSchema = data.faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": data.faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      }
    }))
  } : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <SeoTemplate data={data} updatedAt={dates.fromEntry ? dates.modified : undefined} backText="Özellikler Sayfası" backUrl="/ozellikler" />
    </>
  );
}
