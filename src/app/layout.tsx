import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ACKLOG | MCP Destekli SIEM & IT Operasyon Asistanı",
    template: "%s"
  },
  description: "ACKLOG, doğrudan MCP (Model Context Protocol) desteği ile karmaşık sorgular yazmadan konuşur gibi derin log analizi sunan yeni nesil SIEM ve IT operasyon asistanı platformudur. Sistem hataları, konfigürasyon eksikleri, yedeklemeler, performans ve siber tehditlerde anında yanıt alın.",
  keywords: [
    "ACKLOG",
    "ACKLOG MCP",
    "Model Context Protocol SIEM",
    "doğal dille log analizi",
    "IT operasyon asistanı",
    "SIEM yazılımları",
    "IBM QRadar alternatif",
    "Logsign muadili",
    "SOC yönetim platformu",
    "operasyonel log analizi",
    "KVKK uyumlu log yönetimi",
    "5651 loglama çözümleri"
  ],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://logsiem.com",
    title: "ACKLOG: Loglarınızla Konuşun — MCP Destekli SIEM & IT Operasyon Asistanı",
    description: "MCP desteği ile karmaşık sorgular yazmadan konuşur gibi derin analitik bilgiler alın. Hem siber güvenlik hem de IT operasyonları için anında kök neden tespiti.",
    siteName: "ACKLOG",
  },
  twitter: {
    card: "summary_large_image",
    title: "ACKLOG — MCP Destekli SIEM & IT Operasyon Asistanı",
    description: "Karmaşık sorgulara son. MCP ile loglarınızla konuşun; güvenlik tehditleri, sistem hataları, konfigürasyon eksikleri, yedeklemeler ve performans için anında yanıt alın.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  metadataBase: new URL("https://logsiem.com"),
};

import { JsonLd, organizationSchema, websiteSchema } from "@/components/seo/json-ld";
import { Navbar } from "@/components/navbar";
import { AttributionTracker } from "@/components/attribution-tracker";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground selection:bg-primary/20`}
      >
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-DDM057XNSZ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-DDM057XNSZ');
          `}
        </Script>
        {/* Global Structured Data - Organization + WebSite schemas for AI/Search engines */}
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
        <AttributionTracker />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
