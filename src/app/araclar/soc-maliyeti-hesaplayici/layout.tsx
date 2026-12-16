import type { Metadata } from "next";

// The page itself is a client component, so its title and description live here.
export const metadata: Metadata = {
    title: "SOC Maliyeti Hesaplayıcı: 7/24 SOC Kurmanın Bedeli",
    description: "Analist sayısı, maaş ve lisans giderlerine göre kurum içinde 7/24 SOC işletmenin yıllık maliyetini hesaplayın; ACKLOG + MSSP modeliyle karşılaştırın.",
    alternates: { canonical: "/araclar/soc-maliyeti-hesaplayici" },
    openGraph: {
        title: "SOC Maliyeti Hesaplayıcı: 7/24 SOC Kurmanın Bedeli",
        description: "Analist sayısı, maaş ve lisans giderlerine göre kurum içinde 7/24 SOC işletmenin yıllık maliyetini hesaplayın; ACKLOG + MSSP modeliyle karşılaştırın.",
        url: "https://logsiem.com/araclar/soc-maliyeti-hesaplayici",
        type: "website",
        locale: "tr_TR",
        siteName: "ACKLOG SIEM",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
