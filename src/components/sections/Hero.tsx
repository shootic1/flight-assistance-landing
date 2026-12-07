import { heroPhoto } from "@/config/content";
import { site } from "@/config/site";
import { CallButton } from "@/components/ui/CallButton";
import { CallPass } from "@/components/ui/CallPass";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { TrackedLink } from "@/components/ui/TrackedLink";

export function Hero() {
  // "Explore Flight Options" opens your online flight search if one is set
  // in src/config/site.ts. Otherwise it scrolls to the flight section.
  const onlineSearch = site.links.onlineSearch;

  return (
    <section id="top" className="on-dark relative overflow-hidden bg-navy-900 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 right-[-12rem] size-[40rem] rounded-full bg-jet-500/20 blur-3xl"
      />

      <Container className="relative grid gap-10 pt-10 pb-14 sm:pt-14 xl:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] xl:items-center xl:gap-16 xl:pt-16 xl:pb-28">
        <div>
          <h1 className="font-display text-[2.5rem] leading-[1.06] font-semibold tracking-tight sm:text-6xl xl:text-[4rem]">
            <span className="block">Looking for Your Next Flight?</span>{" "}
            <span className="block">We&apos;re Here to Help.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-jet-100 sm:text-xl">
            Explore available flight options and get personalized booking assistance from our
            independent travel team.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CallButton id="hero-call" location="hero" size="lg" ring>
              <span>Call for Flight Assistance</span>
            </CallButton>
            <TrackedLink
              href={onlineSearch || "#flight-deals"}
              target={onlineSearch ? "_blank" : undefined}
              rel={onlineSearch ? "noopener" : undefined}
              event="explore_options_click"
              params={{ cta_location: "hero" }}
              className="inline-flex min-h-14 items-center justify-center rounded-full border-2 border-white/35 px-7 text-lg font-semibold text-white transition duration-200 hover:border-white hover:bg-white/10 active:scale-[0.98]"
            >
              Explore Flight Options
              {onlineSearch ? <span className="sr-only"> (opens in a new tab)</span> : null}
            </TrackedLink>
          </div>

          <p className="mt-4 text-jet-100">
            Or dial{" "}
            <TrackedLink
              href={site.phone.href}
              event="call_button_click"
              params={{ cta_location: "hero_number" }}
              className="font-semibold text-white tabular-nums underline decoration-sun-500 decoration-2 underline-offset-4"
            >
              {site.phone.display}
            </TrackedLink>
            {site.hours ? `. ${site.hours}.` : null}
          </p>

          <p className="mt-8 max-w-xl border-l-2 border-sun-500 pl-4 leading-relaxed text-jet-100">
            <span className="font-semibold text-white">
              {site.name} is an independent travel agency.
            </span>{" "}
            When you call, one of our agents searches available flights with you and helps you
            book. We&apos;re not an airline.
          </p>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-linear-to-br from-jet-500 to-navy-700 sm:aspect-[16/9] xl:aspect-auto xl:h-[35rem]">
            <Photo
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              sizes="(min-width: 1280px) 46vw, 100vw"
              eager
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-navy-950/55 via-navy-950/0 to-navy-950/0"
            />
          </div>

          <CallPass
            location="hero_call_card"
            className="relative z-10 mx-auto -mt-20 w-[calc(100%-2rem)] max-w-sm motion-safe:animate-pass-in xl:absolute xl:-bottom-12 xl:-left-14 xl:mx-0 xl:mt-0 xl:w-[21.5rem]"
          />
        </div>
      </Container>
    </section>
  );
}
