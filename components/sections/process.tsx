import { Compass, PencilRuler, Rocket, LineChart } from "lucide-react";
import { SectionHeading } from "../ui/section-heading";

const steps = [
  {
    icon: Compass,
    title: "Discover",
    description:
      "We sit with your team, map the customer journey, and find the highest-leverage bets.",
    duration: "Week 1",
  },
  {
    icon: PencilRuler,
    title: "Design",
    description:
      "We prototype quickly — pixel-perfect mockups, real interactions, no fluff.",
    duration: "Week 2",
  },
  {
    icon: Rocket,
    title: "Build & Ship",
    description:
      "Production-grade code, clean handoff. We ship in sprints with weekly demos.",
    duration: "Week 3-6",
  },
  {
    icon: LineChart,
    title: "Iterate",
    description:
      "We monitor metrics, instrument feedback loops, and refine until it compounds.",
    duration: "Ongoing",
  },
];

export function Process() {
  return (
    <section id="process" className="relative py-24 md:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="How we work"
          title="A simple process. Repeatable results."
          description="Most engagements run 4–8 weeks. We move fast, document everything, and never disappear after launch."
        />

        <div className="relative mt-16">
          <div
            aria-hidden
            className="absolute left-1/2 top-8 hidden h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-border to-transparent md:block"
          />

          <ol className="grid gap-6 md:grid-cols-4">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="group relative flex flex-col gap-4 rounded-2xl border border-border/60 bg-card/40 p-6 backdrop-blur-sm transition-all duration-300 hover:bg-card/60"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-xl border border-border bg-background/80 shadow-sm">
                    <s.icon className="size-5 text-accent" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    0{i + 1}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                </div>
                <span className="mt-auto inline-flex w-fit rounded-full border border-border bg-secondary/40 px-2.5 py-1 text-xs text-muted-foreground">
                  {s.duration}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
