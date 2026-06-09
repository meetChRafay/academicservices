import { ArrowRight, Sparkles, PlayCircle } from "lucide-react";
import { Badge } from "../ui/badge";
import { buttonVariants } from "../ui/button";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32"
    >
      {/* background fx */}
      <div className="absolute inset-0 -z-10 grid-bg" aria-hidden />
      <div
        className="absolute left-1/2 top-0 -z-10 h-[600px] w-[1100px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        aria-hidden
        style={{
          background:
            "radial-gradient(closest-side, hsl(263 80% 66% / 0.6), transparent)",
        }}
      />
      <div
        className="absolute right-0 top-40 -z-10 h-[420px] w-[420px] rounded-full opacity-30 blur-3xl animate-pulse-glow"
        aria-hidden
        style={{
          background:
            "radial-gradient(closest-side, hsl(187 92% 55% / 0.7), transparent)",
        }}
      />

      <div className="container">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <Badge>
            <Sparkles className="size-3.5 text-accent" />
            New · AI Automation Pods now available
          </Badge>

          <h1 className="mt-7 text-balance text-5xl font-semibold leading-[1.05] tracking-tight gradient-text sm:text-6xl md:text-7xl">
            Websites and AI automations,{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-br from-violet-300 via-fuchsia-300 to-cyan-200 bg-clip-text text-transparent">
                engineered to perform.
              </span>
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-muted-foreground md:text-lg">
            We design high-converting websites and ship AI automations that
            quietly run your operations. One studio. Two compounding revenue
            engines for your business.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
            <a
              href="#contact"
              className={buttonVariants({ size: "lg" })}
            >
              Start a project
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#work"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              <PlayCircle className="size-4" />
              See our work
            </a>
          </div>

          <div className="mt-12 flex flex-col items-center gap-4 text-xs text-muted-foreground sm:flex-row sm:gap-8">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {["bg-violet-500", "bg-cyan-500", "bg-fuchsia-500", "bg-emerald-500"].map(
                  (c, i) => (
                    <span
                      key={i}
                      className={`size-7 rounded-full border-2 border-background ${c}`}
                      aria-hidden
                    />
                  )
                )}
              </div>
              <span>120+ teams shipped this year</span>
            </div>
            <span className="hidden h-3 w-px bg-border sm:block" />
            <div className="flex items-center gap-1.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <svg
                  key={i}
                  viewBox="0 0 20 20"
                  className="size-4 fill-amber-400"
                  aria-hidden
                >
                  <path d="M10 1.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L10 14.9l-5.3 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
                </svg>
              ))}
              <span className="ml-1">4.9/5 average client rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
