import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { resolvePageDates } from "@/lib/page-dates";
import {
    REGULATION_PATH,
    SOURCES,
    compare5651,
    criticalSectors,
    groupRows,
    logRequirements,
    monitoringMap,
    penalties,
    productMap,
    regulationFaqs,
    regulationPage,
    regulationStatus,
    reportingSteps,
    specClauses,
    steps,
} from "@/data/siber-dayaniklilik";
import { Readiness } from "./readiness";

const url = `https://logsiem.com${REGULATION_PATH}`;
const dates = resolvePageDates(regulationPage, regulationPage.publishedAt);

export const metadata: Metadata = {
    title: regulationPage.title,
    description: regulationPage.description,
    alternates: { canonical: url },
    openGraph: {
        title: regulationPage.title,
        description: regulationPage.description,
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
        headline: regulationPage.title,
        description: regulationPage.description,
        inLanguage: "tr",
        author: publisher,
        publisher,
        datePublished: dates.published,
        dateModified: dates.modified,
        about: ["Siber Dayanıklılık Yönetmeliği", "7545 sayılı Siber Güvenlik Kanunu", "Log yönetimi", "SIEM"],
        citation: [SOURCES.draft, SOURCES.law, SOURCES.sectors],
    },
    {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: regulationFaqs.map((f) => ({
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
            { "@type": "ListItem", position: 3, name: "Siber Dayanıklılık Yönetmeliği", item: url },
        ],
    },
];

const toc = [
    ["kapsam", "Sizi kapsıyor mu?"],
    ["loglar", "Loglar için istenenler"],
    ["5651", "5651 yeter mi?"],
    ["siem", "SIEM zorunlu mu?"],
    ["bildirim", "12 saatte bildirim"],
    ["yerli", "Yerli ürün ve veri yeri"],
    ["ceza", "Cezalar"],
    ["hazirlik", "Şimdiden 6 adım"],
    ["kontrol-listesi", "Kontrol listesi"],
    ["sartname-maddeleri", "Şartname maddeleri"],
    ["acklog", "ACKLOG neyi karşılar?"],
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

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue-400 underline underline-offset-4 hover:text-blue-300">{children}</a>
);
const Int = ({ href, children }: { href: string; children: ReactNode }) => (
    <Link href={href} className="text-blue-400 underline underline-offset-4 hover:text-blue-300">{children}</Link>
);

export default function CyberResilienceRegulationPage() {
    return (
        <div className="min-h-screen bg-slate-950 pt-24 text-slate-100">
            {schemas.map((schema) => (
                <script key={schema["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            ))}

            <div className="container mx-auto max-w-6xl px-4 py-12">
                <header className="max-w-4xl">
                    <p className="mb-5 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-sm text-amber-200">
                        <strong>{regulationStatus.label}</strong>
                        <span>Son kontrol: {regulationStatus.checkedAt}</span>
                    </p>
                    <h1 className="text-4xl font-black leading-tight tracking-tight text-white md:text-5xl">
                        Siber Dayanıklılık Yönetmeliği: log ve SIEM yükümlülükleri
                    </h1>
                    <div className="mt-6 space-y-3 text-lg leading-relaxed text-slate-200">
                        <p>
                            Taslağa göre kamu kurumları, siber olay müdahale ekibi (SOME) kurması istenen kuruluşlar ve kritik altyapılar
                            loglarını <strong className="text-white">en az 2 yıl</strong>, değişikliğe karşı korunmuş biçimde saklayacak. Siber olayları{" "}
                            <strong className="text-white">12 saat içinde</strong> bildirecek.
                        </p>
                        <p>
                            Taslakta “SIEM” kelimesi geçmez. Ama kritik altyapılardan istenen merkezi log toplama, olay ilişkilendirme ve
                            alarm, tam olarak bir SIEM’in işidir.
                        </p>
                    </div>
                    <div className="mt-7 flex flex-wrap gap-3">
                        <a href="#kontrol-listesi" className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700">Hazır mıyız? Listeyi açın</a>
                        <a href="#sartname" className="rounded-lg border border-slate-700 px-5 py-3 font-semibold text-slate-200 hover:border-slate-500">Şartname taslağını alın</a>
                    </div>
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
                        <Section id="kapsam" title="Yönetmelik sizi kapsıyor mu?">
                            <p>
                                Taslak herkesi kapsar, ama yükümlülükler kademelidir. Log saklama maddesi ikinci gruptan başlar.
                            </p>
                            <Table
                                head={["Grup", "Kimler?", "Log ve bildirim yükümlülüğü", "Ne zaman başlar?"]}
                                rows={groupRows.map((r) => [r.group, r.who, r.logs, r.when])}
                            />
                            <h3 className="pt-2 text-xl font-semibold text-white">Kritik altyapı sektörleri</h3>
                            <p>
                                Siber Güvenlik Kurulu 5 Mayıs 2026’da <Ext href={SOURCES.sectors}>15 sektör belirledi</Ext>:{" "}
                                {criticalSectors.join(", ")}.
                            </p>
                            <p>
                                Bu sektörlerde olmak tek başına kritik altyapı sayılmak demek değildir. Kuruluşları Başkanlık belirler. Ölçütler
                                arasında hizmet kesilirse etkilenecek kişi sayısı, hizmetin başka yerden karşılanıp karşılanamayacağı ve olası
                                ekonomik zarar var (md. 6).
                            </p>
                        </Section>

                        <Section id="loglar" title="Loglar için ne isteniyor?">
                            <p>
                                Asıl madde 42. madde: “Log kaydı yönetimi”. Saat ayarı ve sistem odası girişleri başka maddelerde, ama aynı
                                düzenin parçası.
                            </p>
                            <Table
                                head={["Konu", "Taslak ne diyor?", "Uygulamada ne demek?", "Madde"]}
                                rows={logRequirements.map((r) => [r.topic, r.rule, r.practice, <span key="m" className="whitespace-nowrap">{r.article}</span>])}
                            />
                            <p>
                                Disk ihtiyacını <Int href="/araclar/log-retention-hesaplayici">log saklama hesaplayıcısıyla</Int> çıkarabilirsiniz.
                            </p>
                        </Section>

                        <Section id="5651" title="5651 için log tutuyorsanız yeter mi?">
                            <p>
                                Yetmez. 5651 kaydı kimin internete hangi adresten çıktığını gösterir. Taslak, kendi sistemlerinizin içinde ne
                                yapıldığını da sorar.
                            </p>
                            <Table
                                head={["", "5651", "Siber Dayanıklılık Yönetmeliği"]}
                                rows={compare5651.map((r) => [r.topic, r.old, r.next])}
                            />
                            <p>
                                5651 tarafının ayrıntısı: <Int href="/wiki/5651-uyumlu-firewall-loglama">firewall loglama ayarları</Int> ve{" "}
                                <Int href="/wiki/5651-sayili-kanun-log-tutma-suresi">2 yıl kuralı</Int>.
                            </p>
                        </Section>

                        <Section id="siem" title="SIEM zorunlu mu?">
                            <p>
                                <strong className="text-white">Kritik altyapılar için fiilen evet.</strong> Taslak ürün adı vermez, iş tanımı
                                verir. “Kesintisiz izleme” başlıklı 62. maddenin istedikleri şu ürünlere karşılık geliyor:
                            </p>
                            <Table
                                head={["Taslağın istediği", "Bu işi yapan ürün", "Madde"]}
                                rows={monitoringMap.map((r) => [r.rule, r.product, r.article])}
                            />
                            <p>
                                <strong className="text-white">Kamu kurumları ve diğer SOME yükümlüleri için açık bir zorunluluk yok.</strong>{" "}
                                Bizim değerlendirmemiz şu: birkaç sunucudan fazlası varsa 12 saat içinde “kim, nereden girdi, neye dokundu?”
                                sorusunu yanıtlamak için logları tek yerde toplamak gerekir. Farkı{" "}
                                <Int href="/wiki/siem-vs-log-yonetimi">SIEM ve log yönetimi karşılaştırmasında</Int> anlattık.
                            </p>
                        </Section>

                        <Section id="bildirim" title="12 saat, 72 saat, 1 ay: bildirimde ne istenecek?">
                            <p>Süreler olayın tespit edildiği anda başlar. Ayrıntılı rapor için bir ay, ilk bildirimden sayılır.</p>
                            <Table
                                head={["Süre", "Bildirimin içeriği", "Loglardan çıkması gereken", "Madde"]}
                                rows={reportingSteps.map((r) => [r.time, r.what, r.logs, <span key="m" className="whitespace-nowrap">{r.article}</span>])}
                            />
                            <p>
                                Seviye 1 ve 2 olaylar sektörel SOME’ye, seviye 3, 4 ve 5 olaylar hem sektörel SOME’ye hem Başkanlığa bildirilir.
                                Sektörünüzde SOME yoksa bildirim doğrudan Başkanlığa yapılır.
                            </p>
                            <p>
                                Olayda kişisel veri etkilendiyse KVKK’ya 72 saat içinde yapılan ihlal bildirimi ayrıca sürer. İki bildirimi tek bir
                                olay planında birleştirin.
                            </p>
                        </Section>

                        <Section id="yerli" title="Yerli ürün, verinin yeri ve yapay zekâ">
                            <ul className="list-disc space-y-3 pl-6">
                                <li>
                                    <strong className="text-white">Yerli ürün önceliği (md. 28/3):</strong> SOME yükümlüleri siber güvenlik için öncelikle
                                    yerli ve milli ürün kullanacak. Taslak bunun hangi belgeyle kanıtlanacağını yazmıyor.
                                </li>
                                <li>
                                    <strong className="text-white">Verinin yeri (md. 58):</strong> Kritik altyapıların logları, yedekleri ve güvenlik
                                    operasyon merkezi Türkiye’de olacak. Kanunun veya Başkanlığın tanıdığı istisnalar dışında sınır
                                    ötesi bulut kullanılamayacak.
                                </li>
                                <li>
                                    <strong className="text-white">Yapay zekâ (md. 61):</strong> Kritik altyapılar kamuya açık yapay zekâ modellerine veri
                                    aktaramayacak. Kendi modellerinde de logları ancak maskeleyerek kullanabilecek.
                                </li>
                            </ul>
                            <p>
                                Yürürlükteki kanun da kamu kurumlarının ve kritik altyapıların siber güvenlik ürünlerini Başkanlığın yetkilendirip
                                belgelendirdiği üreticilerden almasını ister (7545 md. 7/1-c). Teklif alırken üreticiye bu belgenin durumunu sorun.
                            </p>
                        </Section>

                        <Section id="ceza" title="Uymamanın cezası ne?">
                            <p>
                                Taslak kendi cezasını yazmaz, <Ext href={SOURCES.law}>7545 sayılı Siber Güvenlik Kanunu</Ext>’na gönderme yapar
                                (md. 74). Kanun Mart 2025’ten beri yürürlükte.
                            </p>
                            <Table
                                head={["Fiil", "Ceza", "Kanun"]}
                                rows={penalties.map((r) => [r.act, r.result, <span key="m" className="whitespace-nowrap">{r.law}</span>])}
                            />
                            <p>
                                Tablodaki tutarlar kanun metnindeki tutarlardır. Bu tür idari para cezaları her yıl yeniden değerleme oranında artar.
                            </p>
                        </Section>

                        <Section id="hazirlik" title="Yayımlanmadan yapabileceğiniz 6 iş">
                            <ol className="space-y-4">
                                {steps.map((s, i) => (
                                    <li key={s.title} className="flex gap-4">
                                        <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-800 font-semibold text-white">{i + 1}</span>
                                        <div>
                                            <h3 className="font-semibold text-white">{s.title}</h3>
                                            <p>{s.text}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </Section>

                        <Section id="kontrol-listesi" title="Kontrol listesi: ne kadar hazırsınız?">
                            <p>Yaptıklarınızı işaretleyin. Boş kalanlar iş listenizdir.</p>
                            <Readiness />
                        </Section>

                        <Section id="sartname-maddeleri" title="Teknik şartnameye yazabileceğiniz maddeler">
                            <p>
                                Aşağıdaki maddeler markadan bağımsızdır ve taslağın hangi maddesine dayandığı yanında yazar. Kendi hacminizi ve
                                süre beklentilerinizi ekleyin.
                            </p>
                            <ol className="list-decimal space-y-2 pl-6">
                                {specClauses.map((c) => (
                                    <li key={c.text}>{c.text} <span className="text-slate-400">({c.basis})</span></li>
                                ))}
                            </ol>
                            <p>
                                Kapasite, kurulum, eğitim ve kabul testi maddeleriyle birlikte tamamı{" "}
                                <a href="#sartname" className="text-blue-400 underline underline-offset-4 hover:text-blue-300">Word dosyasında</a>.
                            </p>
                        </Section>

                        <Section id="acklog" title="ACKLOG bu maddelerin hangilerini karşılar?">
                            <p>
                                ACKLOG yerli bir SIEM ve log yönetimi ürünüdür ve TRTEST belgesi vardır. Yönetmeliğin log ve izleme maddelerini
                                karşılar, hepsini değil:
                            </p>
                            <Table
                                head={["İhtiyaç", "ACKLOG", "Nasıl?", "Madde"]}
                                rows={productMap.map((r) => [
                                    r.need,
                                    r.status === "var"
                                        ? <span key="s" className="font-semibold text-green-400">Karşılar</span>
                                        : <span key="s" className="font-semibold text-amber-300">Karşılamaz</span>,
                                    r.answer,
                                    <span key="m" className="whitespace-nowrap">{r.article}</span>,
                                ])}
                            />
                            <p>
                                <Int href="/mcp">ACKLOG MCP</Int> ile loglarınızı bir yapay zekâ asistanına sorabilirsiniz. Bu bağlantı isteğe bağlıdır.
                                Kritik altyapı kapsamındaysanız kamuya açık bir modele bağlamayın.
                            </p>
                        </Section>

                        <Section id="sss" title="Sık sorulan sorular">
                            <div className="divide-y divide-slate-800">
                                {regulationFaqs.map((f) => (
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
                                <li><Ext href={SOURCES.draft}>Siber Dayanıklılık Yönetmeliği Taslağı, tam metin (PDF)</Ext>, Siber Güvenlik Başkanlığı</li>
                                <li><Ext href={SOURCES.announcement}>Taslağın görüşe açılma duyurusu</Ext>, Siber Güvenlik Başkanlığı, 18 Kasım 2026</li>
                                <li><Ext href={SOURCES.law}>7545 sayılı Siber Güvenlik Kanunu, güncel metin (PDF)</Ext>, Mevzuat Bilgi Sistemi</li>
                                <li><Ext href={SOURCES.sectors}>Siber Güvenlik Kurulu toplantısı duyurusu</Ext>, Siber Güvenlik Başkanlığı, 5 Mayıs 2026; <Ext href={SOURCES.sectorsAnalysis}>sektör listesi</Ext>, Doç. Dr. Mehmet Bedii Kaya</li>
                            </ul>
                            <p className="mt-5">
                                Madde numaraları taslak metne aittir ve nihai metinde değişebilir. Bu sayfa hukuki görüş değildir. Hazırlayan: BT Proses.
                            </p>
                        </section>
                    </main>
                </div>
            </div>
            <Footer />
        </div>
    );
}
