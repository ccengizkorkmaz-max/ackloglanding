"use client";

import { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileCheck, Info, ShieldAlert, CheckCircle } from "lucide-react";

interface ChecklistItem {
  id: string;
  text: string;
  weight: number;
}

export default function FiftySixFiftyOneChecklistPage() {
  const [items, setItems] = useState<ChecklistItem[]>([
    { id: "internet_trafigi", text: "İç ağda dağıtılan IP adresi, kullanım başlangıç ve bitiş zamanı ile cihazın MAC adresi kaydediliyor (DHCP)", weight: 20 },
    { id: "hedef_ip", text: "Kullanıcının bağlandığı hedef IP adresi kaydediliyor (firewall'da yalnız engellenen değil, izin verilen trafik de loglanıyor)", weight: 15 },
    { id: "nat_loglari", text: "NAT yapılıyorsa kullanıcıya düşen gerçek IP ve port bilgisi kaydediliyor", weight: 15 },
    { id: "retention", text: "Erişim kayıtları elektronik ortamda, kendi sistemlerinizde iki yıl saklanıyor", weight: 20 },
    { id: "butunluk", text: "Kayıtların bütünlüğünü teyit eden değer (ör. SHA-256 hash) her gün üretilip iki yıl saklanıyor (ticari toplu kullanım sağlayıcılar için yönetmelik şartı)", weight: 10 },
    { id: "filtre_tanimlama", text: "İçerik filtreleme kullanılıyor; kamuya açık alanlarda kullanıcılar kısa mesaj ve benzeri yöntemlerle tanımlanıyor", weight: 10 },
    { id: "tatbikat", text: "Cihaz saatleri NTP ile eşit ve \"bu IP o saatte kimdeydi?\" tatbikatı düzenli yapılıyor", weight: 10 }
  ]);

  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const handleToggle = (id: string) => {
    setCheckedIds(
      checkedIds.includes(id)
        ? checkedIds.filter(item => item !== id)
        : [...checkedIds, id]
    );
  };

  const totalScore = items.reduce((acc, curr) => {
    if (checkedIds.includes(curr.id)) {
      return acc + curr.weight;
    }
    return acc;
  }, 0);

  const getEvaluation = (score: number) => {
    if (score === 100) return { title: "Temel Kalemler Tamam", desc: "Yönetmelikteki erişim kaydı kalemlerini ve saklama şartını karşılıyorsunuz. Kayıtların gerçekten işe yaradığını \"bu IP kimdeydi?\" tatbikatıyla düzenli olarak test etmeye devam edin.", color: "text-green-400 border-green-500/20 bg-green-500/5" };
    if (score >= 60) return { title: "Eksik Kalemler Var", desc: "Bazı kayıt kalemleri eksik. Zincirin tek bir halkası eksikse, bir IP adresi sorulduğunda o işlemin hangi cihazdan çıktığını gösteremezsiniz.", color: "text-yellow-400 border-yellow-500/20 bg-yellow-500/5" };
    return { title: "Ciddi Eksikler Var", desc: "Erişim kayıtlarının önemli bir kısmı tutulmuyor ya da saklanmıyor. 5651 sayılı Kanun ve İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik kapsamındaki yükümlülüklerinizi gözden geçirin.", color: "text-red-400 border-red-500/20 bg-red-500/5" };
  };

  const evalResult = getEvaluation(totalScore);

  return (
    <main className="min-h-screen bg-slate-950 flex flex-col justify-between">
      <Navbar />

      <div className="container mx-auto px-4 py-28 flex-1 max-w-5xl">
        <Link href="/araclar" className="inline-flex items-center gap-2 text-slate-400 hover:text-blue-400 mb-8 transition-colors group text-sm font-semibold">
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" /> Tüm Araçlara Dön
        </Link>

        <header className="mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-xs font-bold text-green-400 uppercase tracking-wider mb-4">
            <FileCheck className="w-3.5 h-3.5" />
            5651 Kontrol Listesi
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
            5651 Sayılı Kanun Kontrol Listesi
          </h1>
          <p className="text-slate-400 text-lg max-w-3xl leading-relaxed">
            İnternet toplu kullanım sağlayıcıları için yönetmeliğin istediği erişim kaydı kalemlerini ve saklama şartlarını interaktif olarak kontrol edin.
          </p>
        </header>

        {/* Brand statement */}
        <div className="mb-8 p-4 rounded-xl bg-blue-950/10 border border-blue-900/20 text-xs text-slate-400 max-w-4xl leading-relaxed">
          Logsiem.com, ACKLOG premium partneri BTPROSES tarafından yayınlanır. ACKLOG, BTRİSK tarafından geliştirilen yerli SIEM ve log yönetimi çözümüdür.
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Checklist */}
          <div className="lg:col-span-7 space-y-4">
            <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 backdrop-blur-sm space-y-4">
              <h3 className="text-lg font-bold text-white mb-4 border-b border-slate-800 pb-3">Denetim Listesi</h3>

              {items.map((item) => {
                const isChecked = checkedIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    onClick={() => handleToggle(item.id)}
                    className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer flex items-start gap-4 ${isChecked ? "bg-green-500/10 border-green-500/30 text-white" : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"}`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => {}} // Controlled by parent div click
                      className="mt-1 text-green-500 rounded border-slate-800 bg-slate-950 focus:ring-green-500 accent-green-500 shrink-0"
                    />
                    <div className="flex-1">
                      <span className={`text-sm font-semibold block ${isChecked ? "text-slate-100" : "text-slate-300"}`}>
                        {item.text}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 text-center relative overflow-hidden">
              <span className="text-xs font-mono font-bold tracking-widest text-slate-500 block mb-2 uppercase">5651 Uyum Yüzdesi</span>
              <div className="text-6xl font-black text-white tracking-tighter mb-4">
                %{totalScore}
              </div>
              <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden mb-6">
                <div
                  className="bg-green-500 h-full transition-all duration-500"
                  style={{ width: `${totalScore}%` }}
                />
              </div>

              <div className={`p-4 rounded-xl border text-left ${evalResult.color}`}>
                <h4 className="text-sm font-bold mb-1 flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4" /> {evalResult.title}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">{evalResult.desc}</p>
              </div>
            </div>

            {/* How ACKLOG helps */}
            <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 backdrop-blur-sm space-y-4">
              <h4 className="text-sm font-bold text-white mb-2">ACKLOG 5651 Otomasyonu</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                ACKLOG; firewall, DHCP ve hotspot loglarını kaynak ve biçim ne olursa olsun toplar ve bir kaynaktan log gelmezse alarm üretir. 5651 için log dosyalarını kendi imzasıyla imzalar ve SHA-256 hash değerini hesaplar. TÜBİTAK Kamu SM zaman damgası isteğe bağlıdır; kendi Kamu SM hesabınızla kullanılır.
              </p>
              <div className="p-4 rounded-xl bg-green-500/5 border border-green-500/10 text-xs text-slate-400 leading-relaxed flex gap-2">
                <Info className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Dayanak:</strong> 5651 sayılı Kanun ve İnternet Toplu Kullanım Sağlayıcıları Hakkında Yönetmelik (RG 11.04.2017). 7590 sayılı Kanunla (RG 31.07.2026) yetki Siber Güvenlik Başkanlığına geçti; yeni düzenleme çıkana kadar mevcut yönetmelik uygulanıyor. Bu liste hukuki görüş değildir.
                </span>
              </div>

              <Link href="/demo-talep" className="block w-full pt-2">
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-5 rounded-xl">
                  5651 Danışmanlığı Talep Et
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
