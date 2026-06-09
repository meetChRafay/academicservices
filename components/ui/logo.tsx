import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#top"
      className={cn(
        "group inline-flex items-center gap-2 text-base font-semibold tracking-tight text-foreground",
        className
      )}
    >
      <span className="relative grid size-8 place-items-center rounded-lg gradient-primary shadow-[0_0_20px_-5px_hsl(263_80%_66%/0.6)] transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="size-4 text-white"
          aria-hidden
        >
          <path
            d="M4 12c0-4.4 3.6-8 8-8s8 3.6 8 8m-16 0c0 4.4 3.6 8 8 8m-8-8h16m-8 8c4.4 0 8-3.6 8-8m-8 8V4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span>Cortex<span className="text-muted-foreground">.studio</span></span>
    </a>
  );
}
