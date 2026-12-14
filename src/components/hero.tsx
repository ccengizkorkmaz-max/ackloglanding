"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";
import {
    ArrowRight,
    Sparkles,
    Terminal,
    Activity,
    Cpu,
    ShieldCheck,
    Server,
    HardDrive,
    Settings2,
    Send,
    CheckCircle2,
    Clock,
} from "lucide-react";
import { useState, useEffect } from "react";
import { DemoModal } from "./demo-modal";

const tickerItems = [
    "[MCP] \"Dün gece başarısız olan yedeklemeleri listele\" → 2 sunucu tespit edildi (0.4s)",
    "[MCP] \"Son 1 saatte en çok hata üreten servisler?\" → ERP-API & SQL-02 (0.3s)",
    "[MCP] \"Konfigürasyon eksiği olan sistemleri göster\" → 4 kritik bulgu (0.5s)",
    "[MCP] \"Performans darboğazı yaşayan sunucular hangileri?\" → Disk I/O uyarısı (0.4s)",
    "[MCP] \"Mesai dışı şüpheli oturum denemelerini analiz et\" → 12 IP korele edildi (0.3s)",
];

const heroPrompts = [
    {
        id: "backup",
        label: "Yedekleme",
        icon: HardDrive,
        question: "Dün gece başarısız olan yedeklemeleri ve hata nedenlerini özetle.",
        toolCall: "acklog_mcp.query_operational_logs(category='backup', status='failed', range='24h')",
        summary: "Son 24 saatte 2 kritik sunucuda yedekleme hatası tespit edildi:",
        findings: [
            { host: "DB-PROD-02", detail: "VSS Snapshot zaman aşımı (03:14) — Disk alanı %96 dolu", severity: "Kritik" },
            { host: "FILE-SRV-01", detail: "NAS hedef paylaşım erişim reddi (Error 0x80070005)", severity: "Yüksek" },
        ],
        action: "Öneri: DB-PROD-02 geçici loglarını temizleyin ve FILE-SRV-01 servis hesabı yetkisini yenileyin.",
        duration: "0.42 sn",
    },
    {
        id: "errors",
        label: "Sistem Hatası",
        icon: Server,
        question: "Son 2 saatte sistem hatası artan sunucuları ve kök nedenini bul.",
        toolCall: "acklog_mcp.analyze_anomalies(scope='system_errors', window='2h')",
        summary: "Normal baz çizgisinin %340 üzerinde hata üreten 2 servis saptandı:",
        findings: [
            { host: "APP-GATEWAY-01", detail: "Connection pool tükendi — 1.284 adet HTTP 503 hatası", severity: "Kritik" },
            { host: "DC-PRIMARY", detail: "Kerberos bilet yenileme gecikmesi (Event ID 4769)", severity: "Orta" },
        ],
        action: "Öneri: APP-GATEWAY-01 bağlantı havuzu limitini artırın ve kilitli SQL oturumlarını sonlandırın.",
        duration: "0.38 sn",
    },
    {
        id: "config",
        label: "Konfig Eksiği",
        icon: Settings2,
        question: "Konfigürasyon eksiği veya politika ihlali olan cihazları raporla.",
        toolCall: "acklog_mcp.audit_configurations(baseline='cis_enterprise')",
        summary: "Altyapı loglarında 3 adet acil konfigürasyon eksiği belirlendi:",
        findings: [
            { host: "FW-BRANCH-04", detail: "Any-to-Any geçici kural 14 gündür açık ve loglanmıyor", severity: "Kritik" },
            { host: "WEB-PROD-03", detail: "TLS 1.1 aktif ve HSTS başlığı eksik yapılandırılmış", severity: "Yüksek" },
        ],
        action: "Öneri: FW-BRANCH-04 üzerindeki kuralı daraltın ve WEB-PROD-03 şablonunu TLS 1.3'e güncelleyin.",
        duration: "0.51 sn",
    },
    {
        id: "perf",
        label: "Performans",
        icon: Cpu,
        question: "Bugün performans darboğazı yaşayan kritik servisler hangileri?",
        toolCall: "acklog_mcp.get_performance_metrics(threshold='high', range='today')",
        summary: "Operasyonel telemetri loglarında 2 kaynak darboğazı tespit edildi:",
        findings: [
            { host: "SQL-CLUSTER-01", detail: "Disk okuma gecikmesi 48ms (>20ms eşik) — 10:15'ten beri", severity: "Yüksek" },
            { host: "ESXI-HOST-03", detail: "Bellek kullanımı %93 seviyesinde, ballooning aktif", severity: "Yüksek" },
        ],
        action: "Öneri: SQL indeks bakım işini mesai dışına alın ve ESXI-HOST-03 üzerindeki 2 VM'i DRS ile taşıyın.",
        duration: "0.35 sn",
    },
];

