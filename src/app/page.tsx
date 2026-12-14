import Link from "next/link";
import {
  ArrowRight,
  BadgeDollarSign,
  CalendarClock,
  Check,
  GraduationCap,
  Handshake,
  HardHat,
  Hourglass,
  LayoutDashboard,
  Receipt,
  Shapes,
  TrendingDown,
  UserRound,
  Users,
  Workflow,
  X,
} from "lucide-react";
import { HomeHero } from "@/components/home/home-hero";
import {
  CustomerView,
  FollowUpsView,
  PipelineView,
  estimatesPipeline,
  TodayView,
} from "@/components/product/mocks";
import { AppFrame } from "@/components/product/app-frame";
import { ProductTour } from "@/components/product/product-tour";
import { CtaBand, WeekTimeline } from "@/components/sections";
import {
  ButtonLink,
  Card,
  IconBadge,
  Section,
  SectionHeading,
  TextLink,
} from "@/components/ui";
import { site } from "@/content/site";

const problems = [
  {
    icon: Hourglass,
    title: "A new platform slows you down",
    body: "New software usually means new processes. Work that already ran fine gets reshuffled to fit someone else's screens.",
  },
  {
    icon: GraduationCap,
    title: "Your team takes time to learn it",
    body: "Your office and your technicians have to learn a new way to do jobs they already know how to do.",
  },
  {
    icon: TrendingDown,
    title: "Your business suffers",
    body: "While everyone catches up, calls wait, schedules slip and invoices go out late. Your customers notice.",
  },
];

const deliverables = [
  {
    icon: CalendarClock,
    title: "Scheduling and dispatch",
    body: "Set up the way you want it. Custom software that follows how you book jobs, assign crews and plan the day.",
  },
  {
    icon: Users,
    title: "Customer management (CRM)",
    body: "Everything about your customers in one place: contact details, conversations and full service history.",
  },
  {
    icon: Receipt,
    title: "Estimates and invoicing",
    body: "Go from estimate to approved job to invoice without typing the same details twice.",
  },
  {
    icon: HardHat,
    title: "Field operations",
    body: "The right information for your technicians, and the tools they need to get the job done on site.",
  },
  {
    icon: Workflow,
    title: "Workflows and automation",
    body: "Take the repetitive tasks off your team's plate, like reminders, follow-ups and status updates.",
  },
  {
    icon: LayoutDashboard,
    title: "Integrated business intelligence",
    body: "We connect the tools you already use and pull that information into one dashboard, so you can see how the business is doing.",
  },
];

const notYourJob = [
  {
    alone: "Configure every setting yourself",
    withUs: "We build it with you in a working session",
  },
  {
    alone: "Clean up a messy import on your own",
    withUs: "We clean, match and move your data",
  },
  {
    alone: "Figure out integrations from scratch",
    withUs: "We connect and test your supported tools",
  },
  {
    alone: "Train your team from help articles",
    withUs: "We train your team live, on your own data",
  },
  {
    alone: "Wonder who to call when something breaks",
    withUs: "You have a named person and a phone number",
  },
];

const commitments = [
  {
    icon: UserRound,
    title: "A named launch lead",
    body: "One person runs your setup from the first call to launch day, and you have their direct line.",
  },
  {
    icon: Handshake,
    title: "Support from our people",
    body: `Call us ${site.supportHours}. Same-day call-backs for anything stopping your team from working.`,
  },
  {
    icon: BadgeDollarSign,
    title: "Custom pricing we stand behind",
    body: "Your price is based on what you need, and you'll have it in writing before we build anything.",
  },
  {
    icon: Shapes,
    title: "Honest about limits",
    body: "Some things can't be moved from old systems, like automations. We'll tell you what before you commit.",
    link: { href: "/switching", label: "What moves, what doesn't" },
  },
];

