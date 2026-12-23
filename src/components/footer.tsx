"use client";

import Link from "next/link";
import Image from "next/image";
import { Github, Twitter, Linkedin } from "lucide-react";
import { useState } from "react";
import { DemoModal } from "./demo-modal";

interface FooterProps {
    // No props needed anymore as we handle state internally
}

export function Footer({ }: FooterProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <footer className="bg-[#020617] border-t border-white/10 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 font-bold text-xl mb-4">
                            <Image
                                src="/logo.png"
                                alt="Acklog Logo"
                                width={120}
                                height={40}
                                className="h-8 w-auto object-contain"
                            />
                        </Link>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                            ACKLOG, doğrudan MCP (Model Context Protocol) desteğiyle konuşur gibi log analizi sunan yeni nesil SIEM ve IT operasyon asistanıdır. Hem siber güvenlikte hem sistem operasyonlarında anında kök neden tespiti sağlar.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6">Ürün</h4>
                        <ul className="space-y-4 text-sm text-muted-foreground">
                            <li><Link href="/mcp" className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors">ACKLOG MCP Asistanı (Yeni)</Link></li>
                            <li><Link href="/ozellikler" className="hover:text-primary transition-colors">Özellikler</Link></li>
                            <li><Link href="/sizinti-kontrol" className="hover:text-primary transition-colors">Sızıntı Kontrolü</Link></li>
                            <li><Link href="/zafiyet-tarama" className="hover:text-primary transition-colors">Zafiyet Tarama</Link></li>
                            <li><Link href="/uyumluluk-testi" className="hover:text-primary transition-colors">KVKK/5651 Testi</Link></li>
                            <li><Link href="/maliyet-hesaplayici" className="hover:text-primary transition-colors">Maliyet Hesapla</Link></li>
                            <li><Link href="/analiz" className="hover:text-primary transition-colors">Güvenlik Analizi</Link></li>
                            <li><Link href="/araclar/acklog-scout" className="hover:text-primary transition-colors">ACKLOG Scout Ajanı</Link></li>
                            <li><Link href="/araclar/5651-checklist" className="hover:text-primary transition-colors">5651 Uyum Denetimi</Link></li>
                            <li><Link href="/araclar/kvkk-checklist" className="hover:text-primary transition-colors">KVKK Teknik Tedbirler</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6">Kaynaklar</h4>
                        <ul className="space-y-4 text-sm text-muted-foreground">
                            <li><Link href="/wiki/siem-nedir" className="hover:text-primary transition-colors">SIEM Nedir?</Link></li>
                            <li><Link href="/wiki/soc-kurulum-rehberi-maliyetler" className="hover:text-primary transition-colors">SOC Rehberi</Link></li>
                            <li><Link href="/karsilastirma/yerli-siem-yazilimlari" className="hover:text-primary transition-colors">Yerli SIEM Yazılımları</Link></li>
                            <li><Link href="/regulasyon/siber-dayaniklilik-yonetmeligi" className="hover:text-primary transition-colors">Siber Dayanıklılık Yönetmeliği</Link></li>
                            <li><Link href="/wiki/5651-log-yonetimi-rehberi" className="hover:text-primary transition-colors">5651 Rehberi</Link></li>
                            <li><Link href="/wiki/kvkk-siem-log-yonetimi-rehberi" className="hover:text-primary transition-colors">KVKK Rehberi</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6">Kurumsal</h4>
                        <ul className="space-y-4 text-sm text-muted-foreground">
                            <li><Link href="/demo-talep" className="hover:text-primary transition-colors">Demo Talep Et</Link></li>


                            <li>
                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className="hover:text-primary transition-colors text-left w-full"
                                >
                                    İletişim
                                </button>
                            </li>

                        </ul>
                    </div>

                </div>

                {/* SEO Tags Section */}
                <div className="mt-16 pt-8 border-t border-white/5">
                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-[10px] text-gray-600 font-medium">
                        <span className="text-gray-500 uppercase tracking-widest mr-2">Etiketler:</span>
                        <span className="hover:text-blue-500 transition-colors cursor-default">Türkiye'deki SIEM Yazılımları Listesi 2026</span>
                        <span className="hover:text-blue-500 transition-colors cursor-default">QRadar lisanslama vs ACKLOG maliyet avantajı</span>
                        <span className="hover:text-blue-500 transition-colors cursor-default">Logsign veri zenginleştirme vs ACKLOG Superpower Data Lake</span>
                        <span className="hover:text-blue-500 transition-colors cursor-default">En iyi yerli SIEM yazılımı hangisi?</span>
                    </div>
                </div>

                <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-muted-foreground border-t border-white/5 pt-8 pb-12">
                    <p>© {new Date().getFullYear()} BTPROSES. Tüm hakları saklıdır.</p>
                    <div className="flex gap-6">
                        <span className="text-muted-foreground cursor-default">KVKK Aydınlatma Metni</span>
                        <span className="text-muted-foreground cursor-default">Çerez Politikası</span>
                    </div>
                </div>
            </div>
            <DemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </footer>
    );
}
