import type { Metadata } from "next";

// The page itself is a client component, so its title and description live here.
export const metadata: Metadata = {
    title: "5651 Kontrol Listesi: Log Tutma Yükümlülüğü",
    description: "5651 erişim kayıtları için 7 temel kalemi kontrol edin: DHCP ve NAT kayıtları, hedef IP, iki yıl saklama, bütünlük değeri ve içerik filtresi.",
    alternates: { canonical: "/araclar/5651-checklist" },
    openGraph: {
        title: "5651 Kontrol Listesi: Log Tutma Yükümlülüğü",
        description: "5651 erişim kayıtları için 7 temel kalemi kontrol edin: DHCP ve NAT kayıtları, hedef IP, iki yıl saklama, bütünlük değeri ve içerik filtresi.",
        url: "https://logsiem.com/araclar/5651-checklist",
        type: "website",
        locale: "tr_TR",
        siteName: "ACKLOG SIEM",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
