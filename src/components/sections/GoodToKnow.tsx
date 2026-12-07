import { goodToKnow } from "@/config/content";
import { Container } from "@/components/ui/Container";

/** Plain facts a caller should know first. These also keep the page honest for ad review. */
export function GoodToKnow() {
  return (
    <section aria-labelledby="good-to-know-heading" className="bg-white py-20 lg:py-24">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
        <h2
          id="good-to-know-heading"
          className="font-display text-3xl leading-tight font-semibold tracking-tight text-balance text-navy-900 sm:text-4xl"
        >
          Good to know before you call
        </h2>

        <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
          {goodToKnow.map((item) => (
            <div key={item.title} className="border-t-2 border-navy-900 pt-4">
              <dt className="font-semibold text-navy-900">{item.title}</dt>
              <dd className="mt-2 leading-relaxed text-ink-600">{item.description}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
