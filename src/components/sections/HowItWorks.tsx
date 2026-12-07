import { steps } from "@/config/content";
import { CallButton } from "@/components/ui/CallButton";
import { Container } from "@/components/ui/Container";

export function HowItWorks() {
  return (
    <section aria-labelledby="how-it-works-heading" className="bg-cloud-100 py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2
              id="how-it-works-heading"
              className="font-display text-3xl leading-tight font-semibold tracking-tight text-navy-900 sm:text-[2.75rem]"
            >
              How it works
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-600">
              Three steps, one phone call.
            </p>
          </div>
          <CallButton location="how_it_works" variant="navy" className="self-start md:self-auto" />
        </div>

        {/* The steps sit on a dashed line, like stops on a route. */}
        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-6 border-l-2 border-dashed border-cloud-300 md:top-6 md:right-0 md:bottom-auto md:left-0 md:border-t-2 md:border-l-0"
          />
          <ol className="relative grid gap-10 md:grid-cols-3 md:gap-10">
            {steps.map((step) => (
              <li key={step.number} className="relative pl-20 md:pt-20 md:pl-0">
                <span className="absolute top-0 left-0 flex size-12 items-center justify-center rounded-full bg-navy-900 font-display text-lg font-semibold text-white ring-8 ring-cloud-100">
                  {step.number}
                </span>
                <h3 className="font-display text-xl leading-snug font-semibold text-navy-900">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-sm leading-relaxed text-ink-600">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
