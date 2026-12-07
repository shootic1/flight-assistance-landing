"use client";

import type { ComponentProps } from "react";
import { trackEvent, type EventParams } from "@/lib/analytics";

interface TrackedLinkProps extends ComponentProps<"a"> {
  /** Event name sent to analytics when the link is clicked. */
  event: string;
  params?: EventParams;
}

/** A normal link that also reports a click to analytics. */
export function TrackedLink({ event, params, children, ...rest }: TrackedLinkProps) {
  return (
    <a {...rest} onClick={() => trackEvent(event, params)}>
      {children}
    </a>
  );
}
