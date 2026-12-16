import type { Metadata } from "next";

// The page itself is a client component, so its title and description live here.
export const metadata: Metadata = {
    title: "KVKK Teknik Tedbirler Kontrol Listesi (Log ve SIEM)",
    description: "KVKK'nın teknik tedbirler rehberindeki log, erişim ve bilgi güvenliği maddelerini tek tek işaretleyin; eksiklerinizi görün. Ücretsiz kontrol listesi.",
    alternates: { canonical: "/araclar/kvkk-checklist" },
    openGraph: {
        title: "KVKK Teknik Tedbirler Kontrol Listesi (Log ve SIEM)",
        description: "KVKK'nın teknik tedbirler rehberindeki log, erişim ve bilgi güvenliği maddelerini tek tek işaretleyin; eksiklerinizi görün. Ücretsiz kontrol listesi.",
        url: "https://logsiem.com/araclar/kvkk-checklist",
        type: "website",
        locale: "tr_TR",
        siteName: "ACKLOG SIEM",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
