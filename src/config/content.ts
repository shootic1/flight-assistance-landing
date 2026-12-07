/**
 * Page copy and photos.
 *
 * Rules this copy follows, so keep to them when you edit:
 *   - No guaranteed savings, "lowest price" or "exclusive fare" claims.
 *   - No statistics, ratings or testimonials unless they are real and current.
 *   - No other company's name, logo or customer-service wording.
 */

import type { LucideIcon } from "lucide-react";
import {
  ArrowLeftRight,
  Compass,
  Globe,
  Headset,
  MapPin,
  Plane,
  Route,
  Search,
  UserRound,
} from "lucide-react";
import { site } from "@/config/site";

/* ------------------------------------------------------------------------ */
/* Photos                                                                   */
/* ------------------------------------------------------------------------ */

/**
 * The default photos are free-to-use Unsplash photos, loaded from Unsplash.
 * To use your own, put the files in /public/images and change `src` to a
 * path such as "/images/new-york.jpg". Credits are listed in the README.
 */
function unsplash(id: string, width = 1400): string {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=75`;
}

export const heroPhoto = {
  src: unsplash("photo-1682613374824-28c3cc6066a3", 1800),
  alt: "View from a plane window of the wing at sunset",
};

/* ------------------------------------------------------------------------ */
/* Flight booking assistance                                                */
/* ------------------------------------------------------------------------ */

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    icon: MapPin,
    title: "Domestic Flight Bookings",
    description:
      "Flying within the U.S.? Tell us your route and dates, and we'll look up the flights available.",
  },
  {
    icon: Globe,
    title: "International Flight Bookings",
    description:
      "Planning a trip abroad? We'll help you look at routes, airlines and connections.",
  },
  {
    icon: ArrowLeftRight,
    title: "One-Way and Round-Trip Flights",
    description: "Book the trip you need, whether you're coming back or not.",
  },
  {
    icon: Route,
    title: "Multi-City Travel Assistance",
    description:
      "Several stops on one trip? An agent can help you line up the flights in the right order.",
  },
  {
    icon: Search,
    title: "Flight Search and Fare Comparison",
    description:
      "We'll go through the fares we find for your dates, so you can compare them before you decide.",
  },
];

/* ------------------------------------------------------------------------ */
/* Destinations                                                             */
/* ------------------------------------------------------------------------ */

export interface Destination {
  slug: string;
  city: string;
  region: "us" | "international";
  /** Main airports for the city, by their three-letter codes. */
  airports: string[];
  description: string;
  photo: { src: string; alt: string };
  /** Colours shown behind the photo, and instead of it if it can't load. */
  fallback: string;
}

export const destinations: Destination[] = [
  {
    slug: "new-york",
    city: "New York",
    region: "us",
    airports: ["JFK", "LGA", "EWR"],
    description: "Broadway, museums and five boroughs to explore.",
    photo: {
      src: unsplash("photo-1578771607806-a34b27022297"),
      alt: "New York City skyline in golden evening light",
    },
    fallback: "from-sun-500 to-navy-800",
  },
  {
    slug: "los-angeles",
    city: "Los Angeles",
    region: "us",
    airports: ["LAX"],
    description: "Beaches, film studios and mountain views.",
    photo: {
      src: unsplash("photo-1580629844914-374f3b707fe5"),
      alt: "Palm trees at sunset at Venice Beach, Los Angeles",
    },
    fallback: "from-sun-400 to-jet-700",
  },
  {
    slug: "las-vegas",
    city: "Las Vegas",
    region: "us",
    airports: ["LAS"],
    description: "Shows, restaurants and the Strip, day or night.",
    photo: {
      src: unsplash("photo-1581351721010-8cf859cb14a4"),
      alt: "Las Vegas lit up at night",
    },
    fallback: "from-navy-600 to-navy-950",
  },
  {
    slug: "orlando",
    city: "Orlando",
    region: "us",
    airports: ["MCO"],
    description: "Theme parks and family trips in central Florida.",
    photo: {
      src: unsplash("photo-1609184889233-eff6dd93def4"),
      alt: "Downtown Orlando skyline across Lake Eola",
    },
    fallback: "from-jet-300 to-jet-700",
  },
  {
    slug: "miami",
    city: "Miami",
    region: "us",
    airports: ["MIA"],
    description: "Beaches, Art Deco streets and Latin food.",
    photo: {
      src: unsplash("photo-1589083130544-0d6a2926e519"),
      alt: "Aerial view of the Miami Beach coastline and high-rise buildings",
    },
    fallback: "from-jet-300 to-jet-600",
  },
  {
    slug: "london",
    city: "London",
    region: "international",
    airports: ["LHR", "LGW"],
    description: "Royal landmarks, West End theatre and historic pubs.",
    photo: {
      src: unsplash("photo-1454537468202-b7ff71d51c2e", 1600),
      alt: "Tower Bridge in London",
    },
    fallback: "from-jet-500 to-navy-800",
  },
  {
    slug: "tokyo",
    city: "Tokyo",
    region: "international",
    airports: ["HND", "NRT"],
    description: "Neon streets, quiet temples and remarkable food.",
    photo: {
      src: unsplash("photo-1754379446407-215d8afdd1ff", 1600),
      alt: "Tokyo Tower among the city's skyscrapers",
    },
    fallback: "from-navy-600 to-navy-900",
  },
  {
    slug: "paris",
    city: "Paris",
    region: "international",
    airports: ["CDG", "ORY"],
    description: "Cafés, museums and walks along the Seine.",
    photo: {
      src: unsplash("photo-1755817073913-deecc151b211", 1600),
      alt: "The Eiffel Tower with boats on the Seine in Paris",
    },
    fallback: "from-jet-200 to-jet-600",
  },
];

/* ------------------------------------------------------------------------ */
/* Why contact our travel team                                              */
/* ------------------------------------------------------------------------ */

export interface Benefit {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const benefits: Benefit[] = [
  {
    icon: UserRound,
    title: "Personalized Booking Assistance",
    description:
      "Tell an agent about your trip. They'll search with your dates, budget and preferences in mind.",
  },
  {
    icon: Compass,
    title: "Help Exploring Flight Options",
    description:
      "Not sure which flight fits? We'll walk you through the times, stops and fares we find.",
  },
  {
    icon: Plane,
    title: "Domestic and International Travel",
    description: "We help with flights within the U.S. and to destinations abroad.",
  },
  {
    icon: Headset,
    title: "Human Customer Support",
    description: "Talk your trip through with a travel agent on our team, from first question to booking.",
  },
];

/* ------------------------------------------------------------------------ */
/* How it works                                                             */
/* ------------------------------------------------------------------------ */

export const steps = [
  {
    number: "01",
    title: "Contact Our Team",
    description: `Call ${site.phone.display}. A travel agent on our team picks up.`,
  },
  {
    number: "02",
    title: "Discuss Your Travel Requirements",
    description: "Tell us where you're going, when, and who's travelling with you.",
  },
  {
    number: "03",
    title: "Get Assistance with Your Flight Booking",
    description: "We search flights, go over the options with you and help you book the one you choose.",
  },
] as const;

/* ------------------------------------------------------------------------ */
/* Good to know                                                             */
/* ------------------------------------------------------------------------ */

export const goodToKnow = [
  {
    title: "We're an independent travel agency",
    description:
      "We aren't an airline, and we aren't the customer service line for an airline or for any other travel website.",
  },
  {
    title: "Already booked somewhere else?",
    description:
      "For changes, cancellations or refunds on that trip, please contact the company you booked with. We can only help with bookings made with us.",
  },
  {
    title: "Fares can change",
    description:
      "Prices and seats move quickly. A fare isn't final until your ticket is issued, and we don't promise the lowest price.",
  },
  {
    title: "Ask for the total before you pay",
    description:
      "Ask your agent for the full price, including taxes and any service fee, and check it before you pay.",
  },
] as const;
