"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Sparkles,
    Terminal,
    ServerCrash,
    Settings2,
    HardDrive,
    Gauge,
    ShieldAlert,
    Clock,
    CheckCircle2,
    Lock,
    ArrowRight,
    MessageSquare,
    Zap,
    Layers,
    Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/footer";
import { DemoModal } from "@/components/demo-modal";

const scenarios = [
    {
        id: "system-errors",
        category: "IT Operasyonları",
        title: "Sistem Hataları & Kök Neden",
        icon: ServerCrash,
        accent: "text-rose-400",
        prompt: "Son 3 saatte kritik hata üreten servisleri grupla ve asıl kök nedeni çıkar.",
        mcpCall: "acklog.mcp.correlate_operational_errors(window='3h', min_severity='error')",
        responseTitle: "Kök Neden Özeti (0.41 sn)",
        bullets: [
            "ERP-API-01 üzerinde 1.412 adet HTTP 503 hatası saat 09:42'de başladı.",
            "Eş zamanlı olarak SQL-PROD-01 üzerinde deadlock ve connection pool doluluğu tespit edildi.",
            "Tetikleyici olay: 09:40'ta başlatılan toplu fatura raporlama işi (Job #412).",
        ],
        recommendation: "Raporlama işini read-replica düğümüne yönlendirin ve bağlantı havuzunu yenileyin.",
    },
    {
        id: "config-gaps",
        category: "IT Operasyonları",
        title: "Konfigürasyon Eksikleri",
        icon: Settings2,
        accent: "text-amber-400",
        prompt: "Son 7 günde konfigürasyon eksiği veya politika dışı değişiklik oluşan sistemleri listele.",
        mcpCall: "acklog.mcp.detect_config_gaps(period='7d', policy='enterprise_baseline')",
        responseTitle: "4 Kritik Konfigürasyon Bulundu (0.49 sn)",
        bullets: [
            "FW-MERKEZ-01: Geçici eklenen RDP kuralı (3389) 6 gündür açık ve kısıtlamasız.",
            "MAIL-GW-02: DMARC/DKIM doğrulama günlüğü devre dışı bırakılmış.",
            "DC-02: NTP zaman senkronizasyonu 18 saniye sapma gösteriyor (Kerberos riski).",
        ],
        recommendation: "RDP kuralını yalnızca VPN alt ağına kısıtlayın ve DC-02 NTP kaynağını sabitleyin.",
    },
    {
        id: "backups",
        category: "IT Operasyonları",
        title: "Yedekleme Kontrolü",
        icon: HardDrive,
        accent: "text-cyan-400",
        prompt: "Dün geceki tüm yedekleme işlerinin özetini çıkar, başarısız veya eksik olanları bildir.",
        mcpCall: "acklog.mcp.verify_backup_jobs(range='last_24h', sources=['veeam','sql','vmware'])",
        responseTitle: "48/50 Yedekleme Başarılı — 2 Kritik Uyarı (0.36 sn)",
        bullets: [
            "DB-PROD-02: VSS Snapshot hatası (03:14) — TempDB diski %96 dolu olduğu için iptal edildi.",
            "FILE-SRV-01: Ağ paylaşımı erişim reddi nedeniyle yalnızca artımlı yedek alınamadı.",
            "Diğer 48 iş başarıyla tamamlandı ve bütünlük kontrolünden geçti.",
        ],
        recommendation: "DB-PROD-02 disk alanını genişletin ve FILE-SRV-01 yedekleme servis hesabını güncelleyin.",
    },
    {
        id: "performance",
        category: "IT Operasyonları",
        title: "Performans Değerleri",
        icon: Gauge,
        accent: "text-emerald-400",
        prompt: "Bugün CPU, bellek veya disk gecikmesi açısından darboğaz yaşayan sunucuları sırala.",
        mcpCall: "acklog.mcp.analyze_performance_bottlenecks(range='today', metric='all')",
        responseTitle: "3 Performans Darboğazı Tespit Edildi (0.33 sn)",
        bullets: [
            "SQL-CLUSTER-01: Ortalama disk okuma gecikmesi 48ms (normal: <8ms), 10:15'ten beri artışta.",
            "ESXI-HOST-03: RAM kullanımı %93, memory ballooning aktif — 4 VM performans kaybında.",
            "APP-NODE-04: Java GC duraklamaları son 1 saatte 6 kat arttı.",
        ],
        recommendation: "ESXI-HOST-03 üzerindeki 2 sanal sunucuyu ESXI-HOST-05'e taşıyın ve SQL indeks bakımını mesai dışına planlayın.",
    },
    {
        id: "security",
        category: "Siber Güvenlik",
        title: "Tehdit & Güvenlik Analizi",
        icon: ShieldAlert,
        accent: "text-indigo-400",
        prompt: "Mesai dışı başarısız oturum denemelerinden sonra başarılı giriş yapan kullanıcıları korele et.",
        mcpCall: "acklog.mcp.correlate_security_events(rule='after_hours_bruteforce_success')",
        responseTitle: "1 Yüksek Riskli Kimlik İhlali Saptandı (0.29 sn)",
        bullets: [
            "Kullanıcı 'm.yilmaz' hesabına 02:18'de 42 başarısız VPN girişimi sonrası farklı ülkeden başarılı oturum.",
            "Girişten 4 dakika sonra dosya sunucusunda yüksek hacimli veri erişimi gözlemlendi.",
            "MITRE ATT&CK Eşleşmesi: T1110 (Brute Force) → T1078 (Valid Accounts).",
        ],
        recommendation: "Oturumu derhal sonlandırın, şifre sıfırlama zorunlu kılın ve kaynak IP'yi engelleyin.",
    },
];

