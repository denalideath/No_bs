/**
 * Site-wide settings. Change the brand name, contact details and CTA wording here.
 */
export const site = {
  name: "Service as a Software",
  descriptor: "Field service management software",
  description:
    "Custom field service management software, built around the way your business actually works. Your workflows, your people and your processes, all in one platform.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // 555-01xx numbers are reserved for fiction. Replace with the real support line.
  phone: "(555) 010-0142",
  supportHours: "Mon–Fri, 7am–6pm",
  supportLine: "The FSM components you need. None of the stuff you don't.",
  copyrightYear: 2026,
} as const;

export const ctas = {
  primary: { label: "See What We Can Build for You", href: "/book-a-demo" },
  secondary: { label: "See How It Works", href: "/how-it-works" },
  /** The one button at the end of every page: a free assessment, booked from the demo page. */
  assessment: { label: "Get My Free Assessment", href: "/book-a-demo" },
} as const;

export const mainNav = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Features", href: "/features" },
  { label: "Integrations", href: "/integrations" },
  { label: "Switching", href: "/switching" },
  { label: "Industries", href: "/industries" },
] as const;

export const footerNav = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Integrations", href: "/integrations" },
    ],
  },
  {
    heading: "Getting started",
    links: [
      { label: "How it works", href: "/how-it-works" },
      { label: "Switching & migration", href: "/switching" },
      { label: "Book a demo", href: "/book-a-demo" },
    ],
  },
  {
    heading: "Who it's for",
    links: [
      { label: "Irrigation", href: "/industries/irrigation" },
      { label: "Roofing", href: "/industries/roofing" },
      { label: "Plumbing", href: "/industries/plumbing" },
      { label: "HVAC", href: "/industries/hvac" },
      { label: "Cleaning", href: "/industries/cleaning" },
      { label: "Customer stories", href: "/customer-stories" },
    ],
  },
] as const;

/**
 * The three conversion paths from the strategy. Each one leads to the same
 * short discovery conversation, but the form and follow-up are tailored.
 */
export const conversionPaths = [
  {
    id: "new",
    audience: "New to field service software",
    situation: "We run on spreadsheets, paper, texts and memory.",
    offer: "See your first FSM built around your business.",
    cta: "Show me my FSM",
  },
  {
    id: "switching",
    audience: "Unhappy with your current FSM",
    situation: "We have an FSM. It just isn't working for us.",
    offer: "Get an FSM switching assessment.",
    cta: "Get my assessment",
  },
  {
    id: "comparing",
    audience: "Comparing options",
    situation: "We're weighing up a few FSMs right now.",
    offer: "See what your first week looks like.",
    cta: "Show me week one",
  },
] as const;

export type ConversionPathId = (typeof conversionPaths)[number]["id"];

export function isConversionPathId(value: unknown): value is ConversionPathId {
  return conversionPaths.some((p) => p.id === value);
}
