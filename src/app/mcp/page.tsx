import { Metadata } from "next";
import { McpClient } from "./mcp-client";

export const metadata: Metadata = {
    title: "ACKLOG MCP (Model Context Protocol) | Konuşur Gibi Log Analizi & IT Operasyon Asistanı",
    description:
        "ACKLOG MCP desteği ile karmaşık sorgular yazmadan doğal dilde sorular sorarak derin analitik bilgiler alın. Güvenlik loglarının yanında sistem hataları, konfigürasyon eksikleri, yedeklemeler ve performans değerlerini saniyeler içinde sorgulayın.",
    keywords: [
        "ACKLOG MCP",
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

export default function McpPage() {
    return <McpClient />;
}
