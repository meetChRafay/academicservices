import { ArrowUpRight } from "lucide-react";
import { Card } from "../ui/card";
import { SectionHeading } from "../ui/section-heading";

const projects = [
  {
    name: "Northwind Health",
    category: "Web Platform · Healthcare",
    metric: "+184% bookings",
    description:
      "Rebuilt patient portal with a custom design system and AI triage. Cut booking time from 9 min → 90s.",
    gradient: "from-violet-500/40 via-fuchsia-500/20 to-transparent",
  },
  {
    name: "Forge Capital",
    category: "AI Automation · Fintech",
    metric: "12 FTE saved",
    description:
      "Deployed an AI agent suite for KYC, document review, and inbound qualification. ROI under 90 days.",
    gradient: "from-cyan-500/40 via-blue-500/20 to-transparent",
  },
  {
    name: "Atlas Robotics",
    category: "Web App · Industrial",
    metric: "<800ms TTI",
    description:
      "Custom fleet dashboard with realtime telemetry, role-based access, and one-click deploys.",
    gradient: "from-emerald-500/40 via-cyan-500/20 to-transparent",
  },
  {
    name: "Vega Foods",
    category: "E-commerce · DTC",
    metric: "+38% AOV",
    description:
      "Headless storefront with personalized recommendations powered by an in-house ranking model.",
    gradient: "from-amber-500/40 via-rose-500/20 to-transparent",
  },
];

export function Work() {
  return (
    <section id="work" className="relative py-24 md:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title="Work that ships. Numbers that move."
          description="A few engagements we're proud of. Real production work, real outcomes."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <Card
              key={p.name}
              className="group cursor-pointer p-0 transition-transform duration-300 hover:-translate-y-1"
            >
              <div
                className={`relative aspect-[16/10] overflow-hidden rounded-t-2xl bg-gradient-to-br ${p.gradient}`}
              >
                <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <span className="rounded-full border border-border/60 bg-background/60 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
                    {p.metric}
                  </span>
                  <span className="grid size-9 place-items-center rounded-full border border-border/60 bg-background/60 backdrop-blur transition-transform group-hover:rotate-45">
                    <ArrowUpRight className="size-4 text-foreground" />
                  </span>
                </div>
              </div>
              <div className="p-6">
                <p className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                  {p.category}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {p.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
