"use client";

import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";

export function ProblemSolution() {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-4">

                {/* Problem Phase */}
                <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute -inset-4 bg-red-500/10 blur-3xl rounded-full" />
                        <h2 className="text-3xl font-bold mb-4 relative z-10">
                            Log Yığınları Arasında <br />
                            <span className="text-red-500">Kör Uçuşu Yapmayın</span>
                        </h2>
                        <div className="space-y-4 relative z-10">
                            <div className="flex items-start gap-3 p-4 bg-red-500/5 border border-red-500/10 rounded-lg">
                                <XCircle className="w-6 h-6 text-red-500 shrink-0" />
                                <div>
                                    <h4 className="font-semibold text-red-200">Karmaşık Sorgu Bariyeri</h4>
                                    <p className="text-sm text-red-200/60">Kritik bir sistem hatasını, eksik yedeklemeyi veya saldırıyı bulmak için karmaşık sorgu dilleri yazmak ekiplerin saatlerini tüketiyor.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-4 bg-red-500/5 border border-red-500/10 rounded-lg">
                                <AlertTriangle className="w-6 h-6 text-red-500 shrink-0" />
                                <div>
                                    <h4 className="font-semibold text-red-200">Gürültüde Kaybolan Güvenlik ve IT Sorunları</h4>
                                    <p className="text-sm text-red-200/60">Milyonlarca log arasında hem sessiz siber tehditler hem de performans darboğazları ve konfigürasyon eksikleri gözden kaçıyor.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <div className="bg-slate-900/50 p-6 rounded-xl border border-white/5 font-mono text-xs text-muted-foreground opacity-80">
                        {/* Mock Log Terminal */}
                        <div className="flex gap-2 mb-4 border-b border-white/5 pb-2">
                            <div className="w-2 h-2 rounded-full bg-red-500" />
                            <div className="w-2 h-2 rounded-full bg-yellow-500" />
                        </div>
                        <div className="space-y-1.5">
                            <p className="text-red-400/80">[ERROR] VSS Backup job failed on DB-PROD-02 (0x800423f4)</p>
                            <p className="text-amber-400/80">[WARN] Config drift detected on FW-BRANCH-04 (Rule #42)</p>
                            <p className="text-red-400/80">[CRITICAL] Brute force &amp; privilege escalation attempt from 192.168.1.55</p>
                            <p className="text-amber-300/70">[PERF] SQL-CLUSTER-01 disk read latency spiked to 48ms</p>
                            <p className="text-muted-foreground/40">... 1,048,576 more lines — hangi sorguyu yazmalıyım? ...</p>
                        </div>
                    </div>
                </div>

                {/* Transition Arrow or Divider */}
                <div className="flex justify-center mb-24">
                    <div className="h-24 w-px bg-gradient-to-b from-red-500/50 to-primary/50" />
                </div>

                {/* Solution Phase */}
                <div className="text-center max-w-3xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold mb-6"
                    >
                        ACKLOG MCP ile <span className="text-gradient">Anında Yanıt</span>
                    </motion.h2>
                    <p className="text-xl text-muted-foreground mb-12">
                        Sorgu diliyle boğuşmak yerine sadece sorun. ACKLOG, MCP gücüyle tüm güvenlik ve operasyonel loglarınızı anında anlamlandırır, kök nedeni ve çözümü önünüze getirir.
                    </p>

                    <div className="grid sm:grid-cols-3 gap-6">
                        <div className="p-6 bg-primary/5 border border-primary/10 rounded-xl">
                            <CheckCircle2 className="w-10 h-10 text-primary mx-auto mb-4" />
                            <h3 className="font-bold mb-2">Konuşur Gibi Analiz</h3>
                            <p className="text-sm text-muted-foreground">MCP ile doğal dilde sorular sorun, derin analitik özetleri saniyeler içinde alın.</p>
                        </div>
                        <div className="p-6 bg-primary/5 border border-primary/10 rounded-xl">
                            <CheckCircle2 className="w-10 h-10 text-primary mx-auto mb-4" />
                            <h3 className="font-bold mb-2">IT Operasyon Asistanı</h3>
                            <p className="text-sm text-muted-foreground">Sistem hataları, konfig eksikleri, yedekleme ve performans sorunlarını tek noktadan yakalayın.</p>
                        </div>
                        <div className="p-6 bg-primary/5 border border-primary/10 rounded-xl">
                            <CheckCircle2 className="w-10 h-10 text-primary mx-auto mb-4" />
                            <h3 className="font-bold mb-2">Çok Daha Hızlı Çözüm</h3>
                            <p className="text-sm text-muted-foreground">Sorun tespiti (MTTD) ve çözüm süresini (MTTR) saatlerden saniyelere düşürün.</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
