import { cn } from "@/lib/utils";
import { Badge } from "./badge";

interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: Props) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start",
        className
      )}
    >
      {eyebrow && (
        <Badge>
          <span className="size-1.5 rounded-full bg-accent" />
          {eyebrow}
        </Badge>
      )}
      <h2 className="max-w-3xl text-balance text-3xl font-semibold leading-[1.1] tracking-tight gradient-text sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-balance text-base leading-relaxed text-muted-foreground md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
