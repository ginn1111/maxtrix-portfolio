"use client";
// The terminal window. Hero on the home page, a draggable float window elsewhere, a launcher
// at the bottom middle when minimized. Inside: the chat transcript and React Bits' PromptBar
// (one row) as the input ("/" commands incl. "/cd <page>", "@" pages, send/stop).

import { useContext } from "react";
import PromptBar, {
  type PromptBarCommand,
  type PromptBarSource,
} from "@/components/ui/prompt-bar";
import StarBorder from "@/components/ui/star-border";
import { cn } from "@/lib/utils";
import { PAGES, PRESETS } from "./commands";
import {
  BootingCtx,
  ChromeDots,
  Output,
  type Mode,
  type ShellProps,
} from "./shared";

const COMMANDS: PromptBarCommand[] = [
  ...PRESETS.filter((p) => !p.needsArg).map((p) => ({
    key: p.name,
    name: `/${p.name}`,
    description: p.hint,
  })),
  ...Object.entries(PAGES).map(([name, href]) => ({
    key: `cd:${name}`,
    name: `/cd ${name}`,
    description: `go to ${href}`,
  })),
];

const SOURCES: PromptBarSource[] = Object.entries(PAGES).map(
  ([name, href]) => ({ key: name, name, description: href }),
);

function ChatInput({
  busy,
  onSubmit,
  onStop,
}: Pick<ShellProps, "busy" | "onSubmit" | "onStop">) {
  const booting = useContext(BootingCtx);
  if (booting) {
    return (
      <p className="flex items-center h-10 px-3 border border-dashed border-outline-variant font-mono text-[11px] text-on-surface-variant">
        <span className="animate-pulse">booting…</span>
        <span className="ml-auto">any key to skip</span>
      </p>
    );
  }
  return (
    <PromptBar
      placeholder="Ask about Gin · / commands · @ pages"
      commands={COMMANDS}
      sources={SOURCES}
      efforts={[]}
      compact
      busy={busy}
      onSend={(text) => onSubmit(text)}
      onStop={onStop}
      background="#0f160f"
      menuBackground="#0f160f"
      color="#83f5c8"
      sparkColor="#1ad6b0"
      radius={0}
      width={4000}
      icons={false}
      className="font-mono text-xs! [&_textarea]:text-xs! [&_textarea]:outline-none!"
    />
  );
}

export function TerminalShell({
  mode,
  lines,
  busy,
  onSubmit,
  onStop,
  unread,
  minimize,
  restore,
  onDragStart,
}: ShellProps) {
  if (mode === "min") {
    // Launcher (bottom middle): StarBorder light running the outline; avatar with a status
    // dot, name + state, last reply, OPEN.
    const last = lines.findLast((l) => l.tone === "agent" || l.tone === "out");
    return (
      <StarBorder
        as="div"
        color="#1ad6b0"
        radius={0}
        stars={2}
        backgroundColor="#0f160f"
        onDoubleClick={restore}
        className="size-full flex! items-center! justify-start! gap-3! pl-3! pr-2! py-0! font-mono! font-normal! select-none"
      >
        <span className="relative grid place-items-center size-8 shrink-0 border border-primary-fixed-dim text-[11px] font-bold text-primary-fixed-dim">
          G
          <span
            className={cn(
              "absolute -top-1 -right-1 size-2",
              busy ? "bg-secondary animate-pulse" : "bg-primary",
            )}
          />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2 text-[10px] leading-4 tracking-widest">
            <span className="text-primary-fixed-dim">GIN-AGENT</span>
            <span className="text-on-surface-variant">
              {busy ? "typing…" : "online"}
            </span>
            {unread && (
              <span className="px-1 bg-primary-fixed-dim text-background">
                NEW
              </span>
            )}
          </span>
          <span className="block truncate text-[11px] leading-4 text-on-surface-variant">
            {last?.text.split("\n")[0] ?? "Ask me anything about Gin"}
          </span>
        </span>
        <button
          onClick={restore}
          aria-label="Restore terminal"
          className="shrink-0 h-7 px-2 border border-outline-variant text-[10px] tracking-widest text-primary-fixed-dim hover:border-primary-fixed-dim hover:text-primary"
        >
          OPEN
        </button>
      </StarBorder>
    );
  }
  const hero = mode === "hero";
  return (
    <div
      className={cn(
        "size-full flex flex-col bg-background border border-primary-fixed-dim",
        hero ? "p-3 md:p-6" : "p-3",
      )}
    >
      <div
        onPointerDown={hero ? undefined : onDragStart}
        className={cn(
          "flex items-center justify-between gap-3 mb-2 pb-2 border-b border-outline-variant select-none",
          !hero && "cursor-grab active:cursor-grabbing touch-none",
        )}
      >
        <ChromeDots />
        <p className="font-mono text-[10px] tracking-widest text-primary-fixed-dim truncate">
          {hero
            ? "STATUS: OPEN_FOR_FREELANCE // MODE: AI_ASSISTED"
            : "ASK_GIN // DRAG ME"}
        </p>
        {/* The home page never minimizes; the button only exists on the float window. */}
        {hero ? (
          <span className="w-4" />
        ) : (
          <button
            onClick={minimize}
            aria-label="Minimize terminal"
            className="font-mono text-primary-fixed-dim hover:text-primary px-1"
          >
            _
          </button>
        )}
      </div>
      <Output lines={lines} mode={mode} className="flex-1" />
      <div className="mt-2">
        <ChatInput busy={busy} onSubmit={onSubmit} onStop={onStop} />
      </div>
    </div>
  );
}

/** Default spots (bottom-right) for the float window and the minimized bar. */
export const GEOMETRY: Record<Exclude<Mode, "hero">, string> = {
  float:
    "fixed right-4 bottom-16 sm:bottom-12 w-[min(460px,calc(100vw-2rem))] h-[min(560px,72vh)]",
  min: "fixed left-[calc(50%-9rem)] bottom-16 sm:bottom-12 w-72 h-14",
};

/** Size of the float window, used when it has been dragged to an explicit spot. */
export const FLOAT_SIZE = "w-[min(460px,calc(100vw-2rem))] h-[min(560px,72vh)]";
