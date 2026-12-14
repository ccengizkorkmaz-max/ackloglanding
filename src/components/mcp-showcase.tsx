"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    Sparkles,
    ServerCrash,
    Settings2,
    HardDrive,
    Gauge,
    ArrowRight,
    MessageSquare,
    Code2,
    Zap,
    ShieldAlert,
    CheckCircle2,
    XCircle,
} from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import { DemoModal } from "./demo-modal";

const itOpsPillars = [
    {
        icon: ServerCrash,
        title: "Sistem Hataları & Kök Neden",
        prompt: "“Son 6 saatte çöken servisleri ve ilişkili event loglarını özetle”",
        description:
            "Windows Event, Linux Syslog, uygulama ve veritabanı hatalarını saniyeler içinde ilişkilendirerek sorunun asıl kaynağını doğrudan gösterir.",
        color: "text-rose-400",
        bg: "bg-rose-500/10 border-rose-500/20",
    },
    {
        icon: Settings2,
        title: "Konfigürasyon Eksikleri",
        prompt: "“Hatalı yapılandırılmış servis veya eksik politika olan cihazları listele”",
        description:
            "Firewall kural fazlalıkları, eksik TLS/güvenlik ayarları, senkronizasyon hataları ve politika dışı değişiklikleri tek soruda yakalayın.",
        color: "text-amber-400",
        bg: "bg-amber-500/10 border-amber-500/20",
    },
    {
        icon: HardDrive,
        title: "Yedekleme (Backup) Takibi",
        prompt: "“Dün geceki yedeklemelerden hangileri başarısız oldu, neden?”",
        description:
            "Veeam, veritabanı dump'ları ve sunucu snapshot loglarını tarayıp başarısız veya geciken yedekleri anında raporlar; veri kaybı riskini sıfırlar.",
        color: "text-cyan-400",
        bg: "bg-cyan-500/10 border-cyan-500/20",
    },
    {
        icon: Gauge,
        title: "Performans Değerleri",
        prompt: "“CPU, RAM veya disk I/O darboğazı yaşayan kritik sunucular hangileri?”",
        description:
            "Operasyonel performans loglarından gecikme artışlarını, kaynak tükenmelerini ve yavaşlayan servisleri kullanıcılar fark etmeden önce yakalayın.",
        color: "text-emerald-400",
        bg: "bg-emerald-500/10 border-emerald-500/20",
    },
];

