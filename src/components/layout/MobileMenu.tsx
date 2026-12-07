"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems } from "@/config/navigation";
import { trackEvent } from "@/lib/analytics";

/** Menu button and drop-down for phones and tablets. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  // Close with the Escape key.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
        className="flex size-11 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        {open ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
      </button>

      <AnimatePresence>
        {open ? (
          <m.div
            id="mobile-menu"
            key="mobile-menu"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute inset-x-0 top-full border-b border-white/10 bg-navy-900 shadow-xl"
          >
            <nav aria-label="Menu">
              <ul className="mx-auto max-w-7xl px-5 py-3 sm:px-8">
                {navItems.map((item) => (
                  <li key={item.href} className="border-b border-white/10 last:border-b-0">
                    <a
                      href={item.href}
                      onClick={() => {
                        trackEvent("nav_click", { link_text: item.label });
                        setOpen(false);
                      }}
                      className="flex min-h-12 items-center text-lg font-medium text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </m.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
