"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackLead } from "@/lib/track-lead";
import {
    SPEC_FILE,
    groupTier,
    readinessGroups,
    readinessItems,
    type ReadinessGroup,
} from "@/data/siber-dayaniklilik";

const inputClass =
    "w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500";

export function Readiness() {
    const [group, setGroup] = useState<ReadinessGroup>("diger");
    const [done, setDone] = useState<Record<string, boolean>>({});
    const [form, setForm] = useState({ name: "", email: "", company: "", phone: "" });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    const items = useMemo(() => readinessItems.filter((item) => item.min <= groupTier[group]), [group]);
    const ready = items.filter((item) => done[item.id]);
    const missing = items.filter((item) => !done[item.id]);
    const groupLabel = readinessGroups.find((g) => g.id === group)?.label ?? "";

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");
        try {
            const response = await fetch("/api/send-demo", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...form,
                    requestType: "siber-dayaniklilik",
                    // Hiç işaretlenmemiş liste "hepsi eksik" anlamına gelmez; satış ekibi yanlış okumasın.
                    message:
                        ready.length === 0
                            ? `Grup: ${groupLabel}. Kontrol listesi doldurulmadı.`
                            : `Grup: ${groupLabel}. Hazır: ${ready.length}/${items.length}. Eksik: ${missing.map((m) => `${m.article} ${m.text}`).join(" | ") || "yok"}`,
                }),
            });
            if (!response.ok) throw new Error("send failed");
            trackLead("siber-dayaniklilik");
            setStatus("success");
        } catch {
            setStatus("error");
        }
    };

    return (
        <div>
            <fieldset>
                <legend className="mb-3 text-sm font-semibold text-slate-200">Hangi gruptasınız?</legend>
                <div className="flex flex-wrap gap-2">
                    {readinessGroups.map((g) => (
                        <button
                            key={g.id}
                            type="button"
                            aria-pressed={group === g.id}
                            onClick={() => setGroup(g.id)}
                            className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                                group === g.id
                                    ? "border-blue-500 bg-blue-600 text-white"
                                    : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
                            }`}
                        >
                            {g.label}
                        </button>
                    ))}
                </div>
                {group === "diger" && (
                    <p className="mt-3 text-sm text-slate-400">
                        Grubunuz belli değilse SOME yükümlüsü gibi hazırlanın; liste buna göre açıldı.
                    </p>
                )}
            </fieldset>

            <ul className="mt-6 divide-y divide-slate-800 rounded-xl border border-slate-800">
                {items.map((item) => (
                    <li key={item.id}>
                        <label className="flex cursor-pointer items-start gap-3 px-4 py-3 hover:bg-slate-900/60">
                            <input
                                type="checkbox"
                                className="mt-1 h-5 w-5 shrink-0 accent-blue-500"
                                checked={Boolean(done[item.id])}
                                onChange={(e) => setDone({ ...done, [item.id]: e.target.checked })}
                            />
                            <span className="flex-1 text-slate-200">{item.text}</span>
                            <span className="shrink-0 pt-0.5 text-sm text-slate-400">{item.article}</span>
                        </label>
                    </li>
                ))}
            </ul>

            <p className="mt-4 text-lg font-semibold text-white" aria-live="polite">
                {ready.length} / {items.length} madde hazır
                {ready.length > 0 && missing.length > 0 && (
                    <span className="font-normal text-slate-400">, {missing.length} madde eksik</span>
                )}
            </p>

            <div id="sartname" className="mt-10 scroll-mt-28 rounded-2xl border border-blue-500/30 bg-blue-950/20 p-6 md:p-8">
                {status === "success" ? (
                    <div role="status">
                        <p className="flex items-center gap-2 text-xl font-bold text-white">
                            <CheckCircle2 className="h-6 w-6 text-green-400" /> Talebiniz bize ulaştı
                        </p>
                        <p className="mt-2 text-slate-300">
                            Şartname taslağını şimdi indirebilirsiniz. Eksik maddeler için sizinle iletişime geçeceğiz.
                        </p>
                        <a href={SPEC_FILE} download
                            className="mt-5 inline-flex h-12 items-center rounded-lg bg-blue-600 px-6 font-semibold text-white hover:bg-blue-700">
                            <Download className="mr-2 h-5 w-5" /> Word dosyasını indir
                        </a>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <h3 className="text-xl font-bold text-white">Şartname taslağını alın, eksiklerinizi konuşalım</h3>
                        <p className="mt-2 text-slate-300">
                            Word dosyasında yönetmelik maddelerine bağlanmış, markadan bağımsız teknik şartname maddeleri var.
                            Listede işaretledikleriniz talebinize eklenir.
                        </p>
                        <div className="mt-5 grid gap-4 sm:grid-cols-2">
                            <label className="block text-sm text-slate-300">
                                <span className="mb-1.5 block">Ad soyad</span>
                                <input required type="text" autoComplete="name" className={inputClass} value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })} />
                            </label>
                            <label className="block text-sm text-slate-300">
                                <span className="mb-1.5 block">İş e-postası</span>
                                <input required type="email" autoComplete="email" className={inputClass} value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })} />
                            </label>
                            <label className="block text-sm text-slate-300">
                                <span className="mb-1.5 block">Kurum</span>
                                <input required type="text" autoComplete="organization" className={inputClass} value={form.company}
                                    onChange={(e) => setForm({ ...form, company: e.target.value })} />
                            </label>
                            <label className="block text-sm text-slate-300">
                                <span className="mb-1.5 block">Telefon (isteğe bağlı)</span>
                                <input type="tel" autoComplete="tel" className={inputClass} value={form.phone}
                                    onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                            </label>
                        </div>
                        {status === "error" && (
                            <p role="alert" className="mt-4 text-sm text-red-400">
                                Talep gönderilemedi. Tekrar deneyin ya da info@logsiem.com adresine yazın.
                            </p>
                        )}
                        <Button type="submit" disabled={status === "loading"}
                            className="mt-5 h-12 bg-blue-600 px-6 text-base font-semibold text-white hover:bg-blue-700">
                            {status === "loading" ? (<><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Gönderiliyor</>) : "Şartname taslağını al"}
                        </Button>
                        <p className="mt-3 text-sm text-slate-400">Bilgilerinizi bu talebe dönüş yapmak için kullanırız.</p>
                    </form>
                )}
            </div>
        </div>
    );
}
