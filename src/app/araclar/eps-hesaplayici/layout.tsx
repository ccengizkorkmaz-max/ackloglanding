import type { Metadata } from "next";

// The page itself is a client component, so its title and description live here.
export const metadata: Metadata = {
    title: "EPS Hesaplayıcı: Saniyedeki Log Sayısını Hesaplayın",
    description: "Sunucu, firewall ve ağ cihazı sayınızı girin; saniyede oluşacak olay sayısını (EPS) ve günlük log hacmini tahmin edin, gereken donanımı görün.",
    alternates: { canonical: "/araclar/eps-hesaplayici" },
    openGraph: {
        title: "EPS Hesaplayıcı: Saniyedeki Log Sayısını Hesaplayın",
        description: "Sunucu, firewall ve ağ cihazı sayınızı girin; saniyede oluşacak olay sayısını (EPS) ve günlük log hacmini tahmin edin, gereken donanımı görün.",
        url: "https://logsiem.com/araclar/eps-hesaplayici",
        type: "website",
        locale: "tr_TR",
        siteName: "ACKLOG SIEM",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
