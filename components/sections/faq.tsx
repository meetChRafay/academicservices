"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { SectionHeading } from "../ui/section-heading";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "How quickly can you start?",
    a: "Most weeks we can kick off within 5–10 business days. Urgent timelines? Tell us in your intro call — we keep a small amount of capacity for time-sensitive launches.",
  },
  {
    q: "Do you only build with Next.js?",
    a: "We default to Next.js + Tailwind because it gets us to a polished result faster, but we ship in Astro, Remix, SvelteKit, and plain HTML when it's the right tool. We'll recommend based on your team's stack and ops.",
  },
  {
    q: "Which AI stack do you use for automations?",
    a: "Mostly Anthropic Claude + OpenAI on the model side, with n8n, Temporal, or custom Node/Python workers for orchestration. We choose based on latency, cost, and your team's ability to maintain it after handoff.",
  },
  {
    q: "Will my team be able to maintain what you build?",
    a: "Yes — that's a hard requirement, not a nice-to-have. Every engagement ends with documentation, a recorded walkthrough, and 2 weeks of post-launch support included.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Of course. Mutual NDA on request before our first technical conversation.",
  },
  {
    q: "What if we already have a designer or in-house dev team?",
    a: "Great — we work alongside in-house teams all the time. We can take on just the AI workstream, just the front-end build, or embed as a pod inside your existing process.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="FAQ"
          title="Answers to what you're about to ask."
          description="Didn't find it? Drop us a note — we reply in under a business day."
        />

        <div className="mx-auto mt-16 max-w-3xl divide-y divide-border/60 rounded-2xl border border-border/60 bg-card/40 backdrop-blur-sm">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-secondary/30"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-medium text-foreground">
                    {f.q}
                  </span>
                  <span
                    className={cn(
                      "grid size-7 shrink-0 place-items-center rounded-full border border-border bg-secondary/40 transition-transform duration-300",
                      isOpen && "rotate-180"
                    )}
                  >
                    {isOpen ? (
                      <Minus className="size-3.5 text-foreground" />
                    ) : (
                      <Plus className="size-3.5 text-foreground" />
                    )}
                  </span>
                </button>
                <div
                  className={cn(
                    "grid overflow-hidden px-5 transition-[grid-template-rows,padding] duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
