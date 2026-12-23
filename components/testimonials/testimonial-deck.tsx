"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import CardSwap, { Card } from "@/components/ui/card-swap";
import { DigitalFlicker } from "@/components/ui/glitch-text";
import type { Testimonial } from "@/data/testimonials";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export function TestimonialDeck({ items }: { items: Testimonial[] }) {
  const container = useRef<HTMLDivElement>(null);
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState(0);
  const [focused, setFocused] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => true,
  );

  useEffect(() => {
    const observer = new ResizeObserver(([{ contentRect }]) => {
      setCompact(contentRect.width < 520);
    });
    observer.observe(container.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={container}
      data-testid="testimonial-deck"
      className="fill-page relative w-full h-full min-h-[34rem] flex-1 overflow-clip"
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      <div className="absolute inset-0">
        <CardSwap
          width={compact ? 300 : 540}
          height={compact ? 370 : 260}
          cardDistance={compact ? 30 : 60}
          verticalDistance={compact ? 48 : 60}
          depth={70}
          visibleCards={4}
          skewAmount={compact ? 2 : 3}
          cardRadius={0}
          delay={7000}
          autoplay={!reducedMotion && !focused}
          onChange={setActive}
        >
          {items.map((t, i) => (
            <Card
              key={t.name}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${items.length}`}
              aria-hidden={active !== i}
              inert={active !== i}
              data-testid="testimonial-card"
              data-active={active === i}
              style={{ background: "var(--color-surface-container-low)" }}
              className="flex flex-col gap-3 border border-outline-variant px-[5%] py-4"
            >
              <div className="flex items-start justify-between gap-3 border-b border-outline-variant pb-2">
                <span aria-hidden="true" className="material-symbols-outlined text-primary-fixed-dim">
                  format_quote
                </span>
                <div className="ml-auto text-right font-mono">
                  <p className="text-primary-fixed-dim uppercase">
                    {active === i ? <DigitalFlicker>{t.name}</DigitalFlicker> : t.name}
                  </p>
                  <p className="text-xs text-on-surface-variant">{t.role}</p>
                </div>
              </div>
              <blockquote className="font-body text-base leading-6 text-on-surface-variant italic">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
            </Card>
          ))}
        </CardSwap>
      </div>
    </div>
  );
}
