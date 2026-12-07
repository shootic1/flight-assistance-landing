import Script from "next/script";
import { site } from "@/config/site";
import { tracking } from "@/lib/analytics";

/**
 * Loads Google Tag Manager, or Google's tag (GA4 + Google Ads) when there is
 * no GTM container. Nothing loads until an ID is set. See .env.example.
 *
 * Phone calls: when a Google Ads ID and a call conversion label are set, the
 * page turns on Google's website call tracking. Google swaps the number on
 * the page for a forwarding number for visitors who came from an ad, and
 * counts a conversion only when a call actually connects.
 */
export function AnalyticsScripts() {
  const { gtmId, ga4Id, adsId, adsCallLabel } = tracking;

  if (gtmId) {
    return (
      <Script
        id="gtm-loader"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`,
        }}
      />
    );
  }

  const loaderId = ga4Id || adsId;
  if (!loaderId) return null;

  const lines = [
    "window.dataLayer = window.dataLayer || [];",
    "function gtag(){dataLayer.push(arguments);}",
    "gtag('js', new Date());",
  ];
  if (ga4Id) lines.push(`gtag('config', '${ga4Id}');`);
  if (adsId) lines.push(`gtag('config', '${adsId}');`);
  if (adsId && adsCallLabel) {
    lines.push(
      `gtag('config', '${adsId}/${adsCallLabel}', { phone_conversion_number: ${JSON.stringify(site.phone.display)} });`,
    );
  }

  return (
    <>
      <Script
        id="gtag-loader"
        src={`https://www.googletagmanager.com/gtag/js?id=${loaderId}`}
        strategy="afterInteractive"
      />
      <Script
        id="gtag-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: lines.join("\n") }}
      />
    </>
  );
}

/** Google Tag Manager's fallback for browsers with JavaScript turned off. */
export function GtmNoScript() {
  if (!tracking.gtmId) return null;

  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${tracking.gtmId}`}
        height="0"
        width="0"
        title="Google Tag Manager"
        style={{ display: "none", visibility: "hidden" }}
      />
    </noscript>
  );
}
