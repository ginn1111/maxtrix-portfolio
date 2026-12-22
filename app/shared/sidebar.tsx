"use client";

import { DigitalFlicker } from "@/components/ui/glitch-text";
import { ScrambleText } from "@/components/ui/scramble-text";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  href: string;
  label: string;
  icon: string;
  scrambleText: string;
};

export const NAV_ITEMS: NavItem[] = [
  {
    href: "/specs",
    label: "USER_SPECS",
    icon: "terminal",
    scrambleText: "ROOT_ACCESS",
  },
  {
    href: "/experiences",
    label: "EXPERIENCES",
    icon: "work_history",
    scrambleText: "CAREER_LOG",
  },
  {
    href: "/case-studies",
    label: "CASE_STUDIES",
    icon: "cases",
    scrambleText: "PAID_NODES",
  },
  {
    href: "/projects",
    label: "PROJECTS",
    icon: "account_tree",
    scrambleText: "DATA_NODES",
  },
  {
    href: "/workflow",
    label: "WORKFLOW",
    icon: "hub",
    scrambleText: "AGENT_MESH",
  },
  {
    href: "/testimonials",
    label: "TESTIMONIALS",
    icon: "format_quote",
    scrambleText: "FEEDBACK_DATA",
  },
  {
    href: "/hub",
    label: "HUB",
    icon: "menu_book",
    scrambleText: "DATA_LOGS",
  },
  {
    href: "/contact",
    label: "CONTACT",
    icon: "lock",
    scrambleText: "ENCRYPT_MSG",
  },
];

export function isNavActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavItem({ href, label, icon, scrambleText }: NavItem) {
  const pathname = usePathname();
  const isActive = isNavActive(pathname, href);

  return (
    <Link
      href={href}
      className={`px-4 py-3 flex items-center gap-3 font-mono text-code-sm uppercase transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
        isActive
          ? "bg-primary-container text-on-primary-container border-l-4 border-primary-fixed-dim"
          : "text-on-surface-variant hover:text-primary-fixed hover:bg-surface-container"
      }`}
    >
      <span className="material-symbols-outlined shrink-0" aria-hidden="true">
        {icon}
      </span>
      <ScrambleText
        className="hidden md:inline"
        text={label}
        scrambleText={scrambleText}
      />
    </Link>
  );
}

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-full z-40 flex-col border-r border-outline-variant bg-background w-[var(--rail)] hidden md:flex rounded-none">
      <div className="lg:px-6 lg:py-7 border-b border-outline-variant mb-4">
        <div className="flex items-center gap-3 justify-center lg:py-0 py-3">
          <div>
            <Link
              href="/"
              className="font-heading text-headline-lg font-bold text-primary-fixed-dim drop-shadow-[0_0_8px_var(--c-success)] font-mono"
            >
              <DigitalFlicker>
                <ScrambleText text="GIN.v0.3.2026" isHover={false} />
              </DigitalFlicker>
            </Link>
            <p className="text-[10px] text-primary-fixed-dim opacity-70 animate-pulse hidden lg:inline">
              SECURE_SESSION_ACTIVE
            </p>
          </div>
        </div>
      </div>
      <nav className="flex-1 flex flex-col">
        {NAV_ITEMS.map((item) => (
          <NavItem key={item.href} {...item} />
        ))}
      </nav>
    </aside>
  );
}
