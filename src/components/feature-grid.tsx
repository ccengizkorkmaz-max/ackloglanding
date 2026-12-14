"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Sparkles, BarChart3, Cpu, ServerCog } from "lucide-react";

const features = [
    {
        title: "MCP Doğal Dil & AI Analitik Asistanı",
        description: "Karmaşık sorgu dilleri yazmadan konuşur gibi sorular sorun. Güvenlik tehditlerinden sistem hatalarına, yedeklemelerden performans değerlerine kadar tüm loglarınızdan saniyeler içinde derin analitik yanıtlar alın.",
        icon: Sparkles,
        className: "lg:col-span-2 lg:row-span-2 bg-gradient-to-br from-cyan-500/20 via-primary/20 to-indigo-500/20 border-cyan-500/30",
        iconColor: "text-cyan-400"
    },
    {
        title: "IT Operasyon & Sağlık İzleme",
        description: "Sistem hataları, konfigürasyon eksikleri, başarısız yedeklemeler ve CPU/disk performans darboğazlarını anında yakalayın.",
        icon: ServerCog,
        className: "bg-secondary/50",
        iconColor: "text-emerald-400"
    },
    {
        title: "Gerçek Zamanlı Tehdit Tespiti",
        description: "Saniyeler içinde korelasyon kuralları çalıştırın ve siber tehditleri yayılmadan engelleyin.",
        icon: Zap,
        className: "bg-secondary/50",
        iconColor: "text-yellow-400"
    },
    {
        title: "KVKK & 5651 Uyumlu Loglama",
        description: "Yasal gerekliliklere tam uyumlu, zaman damgalı ve imzalı log arşivleme.",
        icon: Shield,
        className: "bg-secondary/50",
        iconColor: "text-primary"
    },
    {
        title: "No-Code Parsing & Sınırsız Ölçek",
        description: "Regex yazmadan sürükle-bırak ile log formatlarını tanımlayın, cluster mimarisiyle petabyte ölçeğinde analiz yapın.",
        icon: BarChart3,
        className: "bg-secondary/50",
        iconColor: "text-purple-400"
    },
];

export function FeatureGrid() {
    return (
        <section className="py-24 bg-background relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        Güvenlik ve IT Operasyonlarınız İçin <span className="text-gradient">Eksiksiz Güç</span>
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Geleneksel SIEM çözümlerinin hantallığını ve karmaşık sorgu dillerini unutun. ACKLOG, hem SOC hem de IT operasyon ekipleri için tasarlandı.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[minmax(180px,auto)]">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className={`p-8 rounded-2xl border border-white/5 hover:border-primary/20 transition-colors group relative overflow-hidden ${feature.className}`}
                        >
                            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                                <feature.icon className="w-24 h-24" />
                            </div>

                            <div className="relative z-10 h-full flex flex-col justify-between">
                                <div className={`p-3 rounded-lg w-fit mb-4 bg-black/20 backdrop-blur-sm ${feature.iconColor}`}>
                                    <feature.icon className="w-8 h-8" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{feature.title}</h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
