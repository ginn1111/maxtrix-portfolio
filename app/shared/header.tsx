"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DigitalFlicker } from "@/components/ui/glitch-text";
import { MobileMenu } from "./mobile-menu";
import { NAV_ITEMS, isNavActive } from "./sidebar";

export function Header() {
  const pathname = usePathname();
  const current =
    pathname === "/"
      ? "HOME"
      : NAV_ITEMS.find((nav) => isNavActive(pathname, nav.href))?.label;
  return (
    <header className="fixed top-0 w-full z-50 px-margin py-unit border-b border-outline-variant bg-background/90">
      <div className="flex md:hidden justify-between items-center gap-gutter min-h-12">
        <Link
          href="/"
          className="font-heading uppercase tracking-tighter text-primary-fixed-dim"
        >
          <DigitalFlicker>GIN</DigitalFlicker>
        </Link>
        <span
          data-testid="current-page"
          className="font-mono text-code-sm uppercase text-primary-fixed truncate"
        >
          {current}
        </span>
        <MobileMenu />
      </div>
    </header>
  );
}
