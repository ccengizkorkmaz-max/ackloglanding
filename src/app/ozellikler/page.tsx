import { Metadata } from "next";
import { FeaturesClient } from "./features-client";

export const metadata: Metadata = {
    title: "ACKLOG Özellikleri | MCP Doğal Dil Analizi, SIEM, UEBA ve IT Operasyon Asistanı",
    description: "ACKLOG teknik yetenekleri: Doğrudan MCP (Model Context Protocol) desteği ile konuşur gibi log sorgulama, IT operasyon analitiği (sistem hataları, konfig eksikleri, yedeklemeler, performans), MITRE tehdit algılama, UEBA ve SOAR.",
    keywords: [
        "ACKLOG MCP",
        "SIEM özellikleri",
        "doğal dille log sorgulama",
        "IT operasyon asistanı",
        "UEBA nedir",
        "SOAR platformu",
        "MITRE ATT&CK korelasyon",
        "log yönetimi teknik özellikler",
        "KVKK raporlama araçları"
    ],
    alternates: {
        canonical: "/ozellikler",
    },
    openGraph: {
        title: "ACKLOG MCP, SIEM & IT Operasyon Yetenekleri",
        description: "MCP ile karmaşık sorgular yazmadan güvenlik ve IT operasyon loglarından anında derin analitik bilgi alın.",
        url: "https://logsiem.com/ozellikler",
        type: "website",
    }
};

export default function FeaturesPage() {
    return <FeaturesClient />;
}
