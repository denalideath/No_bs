import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Info } from "lucide-react";
import {
  CustomerMock,
  FollowUpsMock,
  LeadsMock,
  PipelineMock,
  ReportsMock,
  TodayMock,
  estimatesPipeline,
} from "@/components/product/mocks";
import { Chapter, CtaBand, HeroActions, PageHero, paperPanel } from "@/components/sections";
import { CheckList, Container, Eyebrow, TextLink, cn } from "@/components/ui";

export const metadata: Metadata = {
  title: "Features: the everyday jobs, made easier",
  description:
    "Catch every lead, move every estimate to a job and an invoice, follow up on time and keep every customer's history in one place. Custom field service software, built around how you work.",
};

type Feature = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  visual: ReactNode;
};

const features: Feature[] = [
  {
    id: "today",
    eyebrow: "Every morning",
    title: "Know who to call today.",
    body: "Open the app and the day is already sorted: overdue follow-ups first, then quotes to chase, then new leads. Tick them off as you go.",
    points: [
      "A short list, in the order it matters",
      "Overdue items can't hide",
      "Each person sees their own list",
    ],
    visual: <TodayMock />,
  },
  {
    id: "leads",
    eyebrow: "When the phone rings",
    title: "Catch every lead, wherever it comes from.",
    body: "Website forms, emails, referrals and phone calls all land in one inbox. Assign a lead to someone in a tap, and it won't be forgotten.",
    points: [
      "Website form leads arrive automatically",
      "Log a phone call in seconds",
      "See which lead sources actually pay off",
    ],
    visual: <LeadsMock />,
  },
  {
    id: "estimates",
    eyebrow: "Estimates, jobs and invoices",
    title: "From estimate to job to invoice.",
    body: "Send the estimate, turn it into a job when the customer says yes, and invoice when the work's done, without typing anything twice. See what's waiting at each step, what it's worth, and which estimates have gone quiet.",
    points: [
      "An accepted estimate becomes a job in one tap",
      "Invoices built from the job, not retyped",
      "Quiet estimates and unpaid invoices flagged automatically",
    ],
    visual: <PipelineMock columns={estimatesPipeline} title="Estimates, jobs & invoices" />,
  },
  {
    id: "follow-ups",
    eyebrow: "Staying in touch",
    title: "Follow-ups that don't rely on memory.",
    body: "Set a reminder in two taps, or let the software add one for you: a nudge when a quote's been quiet a week, or a yearly reminder for past customers.",
    points: [
      "Automatic nudges on quiet quotes",
      "Yearly and seasonal reminders",
      "Ready-to-send message templates",
    ],
    visual: <FollowUpsMock />,
  },
  {
    id: "customers",
    eyebrow: "Every customer",
    title: "The whole customer story in one place.",
    body: "Calls, quotes, photos, emails and notes on one timeline. Anyone on your team can pick up where the last person left off.",
    points: [
      "Full history on one screen",
      "Photos and files on the record, not someone's phone",
      "The next step is always visible",
    ],
    visual: <CustomerMock />,
  },
  {
    id: "reports",
    eyebrow: "How it's going",
    title: "Simple numbers you'll actually check.",
    body: "How many leads came in, how many quotes went out, what you won and where your best work comes from. No spreadsheet required.",
    points: ["Leads, quotes and wins by month", "Where your leads come from", "Export to a spreadsheet any time"],
    visual: <ReportsMock />,
  },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title="The everyday jobs, made easier."
        intro="Not a tour of settings. Just the things you and your team do every day, and how the software makes each one easier."
      >
        <HeroActions location="features-hero" />
      </PageHero>

      <div className="relative">
      <nav aria-label="Features on this page" className="sticky top-16 z-30 border-b border-white/10 bg-dusk-blue/85 backdrop-blur">
        <Container>
          <ul className="scrollbar-none -mx-4 flex gap-1 overflow-x-auto px-4 py-2.5 sm:mx-0 sm:px-0">
            {features.map((f) => (
              <li key={f.id}>
                <a
                  href={`#${f.id}`}
                  className="inline-flex rounded-full px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap text-white/65 hover:bg-white/10 hover:text-white"
                >
                  {f.title.replace(/\.$/, "")}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {features.map((f, i) => (
        <Chapter
          key={f.id}
          id={f.id}
          labelledBy={`${f.id}-heading`}
          className="scroll-mt-28"
        >
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className={cn(i % 2 === 1 && "lg:order-2")}>
              <Eyebrow className="mb-3 text-glow">{f.eyebrow}</Eyebrow>
              <h2 id={`${f.id}-heading`} className="text-3xl leading-[1.05] font-medium text-white sm:text-4xl">
                {f.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-white/70">{f.body}</p>
              <CheckList className="mt-6" invert items={f.points} />
            </div>
            <div className={cn("min-w-0", paperPanel)}>{f.visual}</div>
          </div>
        </Chapter>
      ))}

      <Chapter>
        <div className="flex flex-col gap-5 glass-card drift-card p-6 sm:flex-row sm:items-start sm:p-8">
          <Info aria-hidden className="size-6 shrink-0 text-white" />
          <div>
            <h2 className="text-xl font-medium text-white">Already have tools you like?</h2>
            <p className="mt-2 max-w-3xl leading-relaxed text-white/70">
              Scheduling, dispatch, estimates and invoicing can all be part of what we build for
              you. If you&apos;d rather keep a tool you already use, check our supported list and
              we&apos;ll connect it during your launch.
            </p>
            <div className="mt-4">
              <TextLink href="/integrations" className="text-white">
                See what we connect to
              </TextLink>
            </div>
          </div>
        </div>
      </Chapter>
      </div>

      <CtaBand location="features-cta" title="See these screens with your business in them." />
    </>
  );
}
