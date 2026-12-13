import type { Metadata } from "next";
import { Quote } from "lucide-react";
import { Chapter, CtaBand, PageHero } from "@/components/sections";
import { ButtonLink, CheckList, SectionHeading } from "@/components/ui";
import { stories, storyPromises, type Story } from "@/content/stories";

export const metadata: Metadata = {
  title: "Customer stories",
  description:
    "Real stories from service businesses, published with their permission, including how long launch really took and what changed.",
};

function StoryCard({ story }: { story: Story }) {
  return (
    <article className="flex flex-col glass-card drift-card p-6 sm:p-8">
      <p className="text-sm font-semibold text-glow">
        {story.industry} · {story.location}
      </p>
      <h3 className="mt-1 text-2xl font-bold text-white">{story.business}</h3>
      <p className="mt-3 leading-relaxed text-white/70">{story.summary}</p>
      <blockquote className="mt-6 border-l-4 border-glow/50 pl-4">
        <Quote aria-hidden className="size-5 text-glow" />
        <p className="mt-2 font-display text-lg leading-snug text-white">{story.quote}</p>
        <footer className="mt-3 text-sm text-white/50">
          {story.person}, {story.role}
        </footer>
      </blockquote>
      <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:grid-cols-3">
        <div>
          <dt className="text-sm text-white/50">Days to launch</dt>
          <dd className="font-display text-2xl font-bold text-white">{story.daysToLaunch}</dd>
        </div>
        <div>
          <dt className="text-sm text-white/50">Moved from</dt>
          <dd className="font-semibold text-white">{story.movedFrom}</dd>
        </div>
        {story.results.map((r) => (
          <div key={r.label}>
            <dt className="text-sm text-white/50">{r.label}</dt>
            <dd className="font-display text-2xl font-bold text-white">{r.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

export default function CustomerStoriesPage() {
  const hasStories = stories.length > 0;

  return (
    <>
      <PageHero
        eyebrow="Customer stories"
        title="Real stories, published as they happen."
        intro="We're launching with a small group of pilot businesses. Their experiences will go here, with their names and permission, including what went well and what didn't."
      />

      {hasStories ? (
        <Chapter labelledBy="stories-heading">
          <h2 id="stories-heading" className="sr-only">
            Stories
          </h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {stories.map((s) => (
              <StoryCard key={s.slug} story={s} />
            ))}
          </div>
        </Chapter>
      ) : (
        <Chapter labelledBy="soon-heading">
          <div className="mx-auto max-w-3xl rounded-3xl border border-dashed border-white/25 p-8 text-center sm:p-12">
            <p className="text-sm font-semibold tracking-wide text-glow uppercase">In progress</p>
            <h2 id="soon-heading" className="mt-2 text-3xl leading-[1.05] font-medium text-white">
              Our first stories are being written now.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-white/70">
              We could have filled this page with polished quotes. We&apos;d rather wait until
              our pilot customers have real results to share, and their permission to share them.
            </p>
          </div>
        </Chapter>
      )}

      <Chapter labelledBy="promise-heading">
        <SectionHeading
          id="promise-heading"
          invert
          eyebrow="Our reporting promise"
          title="What every story will include."
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {storyPromises.map((p, i) => (
            <li key={p.title} className="glass-card drift-card p-6">
              <span className="font-mono text-[11px] tracking-[0.16em] text-white/40">0{i + 1}</span>
              <h3 className="mt-2 text-lg font-bold text-white">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-white/70">{p.body}</p>
            </li>
          ))}
        </ul>
      </Chapter>

      <Chapter labelledBy="pilot-heading">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            id="pilot-heading"
            invert
            eyebrow="Pilot program"
            title="Want to be one of the first?"
            intro="We're taking on a small number of service businesses as pilot customers. You'd get the full launch, and a direct line to the people building the product."
          />
          <div className="glass-card drift-card p-6 sm:p-8">
            <CheckList
              invert
              items={[
                "The full seven-day launch, with a named launch lead",
                "Your feedback shapes what we build next",
                "Share your story only if, and how, you want to",
              ]}
            />
            <ButtonLink href="/book-a-demo?path=new" className="mt-6 w-full bg-[#E1E0CC] text-black hover:bg-white" size="lg" track="stories:pilot">
              Ask about the pilot
            </ButtonLink>
          </div>
        </div>
      </Chapter>

      <CtaBand location="stories-cta" />
    </>
  );
}
