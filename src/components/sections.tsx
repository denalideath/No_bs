import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Compass, Repeat2, Sprout } from "lucide-react";
import { ButtonLink, Container, Eyebrow, cn } from "@/components/ui";
import { WordsPullUp } from "@/components/words-pull-up";
import { conversionPaths, ctas } from "@/content/site";
import { launchSteps } from "@/content/launch-plan";

/** Same dark chapter the homepage uses under the sky. */
export function Chapter({
  id,
  labelledBy,
  className,
  children,
}: {
  id?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative py-16 text-white sm:py-24", className)}
    >
      <Container className="relative">{children}</Container>
    </section>
  );
}

/** Light inset for product UI, matching the homepage tour and week panel. */
export const paperPanel = "dusk-paper p-4 sm:p-6";

/**
 * Corner brackets. Page heroes carry only the top pair and the footer only the
 * bottom pair, so together they frame the whole page instead of boxing sections.
 */
export function TechCorners({ edges = "all" }: { edges?: "all" | "top" | "bottom" }) {
  const corner = "pointer-events-none absolute z-10 size-8 border-[#E1E0CC]/30 sm:size-11";
  const top = edges !== "bottom";
  const bottom = edges !== "top";
  return (
    <div aria-hidden>
      {top ? (
        <>
          <span className={`${corner} top-3 left-3 border-t border-l sm:top-5 sm:left-5`} />
          <span className={`${corner} top-3 right-3 border-t border-r sm:top-5 sm:right-5`} />
        </>
      ) : null}
      {bottom ? (
        <>
          <span className={`${corner} bottom-3 left-3 border-b border-l sm:bottom-5 sm:left-5`} />
          <span className={`${corner} right-3 bottom-3 border-b border-r sm:right-5 sm:bottom-5`} />
        </>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------- Page hero */

const cream = "#E1E0CC";

export const stageFilm =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4";

/** Full-bleed film behind a dark stage, with the noise and gradient from the reference. */
export function StageFilm() {
  return (
    <>
      <video
        autoPlay
        loop
        muted
        playsInline
        aria-hidden
        className="absolute inset-0 z-0 h-full w-full object-cover"
        src={stageFilm}
      />
      <div
        aria-hidden
        className="noise-overlay pointer-events-none absolute inset-0 z-[1] opacity-[0.7] mix-blend-overlay"
      />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/30 via-transparent to-black/60" />
    </>
  );
}

export function StageLink({
  href,
  children,
  track,
  className,
}: {
  href: string;
  children: ReactNode;
  track?: string;
  className?: string;
}) {
  return (
    <ButtonLink
      href={href}
      track={track}
      className={cn(
        "group h-auto self-start rounded-full bg-[#E1E0CC] py-1 pr-1 pl-5 text-sm font-medium text-black hover:bg-white sm:text-base",
        className,
      )}
    >
      {children}
      <span className="flex size-9 items-center justify-center rounded-full bg-black transition-transform group-hover:scale-110 sm:size-10">
        <ArrowRight aria-hidden className="size-4" style={{ color: cream }} />
      </span>
    </ButtonLink>
  );
}

export const stageGhostClass =
  "justify-start px-1 text-[#E1E0CC] underline decoration-[#E1E0CC]/40 underline-offset-4 hover:bg-transparent hover:text-white";

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
  aside,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  intro: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section>
      {/* The film dissolves into the page's sky rather than fading to a fixed colour. */}
      <div className="relative flex min-h-[calc(100dvh-4.75rem)] flex-col justify-end overflow-hidden">
        <div aria-hidden className="absolute inset-0 z-0 bg-dusk-night [mask-image:linear-gradient(to_bottom,black_calc(100%-16rem),transparent)]">
          <StageFilm />
        </div>
        <TechCorners edges="top" />
        <Container className="relative z-10 grid items-end gap-8 py-10 sm:py-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="mb-4 font-mono text-[11px] tracking-[0.16em] text-[#E1E0CC]/70 uppercase">
              {eyebrow}
            </p>
            <h1 className="max-w-5xl text-[clamp(2.6rem,6.2vw,6rem)] leading-[0.9] font-medium tracking-[-0.06em] text-[#E1E0CC]">
              {typeof title === "string" ? <WordsPullUp text={title} /> : title}
            </h1>
          </div>
          <div className="flex flex-col gap-5 lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-base leading-snug text-[#E1E0CC]/75 sm:text-lg">{intro}</p>
            {children}
            {aside ? <div className="min-w-0">{aside}</div> : null}
          </div>
        </Container>
      </div>
    </section>
  );
}

export function HeroActions({ location }: { location: string }) {
  return (
    <div className="flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center">
      <StageLink href={ctas.primary.href} track={`${location}:primary`}>
        {ctas.primary.label}
      </StageLink>
      <ButtonLink
        href={ctas.secondary.href}
        size="lg"
        variant="ghost"
        track={`${location}:secondary`}
        className={stageGhostClass}
      >
        {ctas.secondary.label}
      </ButtonLink>
    </div>
  );
}

/* --------------------------------------------------------- Week timeline */

export function WeekTimeline({ className }: { className?: string }) {
  return (
    <ol
      className={cn(
        "relative grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-3",
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute top-[22px] right-[8%] left-[8%] hidden h-0.5 bg-[repeating-linear-gradient(to_right,var(--color-line-strong)_0_6px,transparent_6px_12px)] lg:block"
      />
      {launchSteps.map((step, i) => {
        const last = i === launchSteps.length - 1;
        return (
          <li key={step.id} className="relative flex gap-4 lg:flex-col lg:gap-0">
            <span
              className={cn(
                "relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full border-2 font-display text-base font-bold",
                last
                  ? "border-brand-600 bg-brand-600 text-white"
                  : "border-line-strong bg-white text-ink",
              )}
            >
              {i + 1}
            </span>
            <div className="lg:mt-4">
              <p className="text-sm font-semibold text-brand-700">{step.day}</p>
              <h3 className="mt-0.5 text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-soft">{step.summary}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* ------------------------------------------------------ Conversion paths */

const pathIcons = { new: Sprout, switching: Repeat2, comparing: Compass } as const;

export function ConversionPaths({
  location,
  invert = false,
}: {
  location: string;
  invert?: boolean;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {conversionPaths.map((path) => {
        const Icon = pathIcons[path.id];
        return (
          <Link
            key={path.id}
            href={`/book-a-demo?path=${path.id}`}
            data-track={`${location}:path-${path.id}`}
            className={cn(
              "glass-card drift-card group flex flex-col p-6 transition-colors hover:border-[#E1E0CC]/40",
              invert
                ? "hover:bg-[#E1E0CC]/10"
                : "hover:bg-[#E1E0CC]/10",
            )}
          >
            <span
              className={cn(
                "flex size-10 items-center justify-center rounded-lg",
                invert ? "bg-glow/15 text-glow" : "bg-brand-50 text-brand-700",
              )}
            >
              <Icon aria-hidden className="size-5" />
            </span>
            <p
              className={cn(
                "mt-5 text-sm font-semibold",
                invert ? "text-white/65" : "text-muted",
              )}
            >
              {path.audience}
            </p>
            <p className={cn("mt-1 italic", invert ? "text-white/80" : "text-ink-soft")}>
              &ldquo;{path.situation}&rdquo;
            </p>
            <p
              className={cn(
                "mt-4 font-display text-xl leading-snug font-bold",
                invert ? "text-white" : "text-ink",
              )}
            >
              {path.offer}
            </p>
            <span
              className={cn(
                "mt-auto inline-flex items-center gap-1.5 pt-6 font-semibold",
                invert ? "text-glow" : "text-brand-700",
              )}
            >
              {path.cta}
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-0.5"
              />
            </span>
          </Link>
        );
      })}
    </div>
  );
}

/* ---------------------------------------------------------------- CTA band */

export function CtaBand({
  title = "See how your business would look in it.",
  intro = "Book a 30-minute working session. Tell us how you run things, and we'll show you an FSM set up your way, with a straight answer on timeline and price.",
  location,
}: {
  title?: string;
  intro?: string;
  location: string;
}) {
  return (
    <section className="relative py-16 text-white sm:py-28">
      <Container>
        <div className="max-w-2xl">
          <Eyebrow className="mb-3 text-glow">Your next step</Eyebrow>
          <h2 className="text-3xl leading-[1.05] font-medium text-[#E1E0CC] sm:text-4xl">{title}</h2>
          <p className="mt-4 text-lg text-[#E1E0CC]/75">{intro}</p>
        </div>
        <div className="mt-10">
          <ConversionPaths location={location} invert />
        </div>
      </Container>
    </section>
  );
}

/* --------------------------------------------------------------------- FAQ */

export function Faq({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <div className="glass-card divide-y divide-[#E1E0CC]/15">
      {items.map((item) => (
        <details key={item.q} className="group px-5 sm:px-6">
          <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 font-display text-lg font-semibold text-[#E1E0CC]">
            {item.q}
            <ChevronDown
              aria-hidden
              className="size-5 shrink-0 text-[#E1E0CC]/60 transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="-mt-1 pb-5 leading-relaxed text-[#E1E0CC]/75">{item.a}</div>
        </details>
      ))}
    </div>
  );
}

/* ----------------------------------------------------- Draft content note */

/**
 * A small, honest note used where the strategy says a claim must be proven
 * before it's made (integrations, migration scope).
 */
export function HonestNote({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="rounded-2xl border border-dashed border-line-strong bg-white/60 p-5 sm:p-6">
      <p className="font-display font-bold text-ink">{title}</p>
      <div className="mt-1.5 leading-relaxed text-ink-soft">{children}</div>
    </aside>
  );
}