const benefits = [
    {
        icon: MessageSquare,
        title: "Karmaşık Sorgu Diline Son",
        desc: "Regex, AQL veya karmaşık filtre zincirleri yazmadan ekibinizin her üyesi ACKLOG ile konuşur gibi derin analiz yapabilir.",
    },
    {
        icon: Layers,
        title: "Güvenlikten Fazlası: IT Operasyon Asistanı",
        desc: "Yalnızca siber güvenlik olaylarını değil; sistem hataları, konfigürasyon eksikleri, yedeklemeler ve performans değerlerini de tek merkezden sorgulayın.",
    },
    {
        icon: Zap,
        title: "Sorun Tespiti ve Çözümünde Dev Hız",
        desc: "Saatler süren log ayıklama ve ekip içi paslaşmalar yerine saniyeler içinde kök nedene ulaşın, MTTR sürenizi dramatik biçimde düşürün.",
    },
    {
        icon: Lock,
        title: "Kurumsal Güvenlik ve RBAC Denetimi",
        desc: "MCP bağlantıları rol tabanlı erişim (RBAC), salt-okunur yetki sınırları ve tam denetim iziyle (audit log) kurum politikanıza uygun çalışır.",
    },
];

export function McpClient() {
    const [activeIdx, setActiveIdx] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const active = scenarios[activeIdx];

    return (
        <main className="min-h-screen bg-[#020617] text-foreground pt-24">
            {/* Hero */}
            <section className="relative py-20 lg:py-28 overflow-hidden border-b border-white/10">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/25 via-slate-950/0 to-slate-950/0 pointer-events-none" />
                <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold uppercase tracking-widest mb-6">
                        <Sparkles className="w-3.5 h-3.5" />
                        ACKLOG Native MCP (Model Context Protocol)
                    </div>
                    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white mb-6 leading-[1.02]">
                        Karmaşık Sorgulara Son.{" "}
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-400">
                            Loglarınızla Konuşun.
                        </span>
                    </h1>
                    <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-10">
                        ACKLOG'un doğrudan <span className="text-white font-semibold">MCP desteği</span> ile artık
                        sorularınızı insan diliyle sorun; sadece siber güvenlikte değil,{" "}
                        <span className="text-cyan-300 font-medium">
                            sistem hataları, konfigürasyon eksikleri, yedeklemeler ve performans değerleri
                        </span>{" "}
                        gibi tüm IT operasyonlarınızda anında derin analitik yanıtlar alın.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Button
                            onClick={() => setIsModalOpen(true)}
                            size="lg"
                            className="h-14 px-9 rounded-full text-base font-bold gap-2 shadow-[0_0_24px_rgba(14,165,233,0.35)]"
                        >
                            Canlı MCP Demosu Talep Et <ArrowRight className="w-5 h-5" />
                        </Button>
                        <a href="#canli-senaryolar">
                            <Button
                                size="lg"
                                variant="outline"
                                className="h-14 px-8 rounded-full text-base border-white/15 bg-white/5 hover:bg-white/10"
                            >
                                Örnek Sorguları İncele
                            </Button>
                        </a>
                    </div>
                </div>
            </section>

            {/* Interactive Scenarios */}
            <section id="canli-senaryolar" className="py-24 border-b border-white/5">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-14">
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
                            Gerçek Operasyonel ve Güvenlik <span className="text-gradient">Sorgu Senaryoları</span>
                        </h2>
                        <p className="text-slate-400 text-lg">
                            Tek bir soru ile ACKLOG MCP'nin hem IT operasyonlarında hem güvenlikte nasıl anında çözüm ürettiğini görün.
                        </p>
                    </div>

                    <div className="max-w-5xl mx-auto">
                        {/* Tabs */}
                        <div className="flex flex-wrap justify-center gap-2 mb-8">
                            {scenarios.map((s, idx) => {
                                const Icon = s.icon;
                                const isActive = idx === activeIdx;
                                return (
                                    <button
                                        key={s.id}
                                        onClick={() => setActiveIdx(idx)}
                                        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer border ${
                                            isActive
                                                ? "bg-primary/20 text-white border-cyan-400/50 shadow-[0_0_20px_rgba(14,165,233,0.18)]"
                                                : "bg-slate-900/70 text-slate-400 border-white/5 hover:text-white hover:border-white/15"
                                        }`}
                                    >
                                        <Icon className={`w-4 h-4 ${isActive ? "text-cyan-300" : s.accent}`} />
                                        {s.title}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Interactive Console Card */}
                        <div className="rounded-3xl border border-cyan-500/25 bg-slate-900/80 backdrop-blur-xl overflow-hidden shadow-2xl">
                            <div className="flex items-center justify-between px-6 py-4 bg-slate-950 border-b border-white/10">
                                <div className="flex items-center gap-2.5">
                                    <Terminal className="w-4 h-4 text-cyan-400" />
                                    <span className="font-mono text-xs sm:text-sm text-slate-300">
                                        ACKLOG MCP Server — {active.category}
                                    </span>
                                </div>
                                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full">
                                    <Clock className="w-3.5 h-3.5" />
                                    Anında Analiz
                                </span>
                            </div>

                            <div className="p-6 sm:p-8">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={active.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.2 }}
                                        className="space-y-6"
                                    >
                                        {/* Natural Language Question */}
                                        <div className="rounded-2xl bg-blue-600/20 border border-blue-500/30 p-5">
                                            <div className="text-[11px] font-bold uppercase tracking-widest text-blue-300 mb-2">
                                                Kullanıcı Sorusu (Doğal Dil)
                                            </div>
                                            <p className="text-base sm:text-lg font-semibold text-white">
                                                &ldquo;{active.prompt}&rdquo;
                                            </p>
                                        </div>

                                        {/* MCP Call */}
                                        <div className="rounded-xl bg-black/60 border border-white/10 px-4 py-3 font-mono text-xs text-cyan-300 overflow-x-auto">
                                            <span className="text-indigo-400">mcp.invoke → </span>
                                            {active.mcpCall}
                                        </div>

                                        {/* Analytical Result */}
                                        <div className="rounded-2xl bg-slate-950/80 border border-white/10 p-6 space-y-4">
                                            <div className="flex items-center gap-2 text-sm font-bold text-cyan-300">
                                                <Sparkles className="w-4 h-4" />
                                                {active.responseTitle}
                                            </div>
                                            <ul className="space-y-3">
                                                {active.bullets.map((b, i) => (
                                                    <li key={i} className="flex items-start gap-3 text-sm text-slate-200 leading-relaxed">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                                                        <span>{b}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                            <div className="pt-3 border-t border-white/10 flex items-start gap-2.5 text-sm text-emerald-300">
                                                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                                                <span>
                                                    <strong className="text-emerald-200">Önerilen Aksiyon:</strong>{" "}
                                                    {active.recommendation}
                                                </span>
                                            </div>
                                        </div>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Benefits Grid */}
            <section className="py-24 bg-slate-950/70 border-b border-white/5">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
                            Neden <span className="text-gradient">ACKLOG MCP</span>?
                        </h2>
                        <p className="text-slate-400 text-lg">
                            Hem SOC ekiplerini hem de sistem ve IT operasyon ekiplerini tek bir yapay zeka asistanında güçlendirin.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                        {benefits.map((b) => {
                            const Icon = b.icon;
                            return (
                                <div
                                    key={b.title}
                                    className="p-8 rounded-2xl border border-white/10 bg-slate-900/50 hover:border-cyan-500/30 transition-all"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-5">
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-3">{b.title}</h3>
                                    <p className="text-slate-400 text-sm leading-relaxed">{b.desc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Who Uses It + CTA */}
            <section className="py-24">
                <div className="container mx-auto px-4 max-w-4xl text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300 mb-6">
                        <Users className="w-3.5 h-3.5 text-cyan-400" />
                        SOC Analistleri • Sistem Yöneticileri • IT Operasyon Ekipleri • CIO/CISO
                    </div>
                    <h2 className="text-3xl sm:text-5xl font-black text-white mb-6">
                        Sorun Tespitini ve Çözüm Süresini{" "}
                        <span className="text-gradient">Saniyelere İndirin</span>
                    </h2>
                    <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto">
                        Kendi ortamınızda ACKLOG MCP'nin güvenlik ve IT operasyon loglarını nasıl saniyeler içinde
                        anlamlandırdığını canlı demo ile deneyimleyin.
                    </p>
                    <Button
                        onClick={() => setIsModalOpen(true)}
                        size="lg"
                        className="h-14 px-10 rounded-full text-lg font-bold gap-2 shadow-[0_0_24px_rgba(14,165,233,0.35)]"
                    >
                        Ücretsiz Canlı Demo Planla <ArrowRight className="w-5 h-5" />
                    </Button>
                </div>
            </section>

            <Footer />
            <DemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </main>
    );
}
