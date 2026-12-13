import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Chapter, CtaBand, PageHero } from "@/components/sections";
import { SectionHeading } from "@/components/ui";
import { industries, otherTrades } from "@/content/industries";

export const metadata: Metadata = {
  title: "Industries: field service software for irrigation, roofing, plumbing, HVAC and cleaning",
  description:
    "Field service software set up for the way your trade works, with your stages, your job details and your busy seasons.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Built for businesses that do the work on site."
        intro="Every trade sells and schedules a little differently. We set up your FSM with the stages, details and reminders your kind of work needs."
      />

      <Chapter labelledBy="trades-heading">
        <h2 id="trades-heading" className="sr-only">
          Trades we set up for
        </h2>
        <ul className="grid gap-5 sm:grid-cols-2">
          {industries.map((industry) => (
            <li key={industry.slug}>
              <Link
                href={`/industries/${industry.slug}`}
                className="group flex h-full flex-col glass-card drift-card p-6 transition-all hover:-translate-y-0.5 hover:border-white/40 sm:p-8"
              >
                <p className="text-sm font-semibold text-glow">For {industry.trade}</p>
                <h3 className="mt-1 text-3xl font-bold text-white">{industry.name}</h3>
                <p className="mt-3 text-lg leading-relaxed text-white/70">{industry.card}</p>
                <div className="mt-6 flex flex-wrap gap-1.5" aria-label="Example stages">
                  {industry.pipeline.map((stage) => (
                    <span
                      key={stage.name}
                      className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-white/75"
                    >
                      {stage.name}
                    </span>
                  ))}
                </div>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-semibold text-white">
                  See the {industry.name.toLowerCase()} setup
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Chapter>

      <Chapter labelledBy="other-heading">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            id="other-heading"
            invert
            eyebrow="Don't see your trade?"
            title="If you quote a job and do it on site, we can probably help."
            intro="The same setup works for many other service businesses. Tell us how yours runs and we'll show you."
          />
          <ul className="flex flex-wrap gap-2">
            {otherTrades.map((t) => (
              <li
                key={t}
                className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-semibold text-white/80"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Chapter>

      <CtaBand location="industries-cta" />
    </>
  );
}
