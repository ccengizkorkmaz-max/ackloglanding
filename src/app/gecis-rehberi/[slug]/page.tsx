import { notFound } from "next/navigation";
import { competitorMigrationPages } from "@/data/pseo/competitor-migrations";
import { SeoTemplate } from "@/components/seo-template";
import { getArticleSchema } from "@/components/seo/json-ld";
import { resolvePageDates } from "@/lib/page-dates";

export async function generateStaticParams() {
  return Object.keys(competitorMigrationPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const data = competitorMigrationPages[slug];
  if (!data) return { title: "Sayfa Bulunamadı" };
  return {
    title: data.title, description: data.description,
    alternates: { canonical: `https://logsiem.com/gecis-rehberi/${slug}` },
    openGraph: { title: data.title, description: data.description, url: `https://logsiem.com/gecis-rehberi/${slug}`, type: 'article', locale: 'tr_TR', siteName: 'ACKLOG SIEM' },
  };
}

export default async function MigrationGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const data = competitorMigrationPages[slug];
  if (!data) notFound();

  const dates = resolvePageDates(data, '2026-06-11T10:00:00+03:00');
  const articleSchema = getArticleSchema(data.title, data.description, `https://logsiem.com/gecis-rehberi/${slug}`, dates.published, dates.modified);
  const faqSchema = data.faqs.length > 0 ? { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": data.faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } })) } : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {faqSchema && (<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />)}
      <SeoTemplate data={data} updatedAt={dates.modified} backText="Karşılaştırmalar" backUrl="/wiki" />
    </>
  );
}
