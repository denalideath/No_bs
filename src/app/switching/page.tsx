import type { Metadata } from "next";
import { AlertTriangle, ArrowRight, FileSpreadsheet, Repeat2, Smartphone } from "lucide-react";
import { Chapter, CtaBand, Faq, PageHero, StageLink, stageGhostClass } from "@/components/sections";
import {
  ButtonLink,
  CheckList,
  IconBadge,
  SectionHeading,
  TextLink,
} from "@/components/ui";
import { migrationLimits, migrationSources, migrationSteps, whatMoves } from "@/content/migration";

export const metadata: Metadata = {
  title: "Switching & migration: we move your data with you",
  description:
    "Moving from spreadsheets, paper or other software? We clean up your data, move it over and check it with you before you go live. Here's what moves, and what doesn't.",
};

const sourceIcons = {
  spreadsheets: FileSpreadsheet,
  crm: Repeat2,
  phone: Smartphone,
} as const;

const faqs = [
  {
    q: "Do I have to cancel my old software first?",
    a: "No, and we'd recommend you don't. Keep it until you're comfortable. Most people keep read-only access for a month or two, just in case.",
  },
  {
    q: "Could I lose data in the move?",
    a: "We work from a copy, never your original. You check a sample before the full import, and we spot-check together after it. Your old system stays untouched.",
  },
  {
    q: "How long does migration take?",
    a: "For most businesses with one main data source, two days of our time inside your launch week. Bigger or messier moves get a dated plan before you sign.",
  },
  {
    q: "My data is a mess. Is that a problem?",
    a: "No. Duplicates, inconsistent phone numbers and half-filled columns are normal. Cleaning them up is part of the job. If it's a much bigger cleanup than usual, we'll quote it up front.",
  },
  {
    q: "Who can see my data during the move?",
    // VERIFY BEFORE LAUNCH: replace with your actual data-handling and security practices.
    a: "Only the people working on your launch. We'll walk you through exactly how your data is handled, stored and cleaned up on your first call, before you share anything.",
  },
];

export default function SwitchingPage() {
  return (
    <>
      <PageHero
        eyebrow="Switching & migration"
        title="Moving your data is the scary part. So we do it with you."
        intro="Whether you're coming from spreadsheets, paper or other software, we clean up your data, move it over and check it with you before anything goes live."
      >
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <StageLink href="/book-a-demo?path=switching" track="switching-hero:assessment">
            Get a switching assessment
          </StageLink>
          <ButtonLink href="#limits" size="lg" variant="ghost" className={stageGhostClass}>
            What doesn&apos;t move
          </ButtonLink>
        </div>
      </PageHero>

      <Chapter labelledBy="from-heading">
        <SectionHeading id="from-heading" invert eyebrow="Wherever you're starting" title="Coming from…" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {migrationSources.map((s) => {
            const Icon = sourceIcons[s.id as keyof typeof sourceIcons];
            return (
              <div key={s.id} className="glass-card drift-card p-6">
                <IconBadge className="bg-[#E1E0CC] text-dusk-night ring-0">
                  <Icon aria-hidden />
                </IconBadge>
                <h3 className="mt-5 text-xl font-bold text-white">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-white/70">{s.body}</p>
              </div>
            );
          })}
        </div>
      </Chapter>

      <Chapter labelledBy="moves-heading">
        <div className="grid gap-10 lg:grid-cols-2">
          <SectionHeading
            id="moves-heading"
            invert
            eyebrow="What comes with you"
            title="Your customers, your quotes, your history."
            intro="Here's what we move as part of your launch package."
          />
          <CheckList invert items={whatMoves} />
        </div>
      </Chapter>

      <Chapter labelledBy="steps-heading">
        <SectionHeading
          id="steps-heading"
          invert
          eyebrow="How the move works"
          title="Five careful steps. You check it before it's final."
        />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {migrationSteps.map((step, i) => (
            <li key={step.title} className="relative glass-card drift-card p-5">
              <span className="font-mono text-[11px] tracking-[0.14em] text-glow">Step {i + 1}</span>
              <h3 className="mt-1 text-xl font-bold text-white">{step.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-white/70">{step.body}</p>
              {i < migrationSteps.length - 1 ? (
                <ArrowRight
                  aria-hidden
                  className="absolute top-1/2 -right-3.5 z-10 hidden size-5 -translate-y-1/2 rounded-full bg-dusk-night p-0.5 text-white/50 lg:block"
                />
              ) : null}
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl text-white/70">
          Your old system stays exactly as it is the whole time. We work from a copy.
        </p>
      </Chapter>

      <Chapter id="limits" labelledBy="limits-heading" className="scroll-mt-16">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              id="limits-heading"
              invert
              eyebrow="Honest limits"
              title="What doesn't come across, and what we do instead."
              intro="Every software switch has limits. We'd rather you hear them from us now than discover them later."
            />
          </div>
          <ul className="space-y-4">
            {migrationLimits.map((l) => (
              <li key={l.title} className="flex gap-4 glass-card drift-card p-5 sm:p-6">
                <AlertTriangle aria-hidden className="mt-0.5 size-5 shrink-0 text-amber-soft" />
                <div>
                  <h3 className="font-display text-lg font-bold text-white">{l.title}</h3>
                  <p className="mt-1 leading-relaxed text-white/70">{l.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Chapter>

      <Chapter labelledBy="assessment-heading">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <SectionHeading
            id="assessment-heading"
            invert
            eyebrow="Unhappy with your current FSM?"
            title="Get an FSM switching assessment."
            intro="We'll look at your current setup with you and tell you exactly what moves, what doesn't, how long it takes and what it costs. Free, and you're under no obligation."
          />
          <div className="glass-card drift-card p-6">
            <CheckList
              invert
              items={[
                "What your current plan lets you export",
                "Which fields, files and history can move",
                "What we'd rebuild instead of copy",
                "A dated plan and a fixed price",
              ]}
            />
            <ButtonLink
              href="/book-a-demo?path=switching"
              variant="inverse"
              size="lg"
              className="mt-6 w-full"
              track="switching-assessment:cta"
            >
              Book my assessment
            </ButtonLink>
          </div>
        </div>
      </Chapter>

      <Chapter labelledBy="faq-heading">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              id="faq-heading"
              invert
              eyebrow="Questions"
              title="Common questions about switching."
            />
            <div className="mt-6">
              <TextLink href="/how-it-works" className="text-white">
                See the full day-by-day plan
              </TextLink>
            </div>
          </div>
          <Faq items={faqs} />
        </div>
      </Chapter>

      <CtaBand location="switching-cta" />
    </>
  );
}
