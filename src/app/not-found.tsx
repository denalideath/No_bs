import { PageHero, StageLink, stageGhostClass } from "@/components/sections";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <PageHero
      eyebrow="404"
      title="This page went missing."
      intro="Unlike your leads will, once you're set up. Let's get you back on track."
    >
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <StageLink href="/">Go to the homepage</StageLink>
        <ButtonLink href="/book-a-demo" size="lg" variant="ghost" className={stageGhostClass}>
          Book a demo
        </ButtonLink>
      </div>
    </PageHero>
  );
}