function LogTicker() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % tickerItems.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <span className="text-[11px] font-mono tracking-wide text-cyan-300/95 truncate max-w-[260px] sm:max-w-[460px] text-left">
            {tickerItems[index]}
        </span>
    );
}

export function Hero() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activePromptIdx, setActivePromptIdx] = useState(0);

    const activePrompt = heroPrompts[activePromptIdx];

    return (
        <>
            <section className="relative min-h-[82vh] flex items-start justify-center overflow-hidden bg-[#020617] pt-0 pb-16">
                {/* Background Grid Pattern */}
                <div
                    className="absolute inset-0 z-0 opacity-20"
                    style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.06) 1px, transparent 0)`,
                        backgroundSize: "40px 40px",
                    }}
                />

                {/* Background Glows */}
                <div className="absolute top-[-10%] left-[-10%] w-[620px] h-[620px] bg-primary/20 rounded-full blur-[130px] opacity-40 mix-blend-screen animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[520px] h-[520px] bg-accent/15 rounded-full blur-[110px] opacity-35" />

                <div className="max-w-7xl mx-auto px-4 relative z-10 pt-24 lg:pt-28">
                    <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                        {/* Left Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7, ease: "easeOut" }}
                            className="lg:col-span-6 flex flex-col gap-5 text-center lg:text-left"
                        >
                            {/* Live MCP Ticker */}
                            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 w-fit mx-auto lg:mx-0 backdrop-blur-md shadow-[0_0_20px_rgba(14,165,233,0.12)]">
                                <span className="relative flex h-2 w-2 flex-shrink-0">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
                                </span>
                                <LogTicker />
                            </div>

                            <div className="flex justify-center lg:justify-start -mb-2">
                                <Image
                                    src="/logo.png"
                                    alt="ACKLOG Logo"
                                    width={170}
                                    height={56}
                                    className="h-11 w-auto object-contain"
                                    priority
                                />
                            </div>

                            {/* New MCP-Focused Main Hero Slogan (NO "Yerli SIEM") */}
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-5xl sm:text-6xl xl:text-7xl font-black tracking-tighter leading-[0.95] mb-1"
                            >
                                <span className="text-white">LOGLARINIZLA</span>
                                <br />
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-400">
                                    KONUŞUN
                                </span>
                            </motion.h1>

                            {/* MCP Capability Pill */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.25 }}
                                className="flex items-center gap-3 p-1.5 pr-4 rounded-2xl bg-white/[0.04] border border-cyan-500/25 w-fit backdrop-blur-sm mx-auto lg:mx-0 group hover:border-cyan-400/50 transition-all duration-300"
                            >
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
                                    <Sparkles className="h-5 w-5 text-white" />
                                </div>
                                <div className="text-left">
                                    <div className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest leading-none mb-1">
                                        YENİ: DOĞRUDAN MCP (MODEL CONTEXT PROTOCOL) DESTEĞİ
                                    </div>
                                    <div className="text-xs sm:text-sm font-bold text-white leading-snug">
                                        Karmaşık Sorgulara Son • Güvenlik & IT Operasyon Asistanı
                                    </div>
                                </div>
                            </motion.div>

                            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white/95">
                                Sorgu Yazmadan, <span className="text-primary">Konuşur Gibi</span> Derin Analitik Yanıtlar Alın.
                            </h2>

                            <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
                                ACKLOG artık sadece bir siber güvenlik platformu değil;{" "}
                                <span className="text-white font-semibold">IT operasyonlarınızın en güçlü asistanı</span>.
                                MCP desteğiyle sistem hatalarından konfigürasyon eksiklerine, yedeklemelerden performans
                                değerlerine kadar her şeyi doğal dille sorgulayın,{" "}
                                <span className="text-cyan-300 font-medium">sorun tespiti ve çözüm süresini saniyelere indirin.</span>
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start pt-1">
                                <Button
                                    onClick={() => setIsModalOpen(true)}
                                    size="lg"
                                    className="h-14 px-9 text-base sm:text-lg rounded-full gap-3 shadow-[0_0_24px_rgba(14,165,233,0.35)] hover:shadow-[0_0_34px_rgba(14,165,233,0.55)] transition-all"
                                >
                                    Canlı MCP Demosu İsteyin <ArrowRight className="w-5 h-5" />
                                </Button>
                                <Link href="/mcp">
                                    <Button
                                        size="lg"
                                        variant="outline"
                                        className="h-14 px-8 text-base sm:text-lg rounded-full border-white/15 bg-white/5 backdrop-blur-md hover:bg-white/10 hover:border-cyan-400/40 transition-all"
                                    >
                                        MCP Nasıl Çalışır?
                                    </Button>
                                </Link>
                            </div>

                            {/* Real-time MCP Impact Stats */}
                            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10 mt-2">
                                <div>
                                    <div className="text-xl sm:text-2xl font-bold text-white">0 Satır</div>
                                    <div className="text-[11px] uppercase tracking-wide text-muted-foreground">
                                        Karmaşık Sorgu Kodu
                                    </div>
                                </div>
                                <div>
                                    <div className="text-xl sm:text-2xl font-bold text-cyan-400">&lt; 1 sn</div>
                                    <div className="text-[11px] uppercase tracking-wide text-muted-foreground">
                                        Kök Neden Tespiti
                                    </div>
                                </div>
                                <div>
                                    <div className="text-xl sm:text-2xl font-bold text-white">SIEM + IT Ops</div>
                                    <div className="text-[11px] uppercase tracking-wide text-muted-foreground">
                                        Tek AI Asistan
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Content: Interactive MCP Conversational Console */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.85, delay: 0.15 }}
                            className="lg:col-span-6 relative"
                        >
                            <div className="relative z-10 rounded-2xl border border-cyan-500/25 bg-slate-900/85 shadow-[0_20px_70px_-15px_rgba(14,165,233,0.25)] backdrop-blur-2xl overflow-hidden">
                                {/* Top Window Header */}
                                <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-slate-950/90">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                                        <span className="ml-2 text-xs font-mono text-slate-300 flex items-center gap-1.5">
                                            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                                            ACKLOG MCP Asistanı
                                        </span>
                                    </div>
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-mono text-emerald-300">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                        MCP Bağlı
                                    </span>
                                </div>

                                {/* Quick Scenario Selector Tabs */}
                                <div className="px-4 pt-3 pb-2 border-b border-white/5 bg-slate-950/50 flex flex-wrap gap-1.5">
                                    {heroPrompts.map((item, idx) => {
                                        const Icon = item.icon;
                                        const active = idx === activePromptIdx;
                                        return (
                                            <button
                                                key={item.id}
                                                onClick={() => setActivePromptIdx(idx)}
                                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                                                    active
                                                        ? "bg-primary/20 text-cyan-300 border border-primary/40 shadow-sm"
                                                        : "bg-white/[0.03] text-slate-400 border border-white/5 hover:text-white hover:bg-white/[0.07]"
                                                }`}
                                            >
                                                <Icon className="w-3.5 h-3.5" />
                                                {item.label}
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Chat / MCP Output Body */}
                                <div className="p-5 space-y-4 min-h-[370px] flex flex-col justify-between bg-gradient-to-b from-slate-950/60 to-slate-900/60">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={activePrompt.id}
                                            initial={{ opacity: 0, y: 8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -8 }}
                                            transition={{ duration: 0.25 }}
                                            className="space-y-4"
                                        >
                                            {/* User Natural Language Prompt */}
                                            <div className="flex justify-end">
                                                <div className="max-w-[90%] rounded-2xl rounded-tr-sm bg-blue-600/90 text-white px-4 py-3 text-sm leading-relaxed shadow-md">
                                                    <div className="text-[10px] uppercase tracking-wider text-blue-200 font-semibold mb-1">
                                                        Siz (Doğal Dil)
                                                    </div>
                                                    "{activePrompt.question}"
                                                </div>
                                            </div>

                                            {/* MCP Tool Call Trace */}
                                            <div className="rounded-xl bg-black/50 border border-white/10 px-3.5 py-2.5 font-mono text-[11px] text-cyan-300/90 flex items-center justify-between gap-2">
                                                <span className="truncate">
                                                    <span className="text-indigo-400">mcp://</span>
                                                    {activePrompt.toolCall}
                                                </span>
                                                <span className="shrink-0 inline-flex items-center gap-1 text-emerald-400 text-[10px]">
                                                    <Clock className="w-3 h-3" />
                                                    {activePrompt.duration}
                                                </span>
                                            </div>

                                            {/* AI Analytical Answer */}
                                            <div className="rounded-2xl rounded-tl-sm bg-slate-800/70 border border-white/10 p-4 space-y-3">
                                                <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
                                                    <Sparkles className="w-3.5 h-3.5" />
                                                    ACKLOG Analitik Yanıt
                                                </div>
                                                <p className="text-xs sm:text-sm text-slate-200 font-medium">
                                                    {activePrompt.summary}
                                                </p>

                                                <div className="space-y-2">
                                                    {activePrompt.findings.map((f, i) => (
                                                        <div
                                                            key={i}
                                                            className="flex items-start justify-between gap-3 rounded-lg bg-slate-950/70 border border-white/5 px-3 py-2"
                                                        >
                                                            <div className="text-xs">
                                                                <span className="font-mono font-bold text-white">
                                                                    {f.host}
                                                                </span>
                                                                <p className="text-slate-300 mt-0.5 leading-snug">
                                                                    {f.detail}
                                                                </p>
                                                            </div>
                                                            <span
                                                                className={`shrink-0 px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                                                    f.severity === "Kritik"
                                                                        ? "bg-red-500/20 text-red-300 border border-red-500/30"
                                                                        : f.severity === "Yüksek"
                                                                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                                                                        : "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                                                                }`}
                                                            >
                                                                {f.severity}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>

                                                <div className="flex items-start gap-2 pt-1 text-xs text-emerald-300/95">
                                                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                                                    <span>{activePrompt.action}</span>
                                                </div>
                                            </div>
                                        </motion.div>
                                    </AnimatePresence>

                                    {/* Input Bar Mockup */}
                                    <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-950/80 border border-white/10 px-3.5 py-2.5 text-xs text-slate-400">
                                        <span>Başka bir soru sorun veya yukarıdan senaryo seçin...</span>
                                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-primary/20 text-cyan-300">
                                            <Send className="w-3.5 h-3.5" />
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Badges */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                                className="hidden xl:flex absolute -right-6 -top-5 z-20 bg-slate-900/95 backdrop-blur-xl px-4 py-3 rounded-xl border border-primary/30 shadow-2xl items-center gap-3"
                            >
                                <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center text-cyan-400">
                                    <ShieldCheck className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-[10px] uppercase font-bold text-cyan-400 tracking-wider">
                                        Güvenlik + IT Ops
                                    </div>
                                    <div className="text-xs font-bold text-white">Tek Merkezden Anında Yanıt</div>
                                </div>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.8 }}
                                className="hidden xl:flex absolute -left-6 -bottom-5 z-20 bg-slate-900/95 backdrop-blur-xl px-4 py-3 rounded-xl border border-indigo-500/30 shadow-2xl items-center gap-3"
                            >
                                <div className="w-9 h-9 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                                    <Activity className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider">
                                        MTTR Kazanımı
                                    </div>
                                    <div className="text-xs font-bold text-white">Saatler Yerine Saniyeler</div>
                                </div>
                            </motion.div>

                            {/* Ambient Glow */}
                            <div className="absolute -inset-8 bg-primary/10 rounded-full blur-[90px] -z-10" />
                        </motion.div>
                    </div>
                </div>
            </section>
            <DemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    );
}
