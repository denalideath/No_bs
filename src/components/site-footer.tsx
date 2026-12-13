import Link from "next/link";
import { StageFilm, StageLink, TechCorners } from "@/components/sections";
import { Container } from "@/components/ui";
import { WordsPullUp } from "@/components/words-pull-up";
import { footerNav, mainNav, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="relative bg-dusk-ember">
      <div className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-dusk-ember">
        <StageFilm />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-64 bg-gradient-to-b from-dusk-ember via-dusk-ember/60 to-transparent" />
        <TechCorners edges="bottom" />

        <nav aria-label="Footer" className="absolute top-0 left-1/2 z-20 w-max max-w-[calc(100%-1.5rem)] -translate-x-1/2">
          <div className="scrollbar-none flex items-center gap-4 overflow-x-auto rounded-b-2xl border border-t-0 border-[#E1E0CC]/15 bg-dusk-ember/80 backdrop-blur-md px-4 py-2.5 sm:gap-6 md:gap-10 md:rounded-b-3xl md:px-8">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[10px] whitespace-nowrap text-[#E1E0CC]/80 transition-colors hover:text-[#E1E0CC] sm:text-xs md:text-sm"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>

        <Container className="relative z-10 flex flex-1 flex-col pt-20">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerNav.map((group) => (
              <div key={group.heading}>
                <h2 className="font-sans text-[11px] font-medium tracking-[0.16em] text-[#E1E0CC]/50 uppercase">
                  {group.heading}
                </h2>
                <ul className="mt-3 space-y-2">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm text-[#E1E0CC]/80 hover:text-[#E1E0CC]">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-auto grid items-end gap-8 py-8 lg:grid-cols-12 lg:gap-10 lg:py-10">
            <p className="font-[family-name:var(--font-newsreader)] text-[clamp(3.2rem,8.5vw,8rem)] leading-[0.85] font-medium tracking-[-0.07em] text-[#E1E0CC] lg:col-span-8">
              <WordsPullUp text={site.name} />
            </p>
            <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:pb-3">
              <p className="max-w-sm text-sm leading-snug text-[#E1E0CC]/75 sm:text-base">{site.description}</p>
              <StageLink href="/book-a-demo" track="footer:book-demo">
                Book a demo
              </StageLink>
              <a
                href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}
                className="text-sm text-[#E1E0CC]/60 hover:text-[#E1E0CC]"
              >
                {site.phone}
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-white/10 py-4 text-sm text-[#E1E0CC]/50 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {site.copyrightYear} {site.name}. All rights reserved.
            </p>
            <p>{site.supportLine}</p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
