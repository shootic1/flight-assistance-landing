import { destinations, type Destination } from "@/config/content";
import { CallButton } from "@/components/ui/CallButton";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";

interface DestinationCardProps {
  destination: Destination;
  /** Shape of the photo from tablet size up. */
  photoShape: string;
  sizes: string;
}

function DestinationCard({ destination, photoShape, sizes }: DestinationCardProps) {
  const { city, airports, description, photo, fallback, slug } = destination;

  return (
    // Phones: photo on the left, text on the right. Tablets and up: photo on top.
    <li className="group flex overflow-hidden rounded-3xl bg-white ring-1 ring-cloud-200 sm:flex-col">
      <div
        className={`relative w-[36%] shrink-0 overflow-hidden bg-linear-to-br ${fallback} sm:w-full ${photoShape}`}
      >
        <Photo
          src={photo.src}
          alt={photo.alt}
          sizes={sizes}
          className="transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <h4 className="font-display text-xl font-semibold text-navy-900">{city}</h4>
        <p className="mt-0.5 text-[0.8rem] font-medium text-ink-500">
          {airports.length > 1 ? "Airports" : "Airport"}: {airports.join(", ")}
        </p>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-600">{description}</p>
        <div className="mt-auto pt-4">
          <CallButton
            location={`destination_${slug}`}
            variant="outline"
            size="sm"
            ariaLabel={`Call for assistance with flights to ${city}`}
          >
            <span>Call for Assistance</span>
          </CallButton>
        </div>
      </div>
    </li>
  );
}

export function Destinations() {
  const unitedStates = destinations.filter((destination) => destination.region === "us");
  const international = destinations.filter((destination) => destination.region === "international");

  return (
    <section id="destinations" aria-labelledby="destinations-heading" className="bg-cloud-100 py-20 lg:py-28">
      <Container>
        <div className="max-w-2xl">
          <h2
            id="destinations-heading"
            className="font-display text-3xl leading-tight font-semibold tracking-tight text-balance text-navy-900 sm:text-[2.75rem]"
          >
            Popular destinations we can help you book
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-600">
            These are a few of the places travelers ask us about most. Flying somewhere else? Call
            and tell us where.
          </p>
        </div>

        <h3 className="mt-12 text-lg font-semibold text-navy-900">Across the United States</h3>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {unitedStates.map((destination) => (
            <DestinationCard
              key={destination.slug}
              destination={destination}
              photoShape="sm:aspect-[4/3] xl:aspect-[5/6]"
              sizes="(min-width: 1280px) 19vw, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 36vw"
            />
          ))}
        </ul>

        <h3 className="mt-12 text-lg font-semibold text-navy-900">International</h3>
        <ul className="mt-5 grid gap-4 sm:grid-cols-3">
          {international.map((destination) => (
            <DestinationCard
              key={destination.slug}
              destination={destination}
              photoShape="sm:aspect-[4/3] lg:aspect-[16/10]"
              sizes="(min-width: 640px) 31vw, 36vw"
            />
          ))}
        </ul>
      </Container>
    </section>
  );
}
