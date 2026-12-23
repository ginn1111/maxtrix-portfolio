"use client";

import { AskTerminalProvider } from "@/components/terminal/ask-terminal";
import LetterGlitch from "@/components/ui/letter-glitch";
import { Footer } from "./footer";
import { Header } from "./header";
import { Sidebar } from "./sidebar";

const GLITCH_COLORS = ["#1ad6b0", "#18e000"];

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-on-background relative isolate overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
      >
        <LetterGlitch
          baseColor="#83f5c8"
          glitchColors={GLITCH_COLORS}
          baseOpacity={0.08}
          centerFade={0.6}
        />
      </div>
      <AskTerminalProvider>
        <Sidebar />
        <Header />
        <main className="md:ml-[var(--rail)] md:pt-8 py-14 px-margin min-h-screen flex flex-col items-center relative @container">
          <div className="w-full max-w-[var(--maxw)] flex flex-col items-center has-[>.fill-page]:flex-1">
            {children}
          </div>
        </main>
        <Footer />
      </AskTerminalProvider>
    </div>
  );
}
