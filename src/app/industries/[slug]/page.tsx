import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CircleAlert, Wrench } from "lucide-react";
import { PipelineMock } from "@/components/product/mocks";
import { Chapter, CtaBand, HeroActions, PageHero, WeekTimeline, paperPanel } from "@/components/sections";
import { CheckList, Container, SectionHeading, TextLink } from "@/components/ui";
import { getIndustry, industries } from "@/content/industries";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return {
    title: `Field service software for ${industry.name}`,
    description: `${industry.headline} ${industry.intro}`,
  };
}

/** Shown for a moment during client navigation while the page content streams in. */
function IndustryFallback() {
  return (
    <section aria-busy="true">
      <Container className="animate-pulse py-14 sm:py-20">
        <div className="h-4 w-40 rounded bg-sand-deep" />
        <div className="mt-5 h-12 max-w-xl rounded-lg bg-sand-deep" />
        <div className="mt-3 h-12 max-w-md rounded-lg bg-sand-deep" />
        <div className="mt-6 h-5 max-w-2xl rounded bg-sand" />
        <div className="mt-2 h-5 max-w-xl rounded bg-sand" />
      </Container>
    </section>
  );
}

export default function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  return (
    <Suspense fallback={<IndustryFallback />}>
      <IndustryContent params={params} />
    </Suspense>
  );
}

async function IndustryContent({ params }: Pick<PageProps<"/industries/[slug]">, "params">) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  return (
    <>
      <PageHero
        eyebrow={`Field service software for ${industry.trade}`}
        title={industry.headline}
        intro={industry.intro}
      >
        <HeroActions location={`industry-${industry.slug}-hero`} />
      </PageHero>

      <Chapter labelledBy="pains-heading">
        <SectionHeading
          id="pains-heading"
          invert
          eyebrow="Sound familiar?"
          title={`What we hear from ${industry.trade}.`}
        />
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {industry.pains.map((p) => (
            <li key={p.title} className="glass-card drift-card p-6">
              <CircleAlert aria-hidden className="size-6 text-glow" />
              <h3 className="mt-4 text-xl font-bold text-white">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-white/70">{p.body}</p>
            </li>
          ))}
        </ul>
      </Chapter>

      <Chapter labelledBy="pipeline-heading">
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <SectionHeading
            id="pipeline-heading"
            invert
            eyebrow="Your pipeline, in your words"
            title={`Set up the way ${industry.trade} actually work.`}
            intro="Here's a typical starting point. On your discovery call we'll rename, add or remove stages until it matches how your business runs."
          />
          <div className="min-w-0">
            <div className={paperPanel}>
              <PipelineMock columns={industry.pipeline} business={industry.business} />
            </div>
            <p className="mt-3 font-mono text-[11px] tracking-wide text-white/40">
              Product preview with sample data.
            </p>
          </div>
        </div>
      </Chapter>

      <Chapter labelledBy="setup-heading">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              id="setup-heading"
              invert
              eyebrow="What we set up for you"
              title={`Ready for ${industry.name.toLowerCase()} work from day one.`}
            />
            <div className="mt-8 glass-card drift-card p-6">
              <p className="flex items-center gap-2 font-semibold text-white">
                <Wrench aria-hidden className="size-5 text-glow" />
                Where {industry.trade} usually move from
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {industry.commonSources.map((s) => (
                  <li key={s} className="rounded-full bg-white/10 px-3 py-1.5 text-sm font-medium text-white/75">
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-4">
                <TextLink href="/switching" className="text-white">
                  How we move your data
                </TextLink>
              </div>
            </div>
          </div>
          <CheckList invert items={industry.setup} className="lg:pt-12" />
        </div>
      </Chapter>

      <Chapter labelledBy="week-heading">
        <SectionHeading
          id="week-heading"
          invert
          eyebrow="Your first week"
          title="Up and running in as little as seven days."
        />
        <div className={`mt-12 ${paperPanel}`}>
          <WeekTimeline />
        </div>
        <div className="mt-10">
          <TextLink href="/how-it-works" className="text-white">
            See the full day-by-day plan
          </TextLink>
        </div>
      </Chapter>

      <CtaBand
        location={`industry-${industry.slug}-cta`}
        title={`See your ${industry.name.toLowerCase()} business in your own FSM.`}
      />
    </>
  );
}
