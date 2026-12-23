import { TechLogo } from "./tech-logo";
import { cn } from "@/lib/utils";

const COPIES = 2;

// Marquee of tech logos + names with faded edges; pauses on hover.
export function ChipStrip({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  return (
    <div
      data-testid="chip-strip"
      className={cn(
        "overflow-hidden border-t border-outline-variant pt-4 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] motion-reduce:overflow-visible motion-reduce:[mask-image:none]",
        className,
      )}
    >
      <div className="chip-strip-track flex w-max motion-reduce:w-auto">
        {Array.from({ length: COPIES }, (_, copy) => (
          <ul
            key={copy}
            aria-hidden={copy > 0 ? true : undefined}
            data-chip-copy={copy}
            className={cn(
              "flex shrink-0 items-center gap-8 pr-8 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:gap-y-3 motion-reduce:pr-0",
              copy > 0 && "motion-reduce:hidden",
            )}
          >
            {items.map((t) => (
              <li
                key={t}
                data-testid={copy === 0 ? "chip" : undefined}
                className="flex shrink-0 items-center gap-2 font-mono text-code-sm text-on-surface-variant transition-all hover:scale-110 hover:text-primary-fixed-dim"
              >
                <TechLogo name={t} />
                {t.replace(/\s*\(.*\)$/, "")}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
