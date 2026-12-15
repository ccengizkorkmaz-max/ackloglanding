// Sends GA4's recommended generate_lead event after a lead form is saved, so GA4 can count
// leads per traffic source (for example utm_source=youtube). GA4 adds the page and the
// session's source to the event itself; form_name says which form it was.
type Gtag = (command: "event", eventName: string, params: Record<string, string>) => void;

export function trackLead(formName: string) {
    if (typeof window === "undefined") return;
    const gtag = (window as unknown as { gtag?: Gtag }).gtag;
    if (typeof gtag !== "function") return;
    gtag("event", "generate_lead", { form_name: formName });
}