export function McpShowcase() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <section
                id="mcp-asistan"
                className="py-24 bg-gradient-to-b from-[#020617] via-slate-950 to-[#020617] border-b border-white/5 relative overflow-hidden"
            >
                <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[780px] h-[360px] bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none" />

                <div className="container mx-auto px-4 relative z-10">
                    {/* Section Heading */}
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-bold uppercase tracking-widest mb-6">
                            <Sparkles className="w-3.5 h-3.5" />
                            ACKLOG MCP (Model Context Protocol)
                        </div>
                        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-6 leading-tight">
                            Sadece Bir Güvenlik Çözümü Değil,{" "}
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">
                                IT Operasyon Asistanınız
                            </span>
                        </h2>
                        <p className="text-lg text-slate-300 leading-relaxed">
                            ACKLOG'a gelen doğrudan <span className="text-white font-semibold">MCP desteği</span> ile
                            artık karmaşık sorgu dilleri veya regex yazmak zorunda değilsiniz. Konuşur gibi sorular
                            sorarak hem güvenlik olaylarından hem de operasyonel loglardan derin analitik yanıtlar
                            alın; <span className="text-cyan-300 font-medium">sorun tespiti ve çözüm süresini dramatik şekilde kısaltın.</span>
                        </p>
                    </div>

                    {/* Before vs After Comparison */}
                    <div className="grid lg:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
                        {/* Traditional Complex Query */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="rounded-2xl border border-red-500/20 bg-slate-900/60 p-6 sm:p-8 flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-400">
                                        <Code2 className="w-4 h-4" />
                                        Eski Yöntem: Karmaşık Sorgular
                                    </span>
                                    <span className="text-xs font-mono text-red-300/70 bg-red-500/10 px-2.5 py-1 rounded-full">
                                        25–45 dk analiz
                                    </span>
                                </div>
                                <div className="rounded-xl bg-black/60 border border-white/5 p-4 font-mono text-xs text-slate-400 leading-relaxed overflow-x-auto mb-5">
                                    <code>
                                        source IN (&quot;veeam&quot;,&quot;win_event&quot;) AND (event_id=1001 OR
                                        severity&gt;=4) | rex field=msg &quot;(?&lt;err&gt;0x[0-9a-fA-F]+)&quot; | stats
                                        count by host, err | where count &gt; 3 | join host [search index=perf
                                        disk_pct&gt;90]
                                    </code>
                                </div>
                            </div>
                            <ul className="space-y-2 text-sm text-slate-400">
                                <li className="flex items-center gap-2">
                                    <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                                    Her platform için ayrı sorgu dili ve alan adı ezberleme zorunluluğu
                                </li>
                                <li className="flex items-center gap-2">
                                    <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                                    Sistem ve operasyon ekiplerinin SIEM uzmanına bağımlı kalması
                                </li>
                            </ul>
                        </motion.div>

                        {/* ACKLOG MCP Conversational */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="rounded-2xl border border-cyan-500/35 bg-gradient-to-br from-cyan-950/40 via-slate-900/80 to-indigo-950/40 p-6 sm:p-8 flex flex-col justify-between shadow-[0_0_40px_rgba(14,165,233,0.12)]"
                        >
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
                                        <MessageSquare className="w-4 h-4" />
                                        Yeni Yöntem: ACKLOG MCP
                                    </span>
                                    <span className="text-xs font-mono text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 rounded-full">
                                        &lt; 1 sn yanıt
                                    </span>
                                </div>
                                <div className="rounded-xl bg-slate-950/90 border border-cyan-500/25 p-4 text-sm text-white font-medium leading-relaxed mb-5">
                                    &ldquo;Dün gece başarısız olan yedeklemeleri, disk doluluğu yaşayan sunucularla
                                    karşılaştırıp kök nedeni ve çözüm önerisini özetle.&rdquo;
                                </div>
                            </div>
                            <ul className="space-y-2 text-sm text-slate-200">
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                                    Sıfır sorgu dili: Doğal Türkçe ile anında derin korelasyon ve özet
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                                    Güvenlik ve IT operasyon ekiplerinin her anında doğrudan çözüm ortağı
                                </li>
                            </ul>
                        </motion.div>
                    </div>

                    {/* 4 IT Operations Pillars */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
                        {itOpsPillars.map((pillar, idx) => {
                            const Icon = pillar.icon;
                            return (
                                <motion.div
                                    key={pillar.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.08 }}
                                    className="rounded-2xl border border-white/10 bg-slate-900/60 hover:bg-slate-900 hover:border-cyan-500/30 p-6 transition-all flex flex-col justify-between group"
                                >
                                    <div>
                                        <div
                                            className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-5 ${pillar.bg}`}
                                        >
                                            <Icon className={`w-6 h-6 ${pillar.color}`} />
                                        </div>
                                        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                                            {pillar.title}
                                        </h3>
                                        <p className="text-sm text-slate-400 leading-relaxed mb-4">
                                            {pillar.description}
                                        </p>
                                    </div>
                                    <div className="rounded-lg bg-slate-950/90 border border-white/5 px-3 py-2 text-xs italic text-cyan-300/90">
                                        {pillar.prompt}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Bottom Banner: Security + IT Ops Unified + CTA */}
                    <div className="max-w-5xl mx-auto rounded-2xl border border-white/10 bg-gradient-to-r from-blue-950/50 via-slate-900/90 to-indigo-950/50 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-start gap-4 text-left">
                            <div className="w-12 h-12 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
                                <Zap className="w-6 h-6 text-cyan-400" />
                            </div>
                            <div>
                                <h3 className="text-lg sm:text-xl font-bold text-white mb-1 flex items-center gap-2 flex-wrap">
                                    Güvenlik + IT Operasyonları Tek Akıllı Asistanda
                                    <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-full bg-primary/15 text-cyan-300 border border-primary/30">
                                        <ShieldAlert className="w-3 h-3" />
                                        RBAC & Kurum İçi Güvenli Erişim
                                    </span>
                                </h3>
                                <p className="text-sm text-slate-300">
                                    MCP sunucusu üzerinden AI istemcilerinize güvenli bağlanın; sorun tespiti (MTTD) ve
                                    çözüm süresini (MTTR) saatlerden saniyelere düşürün.
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-3 shrink-0">
                            <Link href="/mcp">
                                <Button
                                    variant="outline"
                                    className="rounded-full border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-200 px-6"
                                >
                                    Detayları Gör
                                </Button>
                            </Link>
                            <Button
                                onClick={() => setIsModalOpen(true)}
                                className="rounded-full px-6 gap-2"
                            >
                                MCP Demo Talep Et <ArrowRight className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
            <DemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    );
}