export default function Home() {
  return (
    <>
      <HomeHero />

      <div className="dusk-sky">
      {/* 2. Problems we solve */}
      <Section
        tone="cream"
        labelledBy="problems-heading"
        className="relative bg-transparent text-white"
      >
        <SectionHeading
          id="problems-heading"
          invert
          eyebrow="A familiar problem, solved"
          title="Software should solve problems, not create new ones."
          intro="You spent years figuring out what works for your business. You shouldn't have to rebuild your business around your software. Your software should be built around your business."
        />
        <div className="relative mt-12 grid gap-5 md:grid-cols-3">
          {problems.map((p, i) => (
            <Card key={p.title} className="glass-card drift-card shadow-none">
              <p className="font-mono text-[10px] tracking-[0.18em] text-white/40">0{i + 1}</p>
              <IconBadge className="mt-4 bg-[#E1E0CC] text-dusk-night ring-white/20">
                <p.icon aria-hidden />
              </IconBadge>
              <h3 className="mt-5 text-xl font-bold text-white">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-white/65">{p.body}</p>
            </Card>
          ))}
        </div>
        <p className="relative mt-10 max-w-2xl text-lg text-white">
          <strong className="font-semibold">
            The right custom FSM sets you up for success, now and into the future.
          </strong>{" "}
          <span className="text-white/65">
            That&apos;s field service management software shaped to your business, not the other way around.
          </span>
        </p>
      </Section>

      {/* 3. What you actually get */}
      <Section
        labelledBy="get-heading"
        className="relative bg-transparent text-white"
      >
        <SectionHeading
          id="get-heading"
          invert
          eyebrow="What you actually get"
          title="The software, and the setup done with you."
          intro="Everything you need to run your jobs, your team and your customers, built around how you already work."
        />
        <div className="relative mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {deliverables.map((d) => (
            <div key={d.title} className="glass-card drift-card flex gap-4 p-5">
              <IconBadge tone="pine" className="shrink-0 bg-[#E1E0CC] text-dusk-night ring-0">
                <d.icon aria-hidden />
              </IconBadge>
              <div>
                <h3 className="text-lg font-bold text-white">{d.title}</h3>
                <p className="mt-1.5 leading-relaxed text-white/65">{d.body}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="relative mt-12">
          <TextLink href="/features" track="home-get:features" className="text-white">
            See what we can do day to day
          </TextLink>
        </div>
      </Section>

      {/* How we stand apart */}
      <Section
        tone="white"
        labelledBy="apart-heading"
        className="relative bg-transparent text-white"
      >
        <div className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading
            id="apart-heading"
            invert
            eyebrow="How we're different"
            title="The FSM components you need. None of the stuff you don't."
            intro="Most FSMs make your team adapt to their technology. We flip that and adapt to you, so you get an FSM that actually works for you."
          />
          <div className="overflow-hidden border border-white/15">
            <div className="grid grid-cols-2 font-mono text-[10px] tracking-[0.14em] text-white/50 uppercase">
              <p className="px-4 py-3 sm:px-5">On your own</p>
              <p className="border-l border-white/15 px-4 py-3 text-white sm:px-5">With {site.name}</p>
            </div>
            <ul>
              {notYourJob.map((row) => (
                <li key={row.alone} className="grid grid-cols-2">
                  <p className="flex gap-2.5 border-t border-white/10 px-4 py-4 text-white/45 sm:px-5">
                    <X aria-hidden className="mt-0.5 size-4 shrink-0 text-white/30" />
                    <span>{row.alone}</span>
                  </p>
                  <p className="flex gap-2.5 border-t border-l border-white/10 bg-white/[0.04] px-4 py-4 font-medium text-white sm:px-5">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-glow" strokeWidth={3} />
                    <span>{row.withUs}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 4. How the first week works */}
      <Section
        tone="sand"
        id="first-week"
        labelledBy="week-heading"
        className="relative bg-transparent text-white"
      >
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="week-heading"
            invert
            eyebrow="Your first week"
            title="From first call to up and running in about seven days."
            intro="About four hours of your time across the week. We do the rest, and you always know what's happening next."
          />
          <ButtonLink href="/how-it-works" variant="secondary" track="home-week:how-it-works" arrow>
            The full day-by-day plan
          </ButtonLink>
        </div>
        <div className="relative mt-14 dusk-paper p-5 sm:p-8">
          <WeekTimeline />
        </div>
        <p className="relative mt-12 max-w-3xl border border-white/15 px-5 py-4 text-white/70">
          <strong className="font-semibold text-white">One week is our target for eligible businesses:</strong>{" "}
          mostly one data source, tools on our supported list, and a team that can make time for training.
          If yours needs longer, we&apos;ll give you a dated plan before you sign.
        </p>
      </Section>

      {/* 5. A look at the product */}
      <Section
        labelledBy="product-heading"
        className="relative bg-transparent text-white"
      >
        <SectionHeading
          id="product-heading"
          invert
          eyebrow="A look inside"
          title="Simple enough to use from the truck."
          intro="Four screens do most of the work, with all of the information your technicians need, when they need it."
        />
        <div className="relative mt-12 dusk-paper p-4 sm:p-8">
          <ProductTour
            tone="paper"
            tabs={[
              {
                id: "today",
                label: "Today",
                title: "Know exactly who to call first",
                body: "Open it in the morning and see overdue follow-ups, quotes to chase and new leads, in the order that matters.",
                points: ["Overdue items first", "New leads flagged", "Tick off as you go"],
                panel: (
                  <AppFrame active="today" label="Product preview: the Today screen with prioritized tasks.">
                    <TodayView />
                  </AppFrame>
                ),
              },
              {
                id: "estimates",
                label: "Estimates, jobs & invoices",
                title: "Estimate to job to invoice, at a glance",
                body: "Send the estimate, book the job when they say yes, and invoice when it's done. See what's waiting at each step and what it's worth.",
                points: ["Estimates become jobs", "Invoices from the job", "Quiet estimates flagged"],
                panel: (
                  <AppFrame
                    active="pipeline"
                    label="Product preview: estimates, booked jobs, invoices and payments by stage."
                  >
                    <PipelineView columns={estimatesPipeline} title="Estimates, jobs & invoices" />
                  </AppFrame>
                ),
              },
              {
                id: "customers",
                label: "Customers",
                title: "The whole customer story in one place",
                body: "Calls, quotes, photos, emails and notes on one timeline, so anyone on your team can pick up where the last person left off.",
                points: ["Full history", "Photos and files", "Next step always visible"],
                panel: (
                  <AppFrame active="customers" label="Product preview: a customer record with activity timeline.">
                    <CustomerView />
                  </AppFrame>
                ),
              },
              {
                id: "follow-ups",
                label: "Follow-ups",
                title: "Follow-ups that don't depend on memory",
                body: "Set a reminder in two taps, or let the software add them for you, like a check-in when a quote's been quiet for a week.",
                points: ["Automatic nudges", "Yearly reminders", "Message templates"],
                panel: (
                  <AppFrame active="follow-ups" label="Product preview: follow-ups grouped by overdue, today and coming up.">
                    <FollowUpsView />
                  </AppFrame>
                ),
              },
            ]}
          />
        </div>
        <p className="relative mt-8 font-mono text-[11px] tracking-wide text-white/40">
          Product previews shown with sample data.
        </p>
      </Section>

      {/* 6. Proof and reassurance */}
      <Section
        tone="white"
        labelledBy="proof-heading"
        className="relative bg-transparent text-white"
      >
        <SectionHeading
          id="proof-heading"
          invert
          eyebrow="What we'll stand behind"
          title="Promises we're willing to put in writing."
        />
        <div className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map((c) => (
            <div key={c.title} className="glass-card drift-card flex flex-col p-6">
              <IconBadge tone="ink" className="bg-[#E1E0CC] text-dusk-night ring-0">
                <c.icon aria-hidden />
              </IconBadge>
              <h3 className="mt-5 text-lg font-bold text-white">{c.title}</h3>
              <p className="mt-2 leading-relaxed text-white/65">{c.body}</p>
              {c.link ? (
                <Link
                  href={c.link.href}
                  className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-white hover:underline"
                >
                  {c.link.label}
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              ) : null}
            </div>
          ))}
        </div>

        <div className="glass-card drift-card relative mt-8 grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h3 className="text-2xl font-bold text-white">Customer stories, as they happen.</h3>
            <p className="mt-2 max-w-2xl leading-relaxed text-white/65">
              We&apos;re launching with a small group of pilot businesses. Their stories will go
              here—real names, real numbers, shared with their permission. We&apos;d rather show you
              nothing than show you something made up.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <ButtonLink href="/customer-stories" variant="secondary" track="home-proof:stories">
              How we&apos;ll report them
            </ButtonLink>
            <ButtonLink href="/book-a-demo?path=new" track="home-proof:pilot" className="bg-[#E1E0CC] text-black hover:bg-white">
              Ask about the pilot
            </ButtonLink>
          </div>
        </div>
      </Section>

      {/* 7. A simple next step */}
      <CtaBand location="home-cta" />
      </div>
    </>
  );
}
