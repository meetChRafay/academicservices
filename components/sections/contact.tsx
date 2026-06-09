"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Mail, MapPin, Clock } from "lucide-react";
import { Input, Textarea } from "../ui/input";
import { Button } from "../ui/button";
import { SectionHeading } from "../ui/section-heading";

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Start a conversation"
          title="Tell us what you're building."
          description="We respond personally within one business day. No sales scripts, no follow-up gauntlet."
        />

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-6 rounded-2xl border border-border/60 bg-card/40 p-8 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-foreground">
              Reach us directly
            </h3>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-secondary/40">
                  <Mail className="size-4 text-accent" />
                </span>
                <div>
                  <p className="text-muted-foreground">Email</p>
                  <a
                    href="mailto:hello@cortex.studio"
                    className="text-foreground hover:underline"
                  >
                    hello@cortex.studio
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-secondary/40">
                  <MapPin className="size-4 text-accent" />
                </span>
                <div>
                  <p className="text-muted-foreground">Studio</p>
                  <p className="text-foreground">Remote · HQ in Lisbon, PT</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-secondary/40">
                  <Clock className="size-4 text-accent" />
                </span>
                <div>
                  <p className="text-muted-foreground">Response time</p>
                  <p className="text-foreground">&lt; 1 business day</p>
                </div>
              </li>
            </ul>

            <div className="mt-auto rounded-xl border border-border/40 bg-secondary/20 p-4 text-xs text-muted-foreground">
              Prefer to schedule? Drop a Calendly link in the message and we'll
              meet you on your calendar.
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="flex flex-col gap-4 rounded-2xl border border-border/60 bg-card/40 p-8 backdrop-blur-sm"
          >
            {sent ? (
              <div className="flex flex-col items-center gap-3 py-12 text-center">
                <CheckCircle2 className="size-10 text-accent" />
                <h3 className="text-xl font-semibold text-foreground">
                  Message received.
                </h3>
                <p className="max-w-sm text-sm text-muted-foreground">
                  We'll be in touch within one business day. Thanks for reaching
                  out.
                </p>
              </div>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-2 text-sm text-muted-foreground">
                    Name
                    <Input
                      name="name"
                      required
                      placeholder="Your name"
                      autoComplete="name"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm text-muted-foreground">
                    Email
                    <Input
                      name="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      autoComplete="email"
                    />
                  </label>
                </div>
                <label className="flex flex-col gap-2 text-sm text-muted-foreground">
                  Company
                  <Input
                    name="company"
                    placeholder="Company or product"
                    autoComplete="organization"
                  />
                </label>
                <label className="flex flex-col gap-2 text-sm text-muted-foreground">
                  What are you building?
                  <Textarea
                    name="message"
                    required
                    placeholder="A few sentences about your project, timeline, and budget."
                  />
                </label>

                <Button type="submit" size="lg" className="mt-2 self-start">
                  Send message
                  <ArrowRight className="size-4" />
                </Button>
                <p className="text-xs text-muted-foreground">
                  By submitting you agree to our minimal privacy policy. We
                  don't share or sell data, ever.
                </p>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
