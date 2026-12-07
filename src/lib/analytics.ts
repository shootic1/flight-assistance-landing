/**
 * Tracking IDs and the one function the page uses to report events.
 *
 * What gets tracked:
 *   - Page visits            -> sent automatically by GA4 / GTM.
 *   - Call button clicks     -> "call_button_click" event (engagement only).
 *   - Other engagement       -> "explore_options_click", "nav_click", "email_click", "footer_link_click".
 *   - Real phone calls       -> Google Ads "Calls from a website" conversion,
 *                               which uses a Google forwarding number and only
 *                               counts calls that actually connect.
 *
 * A button click is never reported as a completed phone call.
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Ignores anything that does not look like a real ID, so a typo can't break the page. */
function pick(value: string | undefined, pattern: RegExp): string {
  const trimmed = (value ?? "").trim();
  return pattern.test(trimmed) ? trimmed : "";
}

export const tracking = {
  /** Google Tag Manager container, GTM-XXXXXXX */
  gtmId: pick(process.env.NEXT_PUBLIC_GTM_ID, /^GTM-[A-Z0-9]+$/),
  /** Google Analytics 4 measurement ID, G-XXXXXXXXXX */
  ga4Id: pick(process.env.NEXT_PUBLIC_GA4_ID, /^G-[A-Z0-9]+$/),
  /** Google Ads conversion ID, AW-XXXXXXXXXX */
  adsId: pick(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID, /^AW-[0-9]+$/),
  /** Label of the "Calls from a website" conversion action */
  adsCallLabel: pick(process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL, /^[A-Za-z0-9_-]+$/),
};

export type EventParams = Record<string, string | number | boolean | undefined>;

export function trackEvent(name: string, params: EventParams = {}): void {
  if (typeof window === "undefined") return;

  // With GTM, events go to the data layer. Create a "Custom Event" trigger in
  // GTM with the same event name to forward them to GA4.
  if (tracking.gtmId) {
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push({ event: name, ...params });
    return;
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
}
