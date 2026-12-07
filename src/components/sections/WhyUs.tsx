import { benefits } from "@/config/content";
import { site } from "@/config/site";
import { CallButton } from "@/components/ui/CallButton";
import { Container } from "@/components/ui/Container";

export function WhyUs() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-white py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <h2
            id="about-heading"
            className="font-display text-3xl leading-tight font-semibold tracking-tight text-balance text-navy-900 sm:text-[2.75rem]"
          >
            Why contact our travel team?
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-600">
            {site.name} is an independent travel agency
            {site.legalName ? `, operated by ${site.legalName}` : ""}. You call, you tell us about
            your trip, and a travel agent helps you find and book your flights.
          </p>
          <CallButton location="why_us" variant="navy" className="mt-8">
            <span>Call for Booking Assistance</span>
          </CallButton>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {benefits.map(({ icon: Icon, title, description }) => (
            <li key={title} className="rounded-3xl bg-cloud-100 p-7 lg:p-8">
              <span className="flex size-12 items-center justify-center rounded-full bg-navy-900 text-sun-500">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="mt-6 font-display text-xl leading-snug font-semibold text-navy-900">
                {title}
              </h3>
              <p className="mt-2 leading-relaxed text-ink-600">{description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
