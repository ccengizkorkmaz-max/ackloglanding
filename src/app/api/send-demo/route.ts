import { NextResponse } from "next/server";
import { Resend } from "resend";
import { attributionEmailHtml, escapeHtml, getLeadAttribution, type LeadAttribution } from "@/lib/lead-attribution";

// Initializing Resend with a fallback or conditionally to prevent build errors
const resend = new Resend(process.env.RESEND_API_KEY || "re_123");

type DemoRequest = {
    name: string;
    email: string;
    phone: string;
    company?: string;
    message?: string;
};

// Stores the demo request in the leads table with its UTM source, so leads can be counted per channel.
async function saveDemoLead(data: DemoRequest, attribution: LeadAttribution) {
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
            title: "Demo Talebi",
            email: data.email,
            score: 0,
            answers: {
                phone: data.phone || "",
                message: data.message || "",
                calculator: "demo-request",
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
        const { name, email, phone, company, message } = (await req.json()) as DemoRequest;
        const attribution = await getLeadAttribution();

        await saveDemoLead({ name, email, phone, company, message }, attribution);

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
            subject: "Yeni Demo Talebi: " + name,
            html: `
                <h3>Yeni Demo Talebi</h3>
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
                subject: "Demo Talebiniz Alındı",
                html: `
                    <h3>Merhaba ${name},</h3>
                    <p>ACKLOG SIEM ve Log Yönetimi platformuna gösterdiğiniz ilgi için teşekkür ederiz.</p>
                    <p>Ekibimiz en kısa sürede sizinle iletişime geçerek detaylı bir sunum planlayacaktır.</p>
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
