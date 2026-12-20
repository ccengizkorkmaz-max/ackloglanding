import { Metadata } from "next";
import { WithContext, FAQPage } from "schema-dts";
import { JsonLd } from "@/components/seo/json-ld";
import { McpClient } from "./mcp-client";
import { mcpFaqs } from "./faq";

export const metadata: Metadata = {
    title: "ACKLOG MCP: SIEM MCP Sunucusu ile Doğal Dille Log Analizi",
    description:
        "ACKLOG MCP sunucusuyla Claude gibi yapay zekâ asistanlarına loglarınızı Türkçe sorun: güvenlik, sistem hataları, yedekleme ve performans. Salt okunur erişim.",
    keywords: [
        "ACKLOG MCP",
        "SIEM MCP sunucusu",
        "MCP server SIEM",
        "Claude MCP log analizi",
        "SIEM MCP desteği",
        "Model Context Protocol SIEM",
        "doğal dille log analizi",
        "yapay zeka IT operasyon asistanı",
        "operasyonel log analizi",
        "sistem hatası kök neden tespiti",
        "yedekleme log kontrolü",
        "konfigürasyon eksikliği tespiti",
        "MTTR kısaltma",
    ],
    alternates: {
        canonical: "https://logsiem.com/mcp",
    },
    openGraph: {
        title: "ACKLOG MCP: Loglarınızla Konuşun, Güvenlik ve IT Operasyonlarını Hızlandırın",
        description:
            "Karmaşık sorgu dillerine son. ACKLOG MCP ile sistem hataları, konfigürasyon eksikleri, yedeklemeler, performans değerleri ve siber tehditler için konuşur gibi anında yanıt alın.",
        url: "https://logsiem.com/mcp",
        type: "website",
    },
};

const faqSchema: WithContext<FAQPage> = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: mcpFaqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
};

export default function McpPage() {
    return (
        <>
            <JsonLd data={faqSchema} />
            <McpClient />
        </>
    );
}
