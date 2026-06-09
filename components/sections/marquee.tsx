const brands = [
  "Northwind",
  "Lumen Health",
  "Forge Capital",
  "Atlas Robotics",
  "Vega Foods",
  "Helix Bio",
  "Pulse Sports",
  "Quanta AI",
  "Riverline",
  "Solstice",
];

export function Marquee() {
  return (
    <section className="relative overflow-hidden border-y border-border/60 bg-secondary/20 py-10">
      <div className="container">
        <p className="mb-6 text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Trusted by ambitious teams worldwide
        </p>
      </div>
      <div
        className="relative flex overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div className="flex shrink-0 animate-marquee gap-14 pr-14">
          {[...brands, ...brands].map((b, i) => (
            <span
              key={i}
              className="select-none whitespace-nowrap text-2xl font-semibold tracking-tight text-muted-foreground/60 transition-colors hover:text-foreground"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
