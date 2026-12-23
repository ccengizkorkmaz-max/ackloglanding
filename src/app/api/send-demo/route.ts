import { NextResponse } from "next/server";
import { Resend } from "resend";
import { attributionEmailHtml, escapeHtml, getLeadAttribution, type LeadAttribution } from "@/lib/lead-attribution";
import { REGULATION_PATH, SPEC_FILE } from "@/data/siber-dayaniklilik";
import { SCORE_FILE, SELECTION_PATH } from "@/data/siem-secim";

// Initializing Resend with a fallback or conditionally to prevent build errors
const resend = new Resend(process.env.RESEND_API_KEY || "re_123");

type DemoRequest = {
    name: string;
    email: string;
    phone: string;
    company?: string;
    message?: string;
    /** Formun türü; verilmezse ya da tanınmazsa demo talebi sayılır. */
    requestType?: string;
};

type RequestCopy = {
    /** leads tablosundaki başlık */
    leadTitle: string;
    /** leads.answers.calculator: talebin hangi formdan geldiği */
    source: string;
    adminSubject: string;
    customerSubject: string;
    customerBody: string;
};

const DEMO_COPY: RequestCopy = {
    leadTitle: "Demo Talebi",
    source: "demo-request",
    adminSubject: "Yeni Demo Talebi",
    customerSubject: "Demo Talebiniz Alındı",
    customerBody: `
                    <p>ACKLOG SIEM ve Log Yönetimi platformuna gösterdiğiniz ilgi için teşekkür ederiz.</p>
                    <p>Ekibimiz en kısa sürede sizinle iletişime geçerek detaylı bir sunum planlayacaktır.</p>`,
};

const REQUEST_COPY = new Map<string, RequestCopy>([
    ["siber-dayaniklilik", {
        leadTitle: "Yönetmelik Şartname Talebi",
        source: "siber-dayaniklilik",
        adminSubject: "Yeni Yönetmelik Şartname Talebi",
        customerSubject: "SIEM ve log yönetimi şartname taslağı",
        customerBody: `
                    <p>İstediğiniz teknik şartname taslağını buradan indirebilirsiniz:
                    <a href="https://logsiem.com${SPEC_FILE}">SIEM ve log yönetimi teknik şartname taslağı (Word)</a></p>
                    <p>Yönetmelik henüz taslak. Güncel durumu ve madde madde açıklamayı
                    <a href="https://logsiem.com${REGULATION_PATH}">bu sayfada</a> bulabilirsiniz.</p>
                    <p>Kontrol listesindeki eksikleriniz için ekibimiz sizinle iletişime geçecek.</p>`,
    }],
    ["siem-secim", {
        leadTitle: "SIEM Karşılaştırma Tablosu Talebi",
        source: "siem-secim",
        adminSubject: "Yeni SIEM Karşılaştırma Tablosu Talebi",
        customerSubject: "SIEM teklif karşılaştırma tablosu",
        customerBody: `
                    <p>İstediğiniz Excel dosyasını buradan indirebilirsiniz:
                    <a href="https://logsiem.com${SCORE_FILE}">SIEM teklif karşılaştırma tablosu (Excel)</a></p>
                    <p>Şartname hazırlıyorsanız <a href="https://logsiem.com${SPEC_FILE}">teknik şartname taslağı (Word)</a> da işinize yarar.</p>
                    <p>Sorulacak 7 soru ve ürün listesi <a href="https://logsiem.com${SELECTION_PATH}">bu sayfada</a>.</p>
                    <p>Tekliflerinizi birlikte değerlendirmek isterseniz bu e-postayı yanıtlayın.</p>`,
    }],
]);

// Stores the demo request in the leads table with its UTM source, so leads can be counted per channel.
async function saveDemoLead(data: DemoRequest, attribution: LeadAttribution, copy: RequestCopy) {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!supabaseUrl || !supabaseKey) {
        console.warn("Supabase credentials not found. Demo lead not saved to DB.");
        return;
    }
    try {
        const { createClient } = await import("@supabase/supabase-js");
        const supabase = createClient(supabaseUrl, supabaseKey);
        const { error } = await supabase.from("leads").insert({
            full_name: data.name,
            company: data.company || "",
            title: copy.leadTitle,
            email: data.email,
            score: 0,
            answers: {
                phone: data.phone || "",
                message: data.message || "",
                calculator: copy.source,
                attribution,
            },
        });
        if (error) console.error("Supabase error (demo lead):", error);
    } catch (e) {
        console.error("Demo lead could not be saved to DB:", e);
    }
}

export async function POST(req: Request) {
    try {
        const { name, email, phone, company, message, requestType } = (await req.json()) as DemoRequest;
        const copy = REQUEST_COPY.get(requestType ?? "") ?? DEMO_COPY;
        const attribution = await getLeadAttribution();

        await saveDemoLead({ name, email, phone, company, message }, attribution, copy);

        if (!process.env.RESEND_API_KEY) {
            console.error("RESEND_API_KEY is missing");
            return NextResponse.json({ success: true, message: "Simulation mode: API Key missing" });
        }

        // Using verified domain logsiem.com for production emails
        const sender = "ACKLOG <info@logsiem.com>";

        // 1. Send notification email to admin
        await resend.emails.send({
            from: sender,
            to: "ccengizkorkmaz@gmail.com",
            subject: copy.adminSubject + ": " + name,
            html: `
                <h3>${copy.adminSubject}</h3>
                <p><strong>İsim:</strong> ${escapeHtml(String(name ?? ""))}</p>
                <p><strong>E-posta:</strong> ${escapeHtml(String(email ?? ""))}</p>
                <p><strong>Telefon:</strong> ${escapeHtml(String(phone ?? ""))}</p>
                ${company ? `<p><strong>Firma:</strong> ${escapeHtml(String(company))}</p>` : ""}
                ${message ? `<p><strong>Mesaj:</strong> ${escapeHtml(String(message))}</p>` : ""}
                ${attributionEmailHtml(attribution)}
            `,
        });

        // 2. Send confirmation to user
        // This will FAIL if sender is 'onboarding@resend.dev' and 'email' is not ccengizkorkmaz@gmail.com
        try {
            await resend.emails.send({
                from: sender,
                to: email,
                subject: copy.customerSubject,
                html: `
                    <h3>Merhaba ${escapeHtml(String(name ?? ""))},</h3>${copy.customerBody}
                    <br/>
                    <p>Saygılarımızla,<br/>ACKLOG Ekibi</p>
                `,
            });
        } catch (e) {
            console.error("Customer email failed (likely due to Resend Test Mode):", e);
            // We don't throw here so the admin still gets the notification
        }

        return NextResponse.json({ success: true, message: "Emails sent successfully" });
    } catch (error) {
        console.error("Error in send-demo API:", error);
        return NextResponse.json(
            { success: false, error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
