/**
 * Business identity.
 *
 * Every business name, phone number, email address and policy link on the
 * page comes from this file. Nothing is hard-coded in the components.
 *
 * The name shown here must be the same name that appears in your ads and the
 * same name your agents say when they answer the phone.
 */

export interface SiteConfig {
  /** Business name shown on the page. */
  name: string;
  /** Short line shown next to the name. */
  descriptor: string;
  /** Company that operates the business. Leave "" to hide it. */
  legalName: string;
  phone: {
    /** +18889100597 */
    e164: string;
    /** (888) 910-0597 */
    display: string;
    /** tel:+18889100597 */
    href: string;
  };
  /** Leave "" to hide it. */
  email: string;
  /** Call hours, for example "Open 24 hours, 7 days a week". Leave "" to hide it. */
  hours: string;
  /** Postal address on one line. Leave "" to hide it. */
  address: string;
  links: {
    /** Where "Explore Flight Options" goes. Leave "" to scroll to the flight section instead. */
    onlineSearch: string;
    about: string;
    contact: string;
    privacy: string;
    terms: string;
    /** Leave "" to hide the footer link until the page exists. */
    bookingPolicies: string;
  };
  /** Shown in the footer on every screen size. */
  disclosure: string;
}

function clean(value: string | undefined): string {
  return (value ?? "").trim();
}

/** Accepts "+1 (888) 910-0597", "888-910-0597", "18889100597" and so on. */
function toE164(input: string): string {
  const digits = input.replace(/\D/g, "");
  if (digits.length === 10) return `+1${digits}`;
  return `+${digits}`;
}

function toDisplay(e164: string): string {
  const us = /^\+1(\d{3})(\d{3})(\d{4})$/.exec(e164);
  return us ? `(${us[1]}) ${us[2]}-${us[3]}` : e164;
}

// Defaults taken from the live cheapticketsdeal.com site.
// Override them with NEXT_PUBLIC_BUSINESS_NAME and NEXT_PUBLIC_PHONE_NUMBER.
const name = clean(process.env.NEXT_PUBLIC_BUSINESS_NAME) || "CheapTicketsDeal";
const phoneE164 = toE164(clean(process.env.NEXT_PUBLIC_PHONE_NUMBER) || "+18889100597");

if (phoneE164.length < 11) {
  throw new Error(
    "The phone number is not valid. Check NEXT_PUBLIC_PHONE_NUMBER or the default in src/config/site.ts.",
  );
}

export const site: SiteConfig = {
  name,
  descriptor: "Independent travel agency",
  legalName: "Aerodrome Flyers Technology LTD",
  phone: {
    e164: phoneE164,
    display: toDisplay(phoneE164),
    href: `tel:${phoneE164}`,
  },
  email: "support@cheapticketsdeal.com",
  hours: "",
  address: "",
  links: {
    onlineSearch: "https://www.cheapticketsdeal.com/",
    about: "https://www.cheapticketsdeal.com/about",
    contact: "https://www.cheapticketsdeal.com/contact",
    privacy: "https://www.cheapticketsdeal.com/privacy-policy",
    terms: "https://www.cheapticketsdeal.com/terms-and-conditions",
    bookingPolicies: "",
  },
  disclosure:
    "We are an independent travel agency and are not affiliated with, endorsed by, or acting on behalf of Expedia Group or its brands.",
};
