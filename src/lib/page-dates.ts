// Programatik SEO sayfalarının yayın ve güncelleme tarihleri.
//
// Bir veri girdisi (SEOData) isteğe bağlı publishedAt / updatedAt taşıyabilir.
// "2026-12-16" gibi yalnız gün verilirse saat, şablonların baştan beri
// kullandığı 10:00 (+03:00) ile tamamlanır. Girdide tarih yoksa şablonun
// verdiği yedek tarih kullanılır: tarihi bilinmeyen sayfaların çıktısı değişmez.
// Bilmediğiniz bir sayfaya tarih uydurmayın; yedekte bırakın.

export interface PageDateFields {
  /** İlk yayın tarihi: "YYYY-MM-DD" ya da tam ISO 8601 (ör. "2026-12-16T10:00:00+03:00"). */
  publishedAt?: string;
  /** İçeriğin son anlamlı güncellenme tarihi. Yoksa publishedAt kullanılır. */
  updatedAt?: string;
}

export interface PageDates {
  /** JSON-LD datePublished */
  published: string;
  /** JSON-LD dateModified ve sayfadaki "Güncellenme" etiketi */
  modified: string;
  /** Tarihlerden en az biri girdinin kendisinden geldiyse true, ikisi de yedekse false. */
  fromEntry: boolean;
}

/**
 * Şablonların, tarihi girilmemiş sayfalar için eskiden beri gösterdiği tarih
 * ("Haziran 2026"). Yalnız görünen etiketin yedeğidir.
 */
export const LEGACY_PSEO_DATE = '2026-06-10T10:00:00+03:00';

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;
const YEAR_MONTH = /^(\d{4})-(\d{2})-\d{2}/;

const TR_MONTHS = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
];

/** "YYYY-MM-DD" değerini 10:00 (+03:00) ile tam ISO 8601'e çevirir; geçersiz tarihte build'i durdurur. */
export function toIsoDateTime(date: string): string {
  const iso = DATE_ONLY.test(date) ? `${date}T10:00:00+03:00` : date;
  if (!YEAR_MONTH.test(iso) || Number.isNaN(Date.parse(iso))) {
    throw new Error(`Geçersiz sayfa tarihi: "${date}" (beklenen biçim: YYYY-MM-DD)`);
  }
  return iso;
}

/** Girdinin kendi tarihlerini, yoksa şablonun yedek tarihini döndürür. */
export function resolvePageDates(entry: PageDateFields, fallback: string): PageDates {
  const published = entry.publishedAt ? toIsoDateTime(entry.publishedAt) : fallback;
  const modified = entry.updatedAt ? toIsoDateTime(entry.updatedAt) : published;
  if (Date.parse(modified) < Date.parse(published)) {
    throw new Error(`updatedAt (${modified}) publishedAt'ten (${published}) önce olamaz`);
  }
  return { published, modified, fromEntry: Boolean(entry.publishedAt || entry.updatedAt) };
}

/** Sitemap için: girdinin kendi son değişiklik tarihi; tarih girilmemişse undefined. */
export function entryLastModified(entry: PageDateFields): Date | undefined {
  const own = entry.updatedAt ?? entry.publishedAt;
  return own ? new Date(toIsoDateTime(own)) : undefined;
}

/**
 * Tarihin yazıldığı haliyle ayını ve yılını Türkçe verir: "2026-12-16" → "Aralık 2026".
 * Saat dilimi dönüşümü yapmaz, sunucuda ve tarayıcıda aynı sonucu üretir.
 */
export function formatMonthYearTr(date: string): string {
  const match = YEAR_MONTH.exec(date);
  const month = match ? Number(match[2]) : 0;
  if (!match || month < 1 || month > 12) {
    throw new Error(`Geçersiz sayfa tarihi: "${date}"`);
  }
  return `${TR_MONTHS[month - 1]} ${match[1]}`;
}
