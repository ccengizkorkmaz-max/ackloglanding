"use client";

import { useState } from "react";
import { CheckCircle2, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackLead } from "@/lib/track-lead";
import { SPEC_FILE } from "@/data/siber-dayaniklilik";
import { SCORE_FILE, needs } from "@/data/siem-secim";

const inputClass =
    "w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500";

export function OfferBuilder() {
    const [picked, setPicked] = useState<Record<string, boolean>>({});
    const [form, setForm] = useState({ name: "", email: "", company: "", phone: "" });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    const active = needs.filter((n) => picked[n.id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");
        try {
            const response = await fetch("/api/send-demo", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...form,
                    requestType: "siem-secim",
                    message: active.length === 0 ? "Durum seçilmedi." : `Durumu: ${active.map((n) => n.label).join(" | ")}`,
                }),
            });
            if (!response.ok) throw new Error("send failed");
            trackLead("siem-secim");
            setStatus("success");
        } catch {
            setStatus("error");
        }
    };

    return (
        <div>
            <fieldset>
                <legend className="sr-only">Sizin için geçerli olan durumlar</legend>
                <div className="grid gap-2 sm:grid-cols-2">
                    {needs.map((n) => (
                        <label
                            key={n.id}
                            className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-base transition-colors ${
                                picked[n.id] ? "border-blue-500 bg-blue-950/40 text-white" : "border-slate-800 text-slate-200 hover:border-slate-600"
                            }`}
                        >
                            <input
                                type="checkbox"
                                className="h-5 w-5 shrink-0 accent-blue-500"
                                checked={Boolean(picked[n.id])}
                                onChange={(e) => setPicked({ ...picked, [n.id]: e.target.checked })}
                            />
                            {n.label}
                        </label>
                    ))}
                </div>
            </fieldset>

            <div className="mt-6" aria-live="polite">
                {active.length > 0 && (
                    <>
                        <h3 className="mb-3 font-semibold text-white">Teklif isterken bunları yazın</h3>
                        <ul className="list-disc space-y-2 pl-6 text-slate-200">
                            {active.map((n) => (<li key={n.id}>{n.clause}</li>))}
                        </ul>
                    </>
                )}
            </div>

            <div id="tablo" className="mt-10 scroll-mt-28 rounded-2xl border border-blue-500/30 bg-blue-950/20 p-6 md:p-8">
                {status === "success" ? (
                    <div role="status">
                        <p className="flex items-center gap-2 text-xl font-bold text-white">
                            <CheckCircle2 className="h-6 w-6 text-green-400" /> Talebiniz bize ulaştı
                        </p>
                        <p className="mt-2 text-slate-300">
                            Excel tablosunu şimdi indirebilirsiniz. Şartname hazırlıyorsanız Word taslağı da işinize yarar.
                        </p>
                        <div className="mt-5 flex flex-wrap gap-3">
                            <a href={SCORE_FILE} download
                                className="inline-flex h-12 items-center rounded-lg bg-blue-600 px-6 font-semibold text-white hover:bg-blue-700">
                                <Download className="mr-2 h-5 w-5" /> Excel tablosunu indir
                            </a>
                            <a href={SPEC_FILE} download
                                className="inline-flex h-12 items-center rounded-lg border border-slate-600 px-6 font-semibold text-slate-200 hover:border-slate-400">
                                <Download className="mr-2 h-5 w-5" /> Şartname taslağını indir
                            </a>
                        </div>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <h3 className="text-xl font-bold text-white">Üç teklifi yan yana koyan Excel tablosu</h3>
                        <p className="mt-2 text-base text-slate-300">
                            Puan kartı, üç yıllık maliyet hesabı ve deneme testi formu. Markadan bağımsızdır, ağırlıkları kendiniz değiştirirsiniz.
                            Yukarıda işaretledikleriniz talebinize eklenir.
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
                            {status === "loading" ? (<><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Gönderiliyor</>) : "Excel tablosunu al"}
                        </Button>
                        <p className="mt-3 text-sm text-slate-400">Bilgilerinizi bu talebe dönüş yapmak için kullanırız.</p>
                    </form>
                )}
            </div>
        </div>
    );
}
