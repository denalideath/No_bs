import { Suspense } from "react";
import { Logo } from "@/components/logo";
import { MobileNav } from "@/components/mobile-nav";
import { NavLinks, NavLinksFallback } from "@/components/nav-links";
import { ButtonLink } from "@/components/ui";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#E1E0CC]/10 bg-dusk-night/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo invert />
        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          <Suspense fallback={<NavLinksFallback />}>
            <NavLinks />
          </Suspense>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <ButtonLink
            href="/book-a-demo"
            size="md"
            track="header:book-demo"
            className="hidden shrink-0 whitespace-nowrap rounded-full bg-[#E1E0CC] text-black hover:bg-white min-[360px]:inline-flex"
          >
            Book a demo
          </ButtonLink>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
