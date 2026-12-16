import type { Metadata } from "next";

// The page itself is a client component, so its title and description live here.
export const metadata: Metadata = {
    title: "MTTD ve MTTR Hesaplayıcı: Siber Olgunluk Seviyeniz",
    description: "Tehdidi fark etme (MTTD) ve müdahale (MTTR) sürelerinizi girin; kurumunuzun siber olgunluk seviyesini ücretsiz olarak görün.",
    alternates: { canonical: "/araclar/mttd-mttr-hesaplayici" },
    openGraph: {
        title: "MTTD ve MTTR Hesaplayıcı: Siber Olgunluk Seviyeniz",
        description: "Tehdidi fark etme (MTTD) ve müdahale (MTTR) sürelerinizi girin; kurumunuzun siber olgunluk seviyesini ücretsiz olarak görün.",
        url: "https://logsiem.com/araclar/mttd-mttr-hesaplayici",
        type: "website",
        locale: "tr_TR",
        siteName: "ACKLOG SIEM",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
