"use client";
// One terminal instance mounted in the app layout.
// On "/" it boots and sits over <TerminalSlot> (hero); on other routes it is a float window the
// user can drag anywhere (title bar) or minimize. Mode changes morph the frame with a FLIP tween.
// Inside: a chat with Gin's agent, built from React Bits (PromptBar, LatticeLoader, StatusMark).

import gsap from "gsap";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import { cn } from "@/lib/utils";
import { askAgent, type Turn } from "./agent-stub";
import { BOOT, INIT, runPreset, type Line, type OutLine } from "./commands";
import { BootingCtx, INTRO_MS, type Mode } from "./shared";
import { FLOAT_SIZE, GEOMETRY, TerminalShell } from "./shell";

type Box = { top: number; left: number; width: number; height: number };

const TerminalCtx = createContext<{
  setSlot: (el: HTMLDivElement | null) => void;
} | null>(null);

/** Where each view shrinks to / grows from on minimize and restore. */
const ORIGIN: Record<Mode, string> = {
  hero: "50% 50%",
  float: "100% 100%",
  min: "50% 100%",
};

// Minimized survives reloads and visits to the home page (this tab only). A visit that lands
// on another page first starts minimized, so the window doesn't cover what they came to read.
const MIN_KEY = "ask-terminal:minimized";
const minListeners = new Set<() => void>();
const readMinimized = () => {
  if (sessionStorage.getItem(MIN_KEY) === null)
    sessionStorage.setItem(
      MIN_KEY,
      window.location.pathname === "/" ? "0" : "1",
    );
  return sessionStorage.getItem(MIN_KEY) === "1";
};
const writeMinimized = (v: boolean) => {
  sessionStorage.setItem(MIN_KEY, v ? "1" : "0");
  minListeners.forEach((l) => l());
};
const subscribeMinimized = (l: () => void) => {
  minListeners.add(l);
  return () => {
    minListeners.delete(l);
  };
};

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const noopSubscribe = () => () => {};

let nextId = 0;
const withIds = (lines: OutLine[]): Line[] =>
  lines.map((l) => ({ ...l, id: nextId++ }));

