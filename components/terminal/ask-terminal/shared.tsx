"use client";
// The chat transcript (system intro, user messages, agent replies).

import Link from "next/link";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import CardSwap, { Card } from "@/components/ui/card-swap";
import LatticeLoader from "@/components/ui/lattice-loader";
import StatusMark from "@/components/ui/status-mark";
import { cn } from "@/lib/utils";
import { INTRO_CARDS, type Line, type Tone } from "./commands";

export type Mode = "hero" | "float" | "min";

export type ShellProps = {
  mode: Mode;
  lines: Line[];
  busy: boolean;
  onSubmit: (input: string) => void;
  /** Stop the streaming agent reply. */
  onStop: () => void;
  /** A reply arrived while minimized. */
  unread: boolean;
  minimize: () => void;
  restore: () => void;
  /** Pointer-down on the title bar starts a drag; absent while docked on the home page. */
  onDragStart?: (e: React.PointerEvent) => void;
};

/** True while the intro deck plays; the input waits until the terminal has initialised. */
export const BootingCtx = createContext(false);

/** Per-card interval while booting; the intro lasts one pass through the deck. */
export const INTRO_DELAY = 1400;
export const INTRO_MS = INTRO_CARDS.length * INTRO_DELAY;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** The intro: a stack of ASCII cards, one fact each, cycling on an interval (CardSwap). */
function IntroDeck({ hero }: { hero: boolean }) {
  const booting = useContext(BootingCtx);
  // Reduced motion: the deck holds still on its first card.
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => true,
  );
  return (
    <div className={cn("relative w-full", hero ? "h-60" : "h-52")}>
      <div className="absolute inset-0">
        <CardSwap
          width={hero ? 280 : 240}
          height={hero ? 168 : 150}
          cardDistance={hero ? 22 : 16}
          verticalDistance={hero ? 18 : 14}
          visibleCards={3}
          skewAmount={0}
          dim={1}
          cardRadius={0}
          delay={booting ? INTRO_DELAY : 4000}
          autoplay={!reducedMotion}
          className="[--swap-shadow:none]!"
        >
          {INTRO_CARDS.map((c, i) => (
            <Card
              key={c.label}
              style={{ background: "var(--c-bg)" }}
              className="flex flex-col border border-primary-fixed-dim font-mono"
            >
              <p className="flex justify-between px-3 py-1 border-b border-outline-variant text-[10px] tracking-widest text-primary-fixed-dim">
                <span>{`${String(i + 1).padStart(2, "0")} // ${c.label}`}</span>
                <span className="text-on-surface-variant">/{c.cmd}</span>
              </p>
              <pre
                className={cn(
                  "flex-1 min-h-0 grid place-items-center text-primary-fixed-dim",
                  // size/line-height together: tailwind-merge drops a separate leading-*.
                  hero ? "text-[10px]/[1.15]" : "text-[9px]/[1.15]",
                )}
              >
                {c.art}
              </pre>
              <p className="px-3 py-1.5 border-t border-outline-variant text-[11px] tracking-wider text-on-surface uppercase">
                {c.fact}
              </p>
            </Card>
          ))}
        </CardSwap>
      </div>
    </div>
  );
}

const TONE: Record<Tone, string> = {
  banner: "",
  cmd: "text-primary",
  out: "text-on-surface-variant",
  dim: "text-on-surface-variant opacity-60",
  accent: "text-primary-fixed-dim",
  error: "text-secondary",
  agent: "text-on-surface",
};

const NEON = "#1ad6b0";

function LineView({ line, hero }: { line: Line; hero: boolean }) {
  if (line.tone === "banner") return <IntroDeck hero={hero} />;
  if (line.tone === "agent") {
    if (line.pending && !line.text) {
      return (
        <LatticeLoader
          label="Thinking"
          color={NEON}
          shape="square"
          cellSize={3}
          gap={1}
          fontSize={11}
          showTimer
        />
      );
    }
    return (
      <p className="whitespace-pre-wrap break-words text-on-surface">
        {line.text}
        {line.pending && <span className="animate-blink-block">▮</span>}
      </p>
    );
  }
  const cls = cn("whitespace-pre-wrap break-words", TONE[line.tone]);
  if (line.href) {
    return (
      <Link
        href={line.href}
        className={cn(cls, "block hover:text-primary hover:underline")}
      >
        {line.text}
      </Link>
    );
  }
  return <p className={cls}>{line.text}</p>;
}

