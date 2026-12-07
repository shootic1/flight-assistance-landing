"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { CallButton } from "@/components/ui/CallButton";

/**
 * Call button fixed to the bottom of the screen on phones.
 * It appears once the main call button in the hero has scrolled out of view,
 * so there is always one call button on screen and never two fighting.
 */
export function StickyCallBar() {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const heroButton = document.getElementById("hero-call");
    if (!heroButton || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting));
    observer.observe(heroButton);
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <m.div
          key="sticky-call-bar"
          initial={reduceMotion ? false : { y: "100%" }}
          animate={{ y: 0 }}
          exit={reduceMotion ? undefined : { y: "100%" }}
          transition={{ type: "spring", stiffness: 420, damping: 40 }}
          className="on-dark fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy-900 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-12px_32px_-12px_rgba(7,20,38,0.5)] md:hidden"
        >
          <CallButton
            location="sticky_mobile_bar"
            size="md"
            className="w-full"
            ariaLabel={`Call for Flight Assistance: ${site.phone.display}`}
          >
            <span>Call for Flight Assistance</span>
          </CallButton>
          <p className="mt-1.5 text-center text-xs text-jet-200">
            {site.name}, an independent travel agency
          </p>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
