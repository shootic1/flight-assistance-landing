import { navItems } from "@/config/navigation";
import { site } from "@/config/site";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { CallButton } from "@/components/ui/CallButton";
import { Container } from "@/components/ui/Container";
import { TrackedLink } from "@/components/ui/TrackedLink";

export function Header() {
  return (
    <header className="on-dark sticky top-0 z-50 border-b border-white/10 bg-navy-900 text-white">
      <Container className="flex h-16 items-center justify-between gap-3 lg:h-20">
        {/* Business identity. Text only: add your own logo here if you have one. */}
        <a href="#top" className="flex min-w-0 flex-col leading-tight">
          <span className="truncate font-display text-lg font-semibold tracking-tight sm:text-xl">
            {site.name}
          </span>
          <span className="truncate text-xs text-jet-200 sm:text-[0.8rem]">{site.descriptor}</span>
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[0.95rem] font-medium xl:gap-9">
            {navItems.map((item) => (
              <li key={item.href}>
                <TrackedLink
                  href={item.href}
                  event="nav_click"
                  params={{ link_text: item.label }}
                  className="rounded-sm py-2 text-jet-100 underline-offset-8 transition-colors hover:text-white hover:underline"
                >
                  {item.label}
                </TrackedLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <CallButton
            location="header"
            size="sm"
            ariaLabel={`Call for Booking Assistance: ${site.phone.display}`}
            className="sm:min-h-12 sm:px-5"
          >
            <span className="sm:hidden">Call</span>
            <span className="hidden text-left leading-tight sm:block">
              <span className="block text-xs font-medium">Call for Booking Assistance</span>
              <span className="block text-base font-bold tabular-nums">{site.phone.display}</span>
            </span>
          </CallButton>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
