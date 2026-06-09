import { ArrowRight, Calendar } from "lucide-react";
import { buttonVariants } from "../ui/button";

export function CTA() {
  return (
    <section className="relative py-16">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl border border-border/60 p-10 md:p-16">
          <div className="absolute inset-0 gradient-primary opacity-[0.18]" aria-hidden />
          <div
            aria-hidden
            className="absolute -top-32 -right-32 size-96 rounded-full bg-accent/40 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute -bottom-32 -left-32 size-96 rounded-full bg-primary/40 blur-3xl"
          />
          <div className="relative grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="text-balance text-3xl font-semibold tracking-tight gradient-text md:text-5xl">
                Ready to compound your team's output?
              </h2>
              <p className="mt-4 max-w-xl text-base text-muted-foreground md:text-lg">
                30-minute intro call. We'll listen, ask sharp questions, and
                send a one-page plan within 48 hours — even if you don't hire us.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:items-end">
              <a href="#contact" className={buttonVariants({ size: "lg" })}>
                <Calendar className="size-4" />
                Book intro call
              </a>
              <a
                href="#contact"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                Email us instead
                <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
