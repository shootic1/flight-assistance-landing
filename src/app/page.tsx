import { Contact } from "@/components/sections/Contact";
import { Destinations } from "@/components/sections/Destinations";
import { FlightAssistance } from "@/components/sections/FlightAssistance";
import { GoodToKnow } from "@/components/sections/GoodToKnow";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { WhyUs } from "@/components/sections/WhyUs";
import { site } from "@/config/site";
import { getSiteUrl } from "@/lib/site-url";

export default function HomePage() {
  // Tells search engines who runs the page. Built only from src/config/site.ts.
  const businessData = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: site.name,
    description: `${site.name} is an independent travel agency that helps travelers search and book flights by phone.`,
    url: getSiteUrl(),
    telephone: site.phone.e164,
    areaServed: "US",
    ...(site.email ? { email: site.email } : {}),
    ...(site.legalName ? { legalName: site.legalName } : {}),
    ...(site.address ? { address: site.address } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(businessData).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <FlightAssistance />
      <Destinations />
      <WhyUs />
      <HowItWorks />
      <GoodToKnow />
      <Contact />
    </>
  );
}
