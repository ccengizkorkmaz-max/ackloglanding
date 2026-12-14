"use client";

import { useEffect } from "react";
import {
    ATTRIBUTION_COOKIE,
    ATTRIBUTION_MAX_AGE_SECONDS,
    cleanTouch,
    parseAttribution,
    serializeAttribution,
    type Touch,
} from "@/lib/attribution";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

function readCookie(name: string): string | undefined {
    const prefix = `${name}=`;
    return document.cookie
        .split("; ")
        .find((part) => part.startsWith(prefix))
        ?.slice(prefix.length);
}

function externalReferrerHost(): string | undefined {
    if (!document.referrer) return undefined;
    try {
        const host = new URL(document.referrer).hostname;
        return host && host !== window.location.hostname ? host : undefined;
    } catch {
        return undefined;
    }
}

// Records the visitor's first and latest campaign touch (UTM parameters or an external referrer)
// so lead forms can report where each lead came from. Runs once per full page load.
export function AttributionTracker() {
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const touch: Touch = {};
        for (const key of UTM_KEYS) {
            const value = params.get(key);
            if (value) touch[key] = value;
        }
        const referrer = externalReferrerHost();
        if (referrer) touch.referrer = referrer;

        const isCampaignTouch = Object.keys(touch).length > 0;
        const stored = parseAttribution(readCookie(ATTRIBUTION_COOKIE));
        if (stored && !isCampaignTouch) return;

        touch.landing_page = window.location.pathname;
        touch.date = new Date().toISOString();

        // cleanTouch trims each value, so long UTM values cannot push the cookie past the browser's 4 KB limit.
        const current = cleanTouch(touch);
        const next = { first: stored?.first ?? current, last: current };
        const secure = window.location.protocol === "https:" ? "; Secure" : "";
        document.cookie = `${ATTRIBUTION_COOKIE}=${serializeAttribution(next)}; Max-Age=${ATTRIBUTION_MAX_AGE_SECONDS}; Path=/; SameSite=Lax${secure}`;
    }, []);

    return null;
}
