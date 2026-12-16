import type { Metadata } from "next";

// The page itself is a client component, so its title and description live here.
export const metadata: Metadata = {
    title: "Log Saklama Süresi ve Disk Hesaplayıcı (5651, KVKK)",
    description: "5651, KVKK ve PCI DSS'e göre logları ne kadar saklamanız gerektiğini öğrenin; günlük log hacminize göre gereken disk alanını ücretsiz hesaplayın.",
    alternates: { canonical: "/araclar/log-retention-hesaplayici" },
    openGraph: {
        title: "Log Saklama Süresi ve Disk Hesaplayıcı (5651, KVKK)",
        description: "5651, KVKK ve PCI DSS'e göre logları ne kadar saklamanız gerektiğini öğrenin; günlük log hacminize göre gereken disk alanını ücretsiz hesaplayın.",
        url: "https://logsiem.com/araclar/log-retention-hesaplayici",
        type: "website",
        locale: "tr_TR",
        siteName: "ACKLOG SIEM",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
