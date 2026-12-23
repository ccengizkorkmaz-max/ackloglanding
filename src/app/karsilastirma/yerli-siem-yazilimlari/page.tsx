import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { resolvePageDates } from "@/lib/page-dates";
import { REGULATION_PATH } from "@/data/siber-dayaniklilik";
import {
    SELECTION_PATH,
    SOURCES,
    checkedAt,
    costRows,
    documentRows,
    domesticProducts,
    fitNo,
    fitYes,
    foreignProducts,
    questions,
    selectionFaqs,
    selectionPage,
    situationRows,
    trialSteps,
    trtestRows,
} from "@/data/siem-secim";
import { OfferBuilder } from "./offer-builder";

const url = `https://logsiem.com${SELECTION_PATH}`;
const dates = resolvePageDates(selectionPage, selectionPage.publishedAt);

export const metadata: Metadata = {
    title: selectionPage.title,
    description: selectionPage.description,
    alternates: { canonical: url },
    openGraph: {
        title: selectionPage.title,
        description: selectionPage.description,
        url,
        type: "article",
        locale: "tr_TR",
        siteName: "ACKLOG SIEM",
        publishedTime: dates.published,
        modifiedTime: dates.modified,
    },
};

const publisher = {
    "@type": "Organization",
    name: "BTPROSES Bilgi Teknolojileri",
    url: "https://logsiem.com",
    logo: { "@type": "ImageObject", url: "https://logsiem.com/logo.png" },
};

const schemas = [
    {
        "@context": "https://schema.org",
        "@type": "Article",
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        headline: selectionPage.title,
        description: selectionPage.description,
        inLanguage: "tr",
        author: publisher,
        publisher,
        datePublished: dates.published,
        dateModified: dates.modified,
        about: ["Yerli SIEM", "SIEM karşılaştırması", "SIEM seçimi", "TRTEST SIEM belgesi"],
        citation: [SOURCES.trtest, SOURCES.law7545, SOURCES.law4734, SOURCES.kvkk, SOURCES.guide],
    },
    {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Türkiye’de geliştirilen SIEM ürünleri (alfabetik)",
        itemListOrder: "https://schema.org/ItemListUnordered",
        numberOfItems: domesticProducts.length,
        itemListElement: domesticProducts.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: p.href })),
    },
    {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: selectionFaqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
    },
    {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Ana sayfa", item: "https://logsiem.com" },
            { "@type": "ListItem", position: 2, name: "Çözümler", item: "https://logsiem.com/cozumler" },
            { "@type": "ListItem", position: 3, name: "Yerli SIEM yazılımları", item: url },
        ],
    },
];

