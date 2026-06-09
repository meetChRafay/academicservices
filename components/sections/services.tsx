import {
  Code2,
  Bot,
  Layers,
  Smartphone,
  Workflow,
  MessageSquareCode,
  Database,
  Gauge,
  ArrowUpRight,
} from "lucide-react";
import { Card } from "../ui/card";
import { SectionHeading } from "../ui/section-heading";

const pillars = [
  {
    icon: Code2,
    eyebrow: "Pillar 01",
    title: "Website Development",
    description:
      "From marketing sites to production-grade web apps. Designed to convert, built to scale.",
    items: [
      { icon: Layers, label: "Landing pages & marketing sites" },
      { icon: Gauge, label: "SaaS dashboards & web apps" },
      { icon: Smartphone, label: "E-commerce & headless storefronts" },
      { icon: Code2, label: "Design systems & component libraries" },
    ],
    accent: "from-violet-500/30 to-fuchsia-500/10",
  },
  {
    icon: Bot,
    eyebrow: "Pillar 02",
    title: "AI Automation",
    description:
      "Custom agents and pipelines that take real work off your team's plate — quietly and reliably.",
    items: [
      { icon: Workflow, label: "Workflow automation (n8n, Zapier, custom)" },
      { icon: MessageSquareCode, label: "AI agents & chatbots (RAG, tools)" },
      { icon: Database, label: "Data pipelines & internal copilots" },
      { icon: Bot, label: "Voice agents & inbound qualification" },
    ],
    accent: "from-cyan-500/30 to-emerald-500/10",
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="What we do"
          title="Two pillars. One studio that compounds your growth."
          description="We pair a design-led product team with an applied AI team. The websites we ship feed your AI; the AI feeds your pipeline."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {pillars.map((p) => (
            <Card key={p.title} className="group p-8 md:p-10">
              <div
                aria-hidden
                className={`absolute -top-24 -right-24 size-64 rounded-full bg-gradient-to-br ${p.accent} blur-3xl`}
              />

              <div className="relative flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-xl border border-border bg-secondary/40">
                    <p.icon className="size-5 text-foreground" />
                  </span>
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                    {p.eyebrow}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                    {p.description}
                  </p>
                </div>

                <ul className="grid gap-2">
                  {p.items.map((it) => (
                    <li
                      key={it.label}
                      className="group/item flex items-center gap-3 rounded-xl border border-border/40 bg-secondary/20 px-4 py-3 text-sm text-foreground transition-colors hover:border-border hover:bg-secondary/40"
                    >
                      <it.icon className="size-4 text-accent" />
                      <span className="flex-1">{it.label}</span>
                      <ArrowUpRight className="size-4 text-muted-foreground opacity-0 transition-all group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:opacity-100" />
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
