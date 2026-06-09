import { Check } from "lucide-react";
import { buttonVariants } from "../ui/button";
import { SectionHeading } from "../ui/section-heading";
import { cn } from "@/lib/utils";

const tiers = [
  {
    name: "Launchpad",
    price: "$6,500",
    cadence: "/ project",
    description: "For founders who need to ship a credible site, fast.",
    features: [
      "5-page marketing website",
      "Custom design + Tailwind/Next.js build",
      "CMS or static, your call",
      "Analytics + SEO foundations",
      "2 weeks · 1 round of revisions",
    ],
    cta: "Start with Launchpad",
    featured: false,
  },
  {
    name: "Studio",
    price: "$14,500",
    cadence: "/ project",
    description: "Web app or rich marketing site + one AI workflow built in.",
    features: [
      "Up to 15 pages or full web app",
      "Design system + component library",
      "1 AI workflow (chatbot, agent, or pipeline)",
      "Integrations: Stripe, Supabase, etc.",
      "4–6 weeks · weekly demos",
    ],
    cta: "Book a Studio call",
    featured: true,
  },
  {
    name: "Autopilot",
    price: "From $4,800",
    cadence: "/ month",
    description: "An embedded pod that ships continuously alongside your team.",
    features: [
      "Senior designer + engineer + AI lead",
      "Unlimited tasks, one in progress",
      "Async standups + weekly leadership sync",
      "AI ops & retainer infrastructure",
      "Pause or cancel any month",
    ],
    cta: "Reserve a pod",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 md:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple, transparent engagements."
          description="Fixed-scope projects or embedded retainer pods. No mystery invoices."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={cn(
                "relative flex flex-col gap-6 rounded-2xl border p-7",
                t.featured
                  ? "border-primary/40 bg-gradient-to-br from-primary/10 via-card/60 to-card/30 shadow-[0_0_60px_-20px_hsl(263_80%_66%/0.5)]"
                  : "border-border/60 bg-card/40"
              )}
            >
              {t.featured && (
                <span className="absolute -top-3 left-7 rounded-full gradient-primary px-3 py-1 text-xs font-semibold text-white">
                  Most popular
                </span>
              )}
              <div>
                <h3 className="text-lg font-semibold text-foreground">{t.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t.description}
                </p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-semibold tracking-tight text-foreground">
                  {t.price}
                </span>
                <span className="text-sm text-muted-foreground">{t.cadence}</span>
              </div>
              <ul className="flex flex-col gap-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-foreground">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary/20">
                      <Check className="size-3 text-primary" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={cn(
                  buttonVariants({
                    variant: t.featured ? "primary" : "outline",
                    size: "md",
                  }),
                  "mt-auto w-full"
                )}
              >
                {t.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