const toc = [
    ["yerli", "Yerli SIEM’ler"],
    ["belgeler", "TRTEST ve öbür belgeler"],
    ["yabanci", "Yabancı SIEM’ler"],
    ["hangisi", "Yerli mi, yabancı mı?"],
    ["sorular", "Sorulacak 7 soru"],
    ["teklif", "Teklif maddeleriniz"],
    ["maliyet", "3 yıllık maliyet"],
    ["deneme", "Deneme kurulumu"],
    ["acklog", "ACKLOG kime uygun?"],
    ["sss", "Sık sorulanlar"],
] as const;

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
    return (
        <section id={id} className="scroll-mt-28 border-t border-slate-800 pt-10">
            <h2 className="mb-4 text-2xl font-bold tracking-tight text-white md:text-3xl">{title}</h2>
            <div className="space-y-4 text-base leading-relaxed text-slate-300 md:text-lg">{children}</div>
        </section>
    );
}

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
    return (
        <div className="overflow-x-auto rounded-xl border border-slate-800" tabIndex={0} role="region" aria-label={head.join(", ")}>
            <table className="w-full min-w-[640px] border-collapse text-left text-base">
                <thead>
                    <tr className="bg-slate-900 text-sm text-slate-300">
                        {head.map((h) => (<th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, i) => (
                        <tr key={i} className="border-t border-slate-800 align-top">
                            {row.map((cell, j) =>
                                j === 0
                                    ? (<th key={j} scope="row" className="px-4 py-3 font-semibold text-white">{cell}</th>)
                                    : (<td key={j} className="px-4 py-3 text-slate-300">{cell}</td>),
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

const linkClass = "text-blue-400 underline underline-offset-4 hover:text-blue-300";
const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{children}</a>
);
const Int = ({ href, children }: { href: string; children: ReactNode }) => (
    <Link href={href} className={linkClass}>{children}</Link>
);

export default function DomesticSiemComparisonPage() {
    return (
        <div className="min-h-screen bg-slate-950 pt-24 text-slate-100">
            {schemas.map((schema) => (
                <script key={schema["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            ))}

            <div className="container mx-auto max-w-6xl px-4 py-12">
                <header className="max-w-4xl">
                    <h1 className="text-4xl font-black leading-tight tracking-tight text-white md:text-5xl">
                        Yerli SIEM yazılımları: karşılaştırma ve seçim rehberi
                    </h1>
                    <div className="mt-6 space-y-3 text-lg leading-relaxed text-slate-200">
                        <p>
                            Türkiye’de geliştirilen başlıca sekiz SIEM var: ACKLOG, CSIEM (CryptoSIM), Infraskope, LogAlarm, Logsign,
                            OrianaSIEM, PONIVA XDR ve scopSOC. Infraskope, LogAlarm, Logsign ve OrianaSIEM’in{" "}
                            <strong className="text-white">geçerli TRTEST SIEM belgesi</strong> var.
                        </p>
                        <p>
                            Herkes için “en iyi” bir ürün yok. Seçimi üç şey belirler: logların nerede duracağı, sistemi kimin işleteceği ve{" "}
                            <strong className="text-white">üç yıllık toplam maliyet</strong>.
                        </p>
                    </div>
                    <div className="mt-7 flex flex-wrap gap-3">
                        <a href="#yerli" className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700">Ürünleri karşılaştırın</a>
                        <a href="#tablo" className="rounded-lg border border-slate-700 px-5 py-3 font-semibold text-slate-200 hover:border-slate-500">Excel puan tablosunu alın</a>
                    </div>
                    <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-400">
                        Bu sayfayı ACKLOG çözüm ortağı BT Proses hazırladı. Bu yüzden ürünlere puan vermedik ve sıralama yapmadık. Bilgileri{" "}
                        {checkedAt} tarihinde üreticilerin sayfalarından ve resmî kayıtlardan aldık.
                    </p>
                </header>

                <div className="mt-14 grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)]">
                    <nav aria-label="Bu sayfada" className="hidden lg:block">
                        <div className="sticky top-28">
                            <p className="mb-3 text-sm font-semibold text-slate-200">Bu sayfada</p>
                            <ul className="space-y-2 text-sm">
                                {toc.map(([id, label]) => (
                                    <li key={id}><a href={`#${id}`} className="text-slate-400 hover:text-white">{label}</a></li>
                                ))}
                            </ul>
                        </div>
                    </nav>

                    <main className="min-w-0 space-y-14">
                        <Section id="yerli" title="Yerli SIEM ürünleri">
                            <p>Liste alfabetiktir. Kapsam sütunu, üreticinin kendi sayfasında anlattığının özetidir.</p>
                            <Table
                                head={["Ürün", "Geliştiren", "Kapsamı", "Nereye kurulur?"]}
                                rows={domesticProducts.map((p) => [<Ext key="n" href={p.href}>{p.name}</Ext>, p.maker, p.scope, p.deploy])}
                            />
                            <p>
                                Bu ürünlerin sitelerinde liste fiyatı bulamadık. Lisans modelini açıkça yazan iki ürün gördük: Logsign sınırsız kapasiteli
                                abonelikten, PONIVA XDR cihaza özel lisanstan söz ediyor.
                            </p>
                            <h3 className="pt-2 text-xl font-semibold text-white">SIEM sanılan yerli log ürünleri</h3>
                            <p>
                                FortiLogger FortiGate’in, SonLogger SonicWall’un loglarını toplar, raporlar ve 5651 için imzalar. Berqnet bir güvenlik
                                duvarıdır, Labris LOG ağ trafiğinin kaydını tutar. Hepsi yerli, ama farklı sistemlerdeki olayları ilişkilendirip alarm üretmek
                                için tasarlanmış SIEM’ler değil. Farkı{" "}
                                <Int href="/wiki/siem-vs-log-yonetimi">SIEM ve log yönetimi karşılaştırmasında</Int> anlattık.
                            </p>
                            <p>
                                Eksik ya da yanlış bir bilgi görürseniz{" "}
                                <a href="mailto:info@logsiem.com" className={linkClass}>info@logsiem.com</a> adresine yazın, kaynağına bakıp düzeltelim.
                            </p>
                        </Section>

                        <Section id="belgeler" title="TRTEST ve öbür belgeler neyi gösterir?">
                            <p>
                                <Ext href={SOURCES.trtest}>TRTEST’in açık listesinde</Ext> {checkedAt} tarihinde dört geçerli SIEM belgesi vardı:
                            </p>
                            <Table
                                head={["Ürün ve sürüm", "Belge no", "Seviye", "Geçerlilik"]}
                                rows={trtestRows.map((r) => [
                                    r.product,
                                    <Ext key="b" href={`https://tr-test.com.tr/Home/CertificateDetail/${r.id}`}>{r.no}</Ext>,
                                    r.level,
                                    <span key="v" className="whitespace-nowrap">{r.valid}</span>,
                                ])}
                            />
                            <p>
                                ACKLOG bu tarihte açık listede görünmüyordu. Seviyeleri belgede yazdığı gibi aktardık; hangi özelliklerin
                                denendiğini üreticiden belgenin ekiyle birlikte isteyin.
                            </p>
                            <p>Teklifte üç ayrı belgeden söz edilir. Biri öbürünün yerine geçmez:</p>
                            <Table
                                head={["Belge", "Kim verir?", "Neyi gösterir?", "Ne sormalı?"]}
                                rows={documentRows.map((r) => [r.doc, r.issuer, r.shows, r.ask])}
                            />
                        </Section>

                        <Section id="yabanci" title="Yabancı SIEM’ler: Türkiye’den alırken bilinecekler">
                            <p>
                                Bu tablo da alfabetiktir. En çok karşılaşacağınız sürpriz lisans aşımında ve verinin yerinde çıkar.
                            </p>
                            <Table
                                head={["Ürün", "Nereye kurulur?", "Neye göre ücretlenir?", "Bilmeniz gereken"]}
                                rows={foreignProducts.map((p) => [
                                    p.name,
                                    p.deploy,
                                    p.pricing,
                                    <span key="n">{p.note} <Ext href={p.href}>{p.linkText}</Ext></span>,
                                ])}
                            />
                            <p>
                                ACKLOG’un yabancı ürünlerle ayrı ayrı karşılaştırmaları:{" "}
                                <Int href="/karsilastirma/splunk-vs-acklog">Splunk</Int>, <Int href="/karsilastirma/qradar-vs-acklog">QRadar</Int>,{" "}
                                <Int href="/karsilastirma/sentinel-vs-acklog">Sentinel</Int>, <Int href="/karsilastirma/elastic-siem-vs-acklog">Elastic</Int> ve{" "}
                                <Int href="/karsilastirma/wazuh-vs-acklog">Wazuh</Int>. Bunlar ACKLOG tarafının anlatımıdır.
                            </p>
                        </Section>

                        <Section id="hangisi" title="Yerli mi, yabancı mı?">
                            <p>
                                Cevap markadan çok durumunuza bağlı. İlk iki satır mevzuattan geliyor, kalanı bizim değerlendirmemiz.
                            </p>
                            <Table
                                head={["Durumunuz", "Öne çıkan", "Neden?"]}
                                rows={situationRows.map((r) => [r.situation, r.pick, r.why])}
                            />
                            <p>
                                Kritik altyapıysanız hangi log maddelerinin geldiğini{" "}
                                <Int href={REGULATION_PATH}>Siber Dayanıklılık Yönetmeliği sayfasında</Int> madde madde yazdık. Yönetmelik{" "}
                                {checkedAt} itibarıyla hâlâ taslak.
                            </p>
                        </Section>

                        <Section id="sorular" title="Teklif alırken sorulacak 7 soru">
                            <p>Bu soruları her üreticiye aynı sırayla sorun ve yanıtları yazılı alın.</p>
                            <ol className="space-y-6">
                                {questions.map((q, i) => (
                                    <li key={q.title} className="flex gap-4">
                                        <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-800 font-semibold text-white">{i + 1}</span>
                                        <div className="space-y-1">
                                            <h3 className="font-semibold text-white">{q.title}</h3>
                                            <p className="text-slate-200">{q.ask}</p>
                                            <p>
                                                {q.why}{q.link && (<>{" "}<Int href={q.link.href}>{q.link.text}</Int></>)}
                                            </p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </Section>

                        <Section id="teklif" title="Size özel teklif maddeleri">
                            <p>Sizin için geçerli olanları işaretleyin, teklif isterken yazacağınız maddeler çıksın.</p>
                            <OfferBuilder />
                        </Section>

                        <Section id="maliyet" title="Teklifleri üç yıllık toplamla karşılaştırın">
                            <p>
                                İlk yılın lisansı ucuz görünen teklif, üçüncü yılın sonunda pahalı çıkabilir. Her teklif için şu altı kalemi doldurun:
                            </p>
                            <Table head={["Kalem", "Ne yazılmalı?"]} rows={costRows.map((r) => [r.item, r.ask])} />
                            <p>
                                Hepsine aynı günlük log miktarını, aynı saklama süresini ve aynı kaynak listesini verin. Excel tablosunda bu hesap
                                hazır: rakamları yazınca üç teklifin toplamı yan yana çıkar.
                            </p>
                        </Section>

                        <Section id="deneme" title="Deneme kurulumunda yapılacak 6 test">
                            <p>
                                Karar vermeden önce iki ürünü en az iki hafta kendi loglarınızla çalıştırın.{" "}
                                <Ext href={SOURCES.guide}>Kanada Siber Güvenlik Merkezinin SIEM kılavuzu</Ext> da önce kullanım senaryolarını
                                belirlemeyi ve satın almadan önce deneme kurulumu yapmayı öneriyor.
                            </p>
                            <ol className="grid gap-4 sm:grid-cols-2">
                                {trialSteps.map((s, i) => (
                                    <li key={s.title} className="rounded-xl border border-slate-800 p-5">
                                        <h3 className="mb-1 font-semibold text-white">{i + 1}. {s.title}</h3>
                                        <p className="text-base">{s.text}</p>
                                    </li>
                                ))}
                            </ol>
                        </Section>

                        <Section id="acklog" title="ACKLOG kime uygun, kime değil?">
                            <div className="grid gap-6 md:grid-cols-2">
                                <div>
                                    <h3 className="mb-2 font-semibold text-green-400">Denemeye değer</h3>
                                    <ul className="list-disc space-y-2 pl-5 text-base">
                                        {fitYes.map((t) => (<li key={t}>{t}</li>))}
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="mb-2 font-semibold text-amber-300">Başka ürüne bakın</h3>
                                    <ul className="list-disc space-y-2 pl-5 text-base">
                                        {fitNo.map((t) => (<li key={t}>{t}</li>))}
                                    </ul>
                                </div>
                            </div>
                            <p>
                                ACKLOG’u satın almadan önce ücretsiz demo lisansıyla kendi ortamınızda deneyebilirsiniz. Yukarıdaki altı testi birlikte
                                yapmak için <Int href="/demo-talep">demo isteyin</Int>. Özelliklerin ayrıntısı{" "}
                                <Int href="/wiki/yerli-siem-karsilastirmasi-ve-acklog-farki">ACKLOG farkı</Int> ve <Int href="/mcp">ACKLOG MCP</Int> sayfalarında.
                            </p>
                        </Section>

                        <Section id="sss" title="Sık sorulan sorular">
                            <div className="divide-y divide-slate-800">
                                {selectionFaqs.map((f) => (
                                    <div key={f.question} className="py-5 first:pt-0">
                                        <h3 className="mb-2 text-lg font-semibold text-white">{f.question}</h3>
                                        <p>{f.answer}</p>
                                    </div>
                                ))}
                            </div>
                        </Section>

                        <section className="border-t border-slate-800 pt-10 text-base text-slate-400">
                            <h2 className="mb-3 text-lg font-semibold text-white">Kaynaklar</h2>
                            <ul className="list-disc space-y-2 pl-6">
                                <li><Ext href={SOURCES.trtest}>TRTEST belge listesi</Ext></li>
                                <li><Ext href={SOURCES.law7545}>7545 sayılı Siber Güvenlik Kanunu (PDF)</Ext>, md. 4 ve 7</li>
                                <li><Ext href={SOURCES.law4734}>4734 sayılı Kamu İhale Kanunu</Ext>, md. 63</li>
                                <li><Ext href={SOURCES.kvkk}>Yurt dışına veri aktarımı</Ext>, Kişisel Verileri Koruma Kurumu</li>
                                <li>
                                    Bulut bölgeleri: <Ext href={SOURCES.sentinelRegions}>Microsoft Sentinel</Ext>, <Ext href={SOURCES.secopsRegions}>Google Security Operations</Ext>,{" "}
                                    <Ext href={SOURCES.elasticRegions}>Elastic Cloud</Ext>, <Ext href={SOURCES.wazuhCloud}>Wazuh Cloud</Ext>
                                </li>
                                <li>
                                    QRadar: <Ext href={SOURCES.qradarSaas}>bulut ürünlerinin kapanış tarihleri</Ext> (Palo Alto Networks), <Ext href={SOURCES.qradar76}>7.6 yaşam döngüsü</Ext> (IBM)
                                </li>
                                <li><Ext href={SOURCES.sentinelPortal}>Microsoft Sentinel’in Defender portalına taşınması</Ext></li>
                                <li>
                                    Lisans kuralları: <Ext href={SOURCES.splunkLicense}>Splunk</Ext>, <Ext href={SOURCES.fortisiemLicense}>FortiSIEM</Ext>, <Ext href={SOURCES.eventlog}>EventLog Analyzer</Ext>
                                </li>
                            </ul>
                            <p className="mt-5">
                                Ürün adları sahiplerinin markalarıdır. Bilgiler {checkedAt} tarihlidir; satın almadan önce üreticiden doğrulayın. Bu sayfa
                                hukuki görüş değildir. Hazırlayan: BT Proses.
                            </p>
                        </section>
                    </main>
                </div>
            </div>
            <Footer />
        </div>
    );
}
