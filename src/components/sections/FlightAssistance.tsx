import { services } from "@/config/content";
import { CallButton } from "@/components/ui/CallButton";
import { Container } from "@/components/ui/Container";

export function FlightAssistance() {
  return (
    <section id="flight-deals" aria-labelledby="flight-deals-heading" className="bg-white py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2
            id="flight-deals-heading"
            className="font-display text-3xl leading-tight font-semibold tracking-tight text-balance text-navy-900 sm:text-[2.75rem]"
          >
            Flight booking help for every kind of trip
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-600">
            Tell us where and when you want to fly. Our agents look up the flights available and
            help you book the one you choose.
          </p>
          <CallButton location="flight_assistance" variant="navy" className="mt-8">
            <span>Call for Flight Assistance</span>
          </CallButton>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-ink-500">
            Fares change often and aren&apos;t final until your ticket is issued. We don&apos;t
            promise the lowest price.
          </p>
        </div>

        <ul className="divide-y divide-cloud-200 border-y border-cloud-200">
          {services.map(({ icon: Icon, title, description }) => (
            <li key={title} className="flex gap-5 py-7">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-jet-50 text-jet-600">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold text-navy-900">{title}</h3>
                <p className="mt-1.5 max-w-xl leading-relaxed text-ink-600">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
