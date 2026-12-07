"use client";

import { Phone } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

const variants = {
  /** Yellow. The main call button. */
  primary:
    "bg-sun-500 text-navy-900 shadow-[0_10px_28px_-10px_rgba(255,183,43,0.75)] hover:bg-sun-400",
  /** Navy, for light backgrounds. */
  navy: "bg-navy-900 text-white hover:bg-navy-700",
  /** White with a border, for cards. */
  outline: "border-2 border-cloud-300 bg-white text-navy-900 hover:border-navy-900",
} as const;

const sizes = {
  sm: "min-h-11 gap-2 px-4 text-sm",
  md: "min-h-12 gap-2.5 px-6 text-base",
  lg: "min-h-14 gap-3 px-7 text-lg",
} as const;

interface CallButtonProps {
  /** Where the button sits on the page. Sent with the click event. */
  location: string;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  /** Makes the phone icon ring every few seconds. Use on one button only. */
  ring?: boolean;
  id?: string;
  className?: string;
  ariaLabel?: string;
  /** Button text. Defaults to "Call (888) 910-0597". */
  children?: ReactNode;
}

/**
 * Click-to-call button. Uses the phone number from src/config/site.ts.
 *
 * A click is reported as "call_button_click". That is an engagement event,
 * not a phone call. Real calls are counted by Google's call tracking.
 */
export function CallButton({
  location,
  variant = "primary",
  size = "md",
  ring = false,
  id,
  className = "",
  ariaLabel,
  children,
}: CallButtonProps) {
  return (
    <a
      id={id}
      href={site.phone.href}
      aria-label={ariaLabel}
      onClick={() => trackEvent("call_button_click", { cta_location: location })}
      className={`inline-flex items-center justify-center rounded-full font-semibold transition duration-200 active:scale-[0.98] ${variants[variant]} ${sizes[size]} ${className}`}
    >
      <Phone
        aria-hidden="true"
        strokeWidth={2.25}
        className={`size-[1.15em] shrink-0 ${ring ? "motion-safe:animate-ring" : ""}`}
      />
      {children ?? <span>Call {site.phone.display}</span>}
    </a>
  );
}
