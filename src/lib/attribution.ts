// Lead source attribution shared by the browser tracker and the server-side lead handlers.
// The tracker stores where a visitor first and last came from in a first-party cookie;
// lead handlers read it back so every lead carries its UTM source.

export const ATTRIBUTION_COOKIE = "ls_attr";
export const ATTRIBUTION_MAX_AGE_SECONDS = 60 * 60 * 24 * 180;

export const TOUCH_KEYS = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "referrer",
    "landing_page",
    "date",
] as const;

export type Touch = Partial<Record<(typeof TOUCH_KEYS)[number], string>>;

export type Attribution = {
    first?: Touch;
    last?: Touch;
};

const MAX_VALUE_LENGTH = 120;

function cleanValue(value: unknown): string | undefined {
    if (typeof value !== "string") return undefined;
    const cleaned = value.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, MAX_VALUE_LENGTH);
    return cleaned || undefined;
}

export function cleanTouch(value: unknown): Touch | undefined {
    if (!value || typeof value !== "object") return undefined;
    const source = value as Record<string, unknown>;
    const touch: Touch = {};
    for (const key of TOUCH_KEYS) {
        const cleaned = cleanValue(source[key]);
        if (cleaned) touch[key] = cleaned;
    }
    return Object.keys(touch).length ? touch : undefined;
}

export function parseAttribution(raw: string | undefined | null): Attribution | null {
    if (!raw) return null;
    try {
        const parsed = JSON.parse(decodeURIComponent(raw));
        const first = cleanTouch(parsed?.first);
        const last = cleanTouch(parsed?.last);
        if (!first && !last) return null;
        return { first, last };
    } catch {
        return null;
    }
}

export function serializeAttribution(attribution: Attribution): string {
    return encodeURIComponent(JSON.stringify(attribution));
}

// "youtube / video / video-01 / description", or the referrer host, or "(doğrudan)".
export function describeTouch(touch: Touch | undefined): string {
    if (!touch) return "(bilinmiyor)";
    const utm = [touch.utm_source, touch.utm_medium, touch.utm_campaign, touch.utm_content, touch.utm_term]
        .filter(Boolean)
        .join(" / ");
    return utm || touch.referrer || "(doğrudan)";
}
