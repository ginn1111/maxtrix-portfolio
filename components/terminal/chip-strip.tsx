import { cn } from "@/lib/utils";

const COPIES = 2;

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
      className={cn("overflow-hidden motion-reduce:overflow-visible", className)}
    >
      <div className="chip-strip-track flex w-max gap-2 motion-reduce:w-auto motion-reduce:block">
        {Array.from({ length: COPIES }, (_, copy) => (
          <ul
            key={copy}
            aria-hidden={copy > 0 ? true : undefined}
            data-chip-copy={copy}
            className={cn(
              "flex shrink-0 gap-2 motion-reduce:shrink motion-reduce:flex-wrap",
              copy > 0 && "motion-reduce:hidden",
            )}
          >
            {items.map((t) => (
              <li
                key={t}
                data-testid={copy === 0 ? "chip" : undefined}
                className="flex shrink-0 items-center gap-2 border border-primary-dim bg-surface-container-low px-3 py-2 font-mono text-code-sm text-primary-fixed-dim"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex size-5 items-center justify-center border border-primary-dim text-[10px] leading-none"
                >
                  {t.slice(0, 2).toUpperCase()}
                </span>
                {t}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
