import { site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { TrackedLink } from "@/components/ui/TrackedLink";

export function Footer() {
  // Links with no address yet are left out, so the footer never has a dead link.
  const links = [
    { label: "About Us", href: site.links.about },
    { label: "Contact", href: site.links.contact },
    { label: "Privacy Policy", href: site.links.privacy },
    { label: "Terms and Conditions", href: site.links.terms },
    { label: "Booking Policies", href: site.links.bookingPolicies },
  ].filter((link) => link.href);

  const linkClass =
    "inline-flex min-h-11 items-center underline-offset-4 transition-colors hover:text-white hover:underline md:min-h-0";

  return (
    // Extra bottom padding on phones keeps the sticky call bar from covering the last lines.
    <footer className="on-dark bg-navy-950 pb-28 text-jet-100 md:pb-0">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:gap-12">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight text-white">{site.name}</p>
          <p className="mt-1 text-jet-200">{site.descriptor}</p>
          {site.legalName ? (
            <p className="mt-4 text-sm">
              {site.name} is operated by {site.legalName}.
            </p>
          ) : null}
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Contact</h2>
          <ul className="mt-2 md:mt-4 md:space-y-2.5">
            <li>
              <TrackedLink
                href={site.phone.href}
                event="call_button_click"
                params={{ cta_location: "footer" }}
                className={`font-semibold text-white tabular-nums ${linkClass}`}
              >
                {site.phone.display}
              </TrackedLink>
            </li>
            {site.email ? (
              <li>
                <TrackedLink
                  href={`mailto:${site.email}`}
                  event="email_click"
                  params={{ cta_location: "footer" }}
                  className={`break-all ${linkClass}`}
                >
                  {site.email}
                </TrackedLink>
              </li>
            ) : null}
            {site.hours ? <li>{site.hours}</li> : null}
            {site.address ? <li>{site.address}</li> : null}
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold text-white">Company</h2>
          <ul className="mt-2 md:mt-4 md:space-y-2.5">
            {links.map((link) => (
              <li key={link.label}>
                <TrackedLink
                  href={link.href}
                  event="footer_link_click"
                  params={{ link_text: link.label }}
                  className={linkClass}
                >
                  {link.label}
                </TrackedLink>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <div className="border-t border-white/10">
        <Container className="space-y-3 py-7 text-sm leading-relaxed">
          <p className="max-w-4xl text-white">{site.disclosure}</p>
          <p className="text-jet-200">© {site.name}. All rights reserved.</p>
        </Container>
      </div>
    </footer>
  );
}
