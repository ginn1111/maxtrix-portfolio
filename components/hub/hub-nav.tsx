"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const HUB_TABS = [
  { href: "/hub/log", label: "LOG" },
  { href: "/hub/blog", label: "BLOG" },
];

export function HubNav() {
  const pathname = usePathname();
  return (
    <nav
      className="mx-auto flex w-full max-w-container-max items-center gap-6 border-b border-outline-variant px-5 py-4"
      aria-label="Hub navigation"
    >
      <span className="font-heading text-sm uppercase text-primary-fixed-dim">
        HUB://
      </span>
      {HUB_TABS.map((tab) => {
        const isActive =
          pathname === tab.href || pathname.startsWith(`${tab.href}/`);
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`font-mono text-xs uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              isActive
                ? "border-b border-primary-fixed text-primary-fixed"
                : "text-on-surface-variant hover:text-primary-fixed"
            }`}
          >
            [{tab.label}]
          </Link>
        );
      })}
    </nav>
  );
}
