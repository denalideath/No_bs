import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { Chapter, PageHero } from "@/components/sections";
import { site } from "@/content/site";
import { DemoForm } from "./demo-form";

export const metadata: Metadata = {
  title: "Book a demo: a short working session about your business",
  description:
    "Book a 30-minute working session. Tell us how your business runs and see field service software set up for it, with a straight answer on timeline and price.",
};

const agenda = [
  {
    time: "10 min",
    title: "How you work",
    body: "How leads come in, how you quote, who does what, and where things slip.",
  },
  {
    time: "15 min",
    title: "Your software, your way",
    body: "We show you an FSM set up for your kind of work, not a generic tour.",
  },
  {
    time: "5 min",
    title: "A straight answer",
    body: "What we'd build for you, what it would cost, and how long it would really take.",
  },
];

export default function BookDemoPage() {
  return (
    <>
      <PageHero
        eyebrow="Book a demo"
        title="A short working session about your business."
        intro="30 minutes with someone who'll ask how you run things, then show you how our field service software would fit. Not a canned product tour."
        compact
      />

      <Chapter className="pt-4 sm:pt-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <h2 className="font-display text-lg font-bold text-white">What we&apos;ll cover</h2>
            <ol className="mt-4 space-y-4">
              {agenda.map((item, i) => (
                <li key={item.title} className="flex gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#E1E0CC] font-display text-sm font-bold text-dusk-night">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-white">
                      {item.title} <span className="font-normal text-white/50">· {item.time}</span>
                    </p>
                    <p className="mt-0.5 text-white/70">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-10 glass-card drift-card p-5">
              <p className="font-semibold text-white">Rather just talk to someone?</p>
              <a
                href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}
                className="mt-2 inline-flex items-center gap-2 font-display text-xl font-bold text-white hover:underline"
              >
                <Phone aria-hidden className="size-5" />
                {site.phone}
              </a>
              <p className="mt-1 text-sm text-white/55">{site.supportHours}. A person picks up.</p>
            </div>
          </div>

          <div className="order-first min-w-0 lg:order-none">
            <DemoForm />
          </div>
        </div>
      </Chapter>
    </>
  );
}