/** Head of the chat: the greeting. */
function Welcome({ hero }: { hero: boolean }) {
  return (
    <p
      className={cn(
        "max-w-[60ch] text-on-surface-variant",
        hero ? "text-sm/6" : "text-xs/5",
      )}
    >
      Welcome, Operator. GIN Portfolio is at your disposal. Navigate the node
      network to review current projects and system specifications.
    </p>
  );
}

type Block =
  | { kind: "system"; lines: Line[] }
  | { kind: "user"; line: Line }
  | { kind: "agent"; lines: Line[] };

/** Group the flat line log into chat messages: everything after a user line is its reply. */
function toBlocks(lines: Line[]): Block[] {
  const blocks: Block[] = [];
  let seenUser = false;
  for (const line of lines) {
    if (line.tone === "cmd") {
      seenUser = true;
      blocks.push({ kind: "user", line });
      continue;
    }
    const kind = seenUser ? "agent" : "system";
    const last = blocks.at(-1);
    if (last && last.kind === kind) last.lines.push(line);
    else blocks.push({ kind, lines: [line] });
  }
  return blocks;
}

function UserMessage({ line }: { line: Line }) {
  return (
    <div className="flex justify-end">
      <p className="max-w-[85%] px-2 py-1 border border-primary-fixed-dim/50 bg-primary-fixed-dim/10 text-primary whitespace-pre-wrap break-words">
        {line.text}
      </p>
    </div>
  );
}

function AgentMessage({ lines, hero }: { lines: Line[]; hero: boolean }) {
  const pending = lines.some((l) => l.pending);
  return (
    <div className="flex gap-2">
      <span className="grid place-items-center size-5 shrink-0 border border-primary-fixed-dim text-[9px] font-bold text-primary-fixed-dim">
        G
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5 mb-0.5 text-[9px] tracking-widest leading-5">
          <span className="text-primary-fixed-dim">GIN-AGENT</span>
          <StatusMark
            status={pending ? "running" : "done"}
            color={NEON}
            size={10}
          />
        </div>
        <div className="space-y-0.5">
          {lines.map((l) => (
            <LineView key={l.id} line={l} hero={hero} />
          ))}
        </div>
      </div>
    </div>
  );
}

/** The chat transcript; stays pinned to the newest message as content grows. */
export function Output({
  lines,
  mode,
  className,
}: {
  lines: Line[];
  mode: Mode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = ref.current;
    const content = contentRef.current;
    if (!box || !content) return;
    const ro = new ResizeObserver(() =>
      box.scrollTo({ top: box.scrollHeight }),
    );
    ro.observe(content);
    return () => ro.disconnect();
  }, []);
  const hero = mode === "hero";
  const blocks = toBlocks(lines);
  return (
    <div
      ref={ref}
      className={cn(
        "min-h-0 overflow-y-auto font-mono text-xs leading-5 pr-1",
        className,
      )}
    >
      <div
        ref={contentRef}
        aria-live="polite"
        className="min-h-full flex flex-col gap-2.5 pb-1"
      >
        <Welcome hero={hero} />
        {blocks.map((b) =>
          b.kind === "user" ? (
            <UserMessage key={b.line.id} line={b.line} />
          ) : b.kind === "agent" ? (
            <AgentMessage key={b.lines[0].id} lines={b.lines} hero={hero} />
          ) : (
            <div
              key={b.lines[0].id}
              // Before the first message the intro sits in the middle of the window.
              className={cn("space-y-0.5", blocks.length === 1 && "my-auto")}
            >
              {b.lines.map((l) => (
                <LineView key={l.id} line={l} hero={hero} />
              ))}
            </div>
          ),
        )}
      </div>
    </div>
  );
}

export function ChromeDots({ className }: { className?: string }) {
  return (
    <div className={cn("flex gap-2", className)}>
      <div className="w-3 h-3 bg-primary-fixed-dim rounded-full opacity-50" />
      <div className="w-3 h-3 bg-primary-fixed-dim rounded-full opacity-30" />
      <div className="w-3 h-3 bg-primary-fixed-dim rounded-full opacity-10" />
    </div>
  );
}