export function AskTerminalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [slot, setSlot] = useState<HTMLDivElement | null>(null);
  const [heroBox, setHeroBox] = useState<Box | null>(null);
  const minimized = useSyncExternalStore(
    subscribeMinimized,
    readMinimized,
    () => false,
  );
  const [lines, setLines] = useState<Line[]>(() => withIds(BOOT));
  const [busy, setBusy] = useState(false);
  const [booting, setBooting] = useState(true);
  const booted = useRef(false);
  const turns = useRef<Turn[]>([]);
  const stopped = useRef(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const lastRect = useRef<DOMRect | null>(null);
  const tween = useRef<gsap.core.Tween | null>(null);

  const [floatPos, setFloatPos] = useState<{ x: number; y: number } | null>(
    null,
  );

  // Last line seen before minimizing; anything newer shows as a NEW reply on the launcher.
  const [seen, setSeen] = useState({ id: -1, pendingId: -1 });
  // Home page: always open over its slot, never minimized. Elsewhere the stored choice
  // applies: float window, or the launcher at the bottom middle.
  const docked = Boolean(slot && heroBox);
  const showLauncher = minimized && !slot;
  const mode: Mode = showLauncher ? "min" : docked ? "hero" : "float";
  // The window stays hidden until its first real spot is known (client state read; on the home
  // page, the slot measured), then appears there without a transition.
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const [placed, setPlaced] = useState(false);
  if (!placed && hydrated && (pathname !== "/" || docked)) setPlaced(true);
  const unread =
    showLauncher &&
    lines.some(
      (l) => !l.pending && (l.id > seen.id || l.id === seen.pendingId),
    );

  // Track the hero slot's box, relative to the layout root the frame is positioned in.
  // ResizeObserver delivers its first callback before paint, so no sync measure is needed.
  useLayoutEffect(() => {
    if (!slot) return;
    const measure = () => {
      const root = frameRef.current?.parentElement;
      if (!root) return;
      const r = slot.getBoundingClientRect();
      const p = root.getBoundingClientRect();
      const next = {
        top: r.top - p.top,
        left: r.left - p.left,
        width: r.width,
        height: r.height,
      };
      setHeroBox((prev) =>
        prev &&
        prev.top === next.top &&
        prev.left === next.left &&
        prev.width === next.width &&
        prev.height === next.height
          ? prev
          : next,
      );
    };
    const ro = new ResizeObserver(measure);
    ro.observe(slot);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [slot]);

  // Mode changes animate. Minimize/restore: the old view already faded out (see `animateOut`),
  // the new one pops in from its corner. Hero ↔ float (route change): FLIP, the window flies
  // from its last on-screen box to the new one. The first placement does not animate.
  const prevMode = useRef<Mode | null>(null);
  useLayoutEffect(() => {
    const el = frameRef.current;
    if (!el || !placed) return;
    const from = prevMode.current;
    prevMode.current = mode;
    const next = el.getBoundingClientRect();
    const prev = lastRect.current;
    lastRect.current = next;
    if (!prev || from === null || reducedMotion()) return;
    tween.current?.kill();
    if (from === "min" || mode === "min") {
      tween.current = gsap.fromTo(
        el,
        { opacity: 0, scale: 0.92, y: 10 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.22,
          ease: "power2.out",
          transformOrigin: ORIGIN[mode],
          clearProps: "opacity,scale,y,transform,transformOrigin",
          onComplete: () => {
            lastRect.current = el.getBoundingClientRect();
          },
        },
      );
      return;
    }
    tween.current = gsap.fromTo(
      el,
      {
        x: prev.left - next.left,
        y: prev.top - next.top,
        width: prev.width,
        height: prev.height,
      },
      {
        x: 0,
        y: 0,
        width: next.width,
        height: next.height,
        duration: 0.6,
        ease: "power3.inOut",
        clearProps: "x,y,width,height,transform",
        onComplete: () => {
          lastRect.current = el.getBoundingClientRect();
        },
      },
    );
  }, [mode, placed]);

  // Keep the "from" box fresh while the hero scrolls with the page.
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const track = () => {
      if (!tween.current?.isActive())
        lastRect.current = el.getBoundingClientRect();
    };
    track();
    window.addEventListener("scroll", track, { passive: true });
    return () => window.removeEventListener("scroll", track);
  }, [heroBox, pathname]);

  // Boot: the intro deck plays one pass (any key or click skips), then init lines print and
  // the prompt appears. Once per page load: the provider lives in the layout.
  // Reduced motion: no intro pass and no staggered lines.
  const finishIntro = useCallback(() => {
    if (booted.current) return;
    booted.current = true;
    const step = reducedMotion() ? 0 : 250;
    INIT.forEach((line, i) =>
      setTimeout(
        () => setLines((l) => [...l, ...withIds([line])]),
        step * (i + 1),
      ),
    );
    setTimeout(() => setBooting(false), step * (INIT.length + 1));
  }, []);

  useEffect(() => {
    const timer = setTimeout(finishIntro, reducedMotion() ? 0 : INTRO_MS);
    // The skip key only skips (Space would otherwise scroll the page).
    const onKey = (e: KeyboardEvent) => {
      if (booted.current) return;
      e.preventDefault();
      finishIntro();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [finishIntro]);

  // Fade + shrink the current view toward its corner, then switch modes.
  const animateOut = (done: () => void) => {
    const el = frameRef.current;
    if (!el || reducedMotion()) return done();
    tween.current?.kill();
    tween.current = gsap.to(el, {
      opacity: 0,
      scale: 0.92,
      y: 10,
      duration: 0.16,
      ease: "power2.in",
      transformOrigin: ORIGIN[mode],
      onComplete: done,
    });
  };
  const restore = () => animateOut(() => writeMinimized(false));
  const minimize = () => {
    setSeen({
      id: lines.at(-1)?.id ?? -1,
      pendingId: lines.find((l) => l.pending)?.id ?? -1,
    });
    animateOut(() => writeMinimized(true));
  };

  // Drag the float window by its title bar; the spot is kept across pages and minimize.
  const onDragStart = useCallback((e: React.PointerEvent) => {
    const el = frameRef.current;
    if (!el || (e.target as Element).closest("button")) return;
    e.preventDefault();
    const r = el.getBoundingClientRect();
    const dx = e.clientX - r.left;
    const dy = e.clientY - r.top;
    const move = (ev: PointerEvent) =>
      setFloatPos({
        x: Math.min(Math.max(ev.clientX - dx, 0), window.innerWidth - r.width),
        y: Math.min(
          Math.max(ev.clientY - dy, 0),
          window.innerHeight - r.height,
        ),
      });
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      lastRect.current = el.getBoundingClientRect();
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  }, []);

  const submit = async (raw: string) => {
    // A lone "@page" (PromptBar source) means: go there.
    const input = raw.trim().replace(/^@([\w-]+)$/, "cd $1");
    if (!input) return;
    const echo = withIds([{ tone: "cmd", text: raw.trim() }]);
    const preset = runPreset(input);
    if (preset) {
      if (preset.clear) setLines([]);
      else setLines((l) => [...l, ...echo, ...withIds(preset.lines)]);
      if (preset.navigate) router.push(preset.navigate);
      return;
    }
    const id = nextId++;
    setLines((l) => [
      ...l,
      ...echo,
      { id, tone: "agent", text: "", pending: true },
    ]);
    setBusy(true);
    stopped.current = false;
    let reply = "";
    for await (const chunk of askAgent(input, turns.current)) {
      if (stopped.current) {
        reply += " [stopped]";
        setLines((l) =>
          l.map((x) => (x.id === id ? { ...x, text: reply } : x)),
        );
        break;
      }
      reply += chunk;
      const text = reply;
      setLines((l) => l.map((x) => (x.id === id ? { ...x, text } : x)));
    }
    setLines((l) => l.map((x) => (x.id === id ? { ...x, pending: false } : x)));
    turns.current = [
      ...turns.current,
      { role: "user", text: input },
      { role: "agent", text: reply.trim() },
    ];
    setBusy(false);
  };

  const frameStyle = {
    ...(heroBox && {
      "--hero-top": `${heroBox.top}px`,
      "--hero-left": `${heroBox.left}px`,
      "--hero-w": `${heroBox.width}px`,
      "--hero-h": `${heroBox.height}px`,
    }),
    ...(floatPos && { "--fx": `${floatPos.x}px`, "--fy": `${floatPos.y}px` }),
  } as CSSProperties;

  return (
    <TerminalCtx.Provider value={{ setSlot }}>
      {children}
      <div
        ref={frameRef}
        data-testid="ask-terminal"
        data-mode={mode}
        data-booting={booting}
        onClick={booting ? finishIntro : undefined}
        style={frameStyle}
        className={cn(
          "z-40",
          !placed && "invisible",
          mode === "hero"
            ? "absolute z-10 top-[var(--hero-top)] left-[var(--hero-left)] w-[var(--hero-w)] h-[var(--hero-h)]"
            : mode === "float" && floatPos
              ? cn("fixed left-[var(--fx)] top-[var(--fy)]", FLOAT_SIZE)
              : GEOMETRY[mode],
        )}
      >
        <BootingCtx.Provider value={booting}>
          <TerminalShell
            mode={mode}
            lines={lines}
            busy={busy}
            onSubmit={submit}
            onStop={() => {
              stopped.current = true;
            }}
            unread={unread}
            minimize={minimize}
            restore={restore}
            onDragStart={docked ? undefined : onDragStart}
          />
        </BootingCtx.Provider>
      </div>
    </TerminalCtx.Provider>
  );
}

/** Reserves the hero spot on the page; the layout's terminal positions itself over it. */
export function TerminalSlot({ className }: { className?: string }) {
  const ctx = useContext(TerminalCtx);
  if (!ctx) throw new Error("TerminalSlot needs AskTerminalProvider");
  const { setSlot } = ctx;
  return <div ref={setSlot} className={cn("relative", className)} />;
}
