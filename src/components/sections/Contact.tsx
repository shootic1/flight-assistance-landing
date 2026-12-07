import { Building2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";
import { CallPass } from "@/components/ui/CallPass";
import { Container } from "@/components/ui/Container";
import { TrackedLink } from "@/components/ui/TrackedLink";

export function Contact() {
  const linkClass =
    "inline-block py-1 font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-sun-500";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="on-dark relative overflow-hidden bg-navy-900 py-20 text-white lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-56 left-[-14rem] size-[40rem] rounded-full bg-jet-500/15 blur-3xl"
      />

      <Container className="relative grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-20">
        <div>
          <h2
            id="contact-heading"
            className="font-display text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl"
          >
            Call our travel team
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-jet-100">
            Ready to look at flights? Call {site.name} and a travel agent will help you search and
            book.
          </p>

          <ul className="mt-9 space-y-5 text-lg">
            <li className="flex items-start gap-4">
              <Phone aria-hidden="true" className="mt-1 size-5 shrink-0 text-sun-500" />
              <span>
                <span className="block text-sm text-jet-200">Phone</span>
                <TrackedLink
                  href={site.phone.href}
                  event="call_button_click"
                  params={{ cta_location: "contact_details" }}
                  className={`tabular-nums ${linkClass}`}
                >
                  {site.phone.display}
                </TrackedLink>
              </span>
            </li>
            {site.email ? (
              <li className="flex items-start gap-4">
                <Mail aria-hidden="true" className="mt-1 size-5 shrink-0 text-sun-500" />
                <span className="min-w-0">
                  <span className="block text-sm text-jet-200">Email</span>
                  <TrackedLink
                    href={`mailto:${site.email}`}
                    event="email_click"
                    params={{ cta_location: "contact_details" }}
                    className={`break-all ${linkClass}`}
                  >
                    {site.email}
                  </TrackedLink>
                </span>
              </li>
            ) : null}
            {site.hours ? (
              <li className="flex items-start gap-4">
                <Clock aria-hidden="true" className="mt-1 size-5 shrink-0 text-sun-500" />
                <span>
                  <span className="block text-sm text-jet-200">Call hours</span>
                  {site.hours}
                </span>
              </li>
            ) : null}
            {site.address ? (
              <li className="flex items-start gap-4">
                <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-sun-500" />
                <span>
                  <span className="block text-sm text-jet-200">Address</span>
                  {site.address}
                </span>
              </li>
            ) : null}
            <li className="flex items-start gap-4">
              <Building2 aria-hidden="true" className="mt-1 size-5 shrink-0 text-sun-500" />
              <span>
                <span className="block text-sm text-jet-200">Who you&apos;re calling</span>
                {site.name}, an independent travel agency
                {site.legalName ? `, operated by ${site.legalName}` : ""}
              </span>
            </li>
          </ul>
        </div>

        <CallPass location="contact_call_card" className="mx-auto w-full max-w-sm lg:mr-0" />
      </Container>
    </section>
  );
}
