import { Quote } from "lucide-react";
import { Card } from "../ui/card";
import { SectionHeading } from "../ui/section-heading";

const quotes = [
  {
    quote:
      "Cortex shipped a new marketing site and an AI sales assistant in six weeks. Inbound demos doubled in the first month after launch.",
    name: "Maya Chen",
    role: "Head of Growth, Northwind Health",
    initials: "MC",
    accent: "from-violet-500/40 to-fuchsia-500/40",
  },
  {
    quote:
      "Their team treated our codebase like it was their own. Clean handoff, great docs, and the AI workflows are still humming a year later.",
    name: "David Park",
    role: "CTO, Forge Capital",
    initials: "DP",
    accent: "from-cyan-500/40 to-blue-500/40",
  },
  {
    quote:
      "Easily the most senior agency we've worked with. They pushed back when we were wrong and made us look smarter in front of our board.",
    name: "Lena Okafor",
    role: "Founder, Vega Foods",
    initials: "LO",
    accent: "from-emerald-500/40 to-amber-500/40",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Testimonials"
          title="Teams who bet on us, ship faster."
          description="A few words from operators we've worked with."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {quotes.map((q) => (
            <Card key={q.name} className="flex flex-col gap-6 p-7">
              <Quote className="size-6 text-primary/70" />
              <p className="text-base leading-relaxed text-foreground">
                "{q.quote}"
              </p>
              <div className="mt-auto flex items-center gap-3 pt-4 border-t border-border/40">
                <span
                  className={`grid size-10 place-items-center rounded-full bg-gradient-to-br ${q.accent} text-sm font-semibold text-white`}
                >
                  {q.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{q.name}</p>
                  <p className="text-xs text-muted-foreground">{q.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
