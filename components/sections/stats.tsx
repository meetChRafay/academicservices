const stats = [
  { value: "120+", label: "Projects shipped" },
  { value: "$8M+", label: "Revenue influenced for clients" },
  { value: "94%", label: "Repeat or referral rate" },
  { value: "6yrs", label: "Building on the edge of AI" },
];

export function Stats() {
  return (
    <section className="relative py-16">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-secondary/40 via-background to-background p-8 md:p-12">
          <div
            aria-hidden
            className="absolute -top-20 left-1/2 size-72 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
          />
          <dl className="relative grid gap-8 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center md:text-left">
                <dt className="bg-gradient-to-br from-white to-white/50 bg-clip-text text-4xl font-semibold tracking-tight text-transparent md:text-5xl">
                  {s.value}
                </dt>
                <dd className="mt-2 text-sm text-muted-foreground">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
