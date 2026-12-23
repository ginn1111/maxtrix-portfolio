import type { CaseStudy } from "@/data/case-studies";
import Link from "next/link";

export function CaseStudyIndex({ studies }: { studies: CaseStudy[] }) {
  return (
    <nav
      aria-label="Case studies"
      className="w-full px-5"
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {studies.map((study, i) => (
          <li key={study.id}>
            <Link
              href={`/case-studies/${study.id}`}
              className="block h-full border border-outline-variant bg-surface-container-low p-4 hover:border-primary-fixed-dim focus-visible:border-primary-fixed-dim"
            >
              <p className="font-mono text-code-sm text-on-surface-variant">
                {String(i + 1).padStart(2, "0")} / {study.kicker}
              </p>
              <h2 className="mt-2 text-xl font-bold text-on-background">
                {study.title}
              </h2>
              <p className="mt-2 text-on-surface-variant">{study.summary}</p>
              <p className="mt-3 font-mono text-code-sm text-primary-fixed-dim">
                {study.tags.join(" · ")}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
