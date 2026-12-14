import { cookies, headers } from "next/headers";
import { ATTRIBUTION_COOKIE, describeTouch, parseAttribution, type Attribution } from "@/lib/attribution";

export type LeadAttribution = Attribution & {
    // The page the form was submitted from, e.g. "/mcp".
    form_page?: string;
};

// Reads the visitor's UTM source for a lead. Call it from a server action or route handler.
export async function getLeadAttribution(): Promise<LeadAttribution> {
    const cookieStore = await cookies();
    const headerStore = await headers();
    const attribution: LeadAttribution = parseAttribution(cookieStore.get(ATTRIBUTION_COOKIE)?.value) ?? {};

    const referer = headerStore.get("referer");
    const host = headerStore.get("host");
    if (referer && host) {
        try {
            const url = new URL(referer);
            if (url.host === host) attribution.form_page = url.pathname.slice(0, 200);
        } catch {
            // Ignore a malformed referer header.
        }
    }
    return attribution;
}

export function escapeHtml(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function touchLine(label: string, touch: Attribution["first"]): string {
    const where = touch?.landing_page ? `, giriş: ${touch.landing_page}` : "";
    const when = touch?.date ? `, ${touch.date.slice(0, 10)}` : "";
    return `<p><strong>${label}:</strong> ${escapeHtml(describeTouch(touch) + where + when)}</p>`;
}

// The lead source block for admin notification emails.
export function attributionEmailHtml(attribution: LeadAttribution): string {
    return `
        <h4>Lead Kaynağı</h4>
        ${touchLine("İlk temas", attribution.first)}
        ${touchLine("Son temas", attribution.last)}
        <p><strong>Form sayfası:</strong> ${escapeHtml(attribution.form_page || "(bilinmiyor)")}</p>
    `;
}
