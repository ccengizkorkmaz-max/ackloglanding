import type { Metadata } from "next";

// The page itself is a client component, so its title and description live here.
export const metadata: Metadata = {
    title: "SIEM ROI Hesaplayıcı: Yatırımın Geri Dönüşünü Hesaplayın",
    description: "Mevcut SIEM lisans ve altyapı maliyetinizi girin, ACKLOG'a geçişte yıllık ne kadar tasarruf edeceğinizi ücretsiz hesaplayın ve raporu PDF olarak alın.",
    alternates: { canonical: "/araclar/siem-roi-hesaplayici" },
    openGraph: {
        title: "SIEM ROI Hesaplayıcı: Yatırımın Geri Dönüşünü Hesaplayın",
        description: "Mevcut SIEM lisans ve altyapı maliyetinizi girin, ACKLOG'a geçişte yıllık ne kadar tasarruf edeceğinizi ücretsiz hesaplayın ve raporu PDF olarak alın.",
        url: "https://logsiem.com/araclar/siem-roi-hesaplayici",
        type: "website",
        locale: "tr_TR",
        siteName: "ACKLOG SIEM",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
