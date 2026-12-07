import { CalendarDays, PlaneTakeoff, Users } from "lucide-react";
import { site } from "@/config/site";
import { CallButton } from "@/components/ui/CallButton";
import { TrackedLink } from "@/components/ui/TrackedLink";

const checklist = [
  { icon: PlaneTakeoff, text: "Where you're flying from and to" },
  { icon: CalendarDays, text: "Your travel dates" },
  { icon: Users, text: "How many people are travelling" },
];

interface CallPassProps {
  /** Where the card sits on the page. Sent with click events. */
  location: string;
  className?: string;
}

/**
 * The call card, shaped like a boarding pass. It shows who the visitor is
 * calling, the phone number, and what to have ready.
 */
export function CallPass({ location, className = "" }: CallPassProps) {
  return (
    <div className={`drop-shadow-[0_24px_32px_rgba(7,20,38,0.35)] ${className}`}>
      <div className="pass-top rounded-t-3xl bg-white px-6 pt-6 pb-5 sm:px-7">
        <p className="text-sm font-medium text-ink-600">Speak with a travel agent</p>
        <TrackedLink
          href={site.phone.href}
          event="call_button_click"
          params={{ cta_location: `${location}_number` }}
          className="mt-1 block font-display text-[2rem] leading-tight font-semibold tracking-tight text-navy-900 tabular-nums hover:text-jet-600"
        >
          {site.phone.display}
        </TrackedLink>
        <p className="mt-2 text-sm leading-snug text-ink-600">
          <span className="font-semibold text-navy-900">{site.name}</span>
          <br />
          {site.descriptor}
          {site.hours ? (
            <>
              <br />
              {site.hours}
            </>
          ) : null}
        </p>
      </div>

      <div className="pass-bottom rounded-b-3xl bg-white px-6 pb-6 sm:px-7">
        <div aria-hidden="true" className="border-t-2 border-dashed border-cloud-300" />
        <p className="pt-4 text-sm font-semibold text-navy-900">Have these ready when you call</p>
        <ul className="mt-3 space-y-2.5 text-sm text-ink-700">
          {checklist.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3">
              <Icon aria-hidden="true" className="size-4 shrink-0 text-jet-600" />
              {text}
            </li>
          ))}
        </ul>
        <CallButton location={location} variant="navy" className="mt-5 w-full" />
      </div>
    </div>
  );
}
