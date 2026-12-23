import type { CaseStudy } from "@/data/case-studies";

export function CaseStudyArticle({ study }: { study: CaseStudy }) {
  return (
    <section
      aria-labelledby="case-study-title"
      className="max-w-container-max mx-auto w-full px-5 pb-16 mt-8"
    >
      <p className="font-mono text-code-sm text-on-surface-variant mb-4">
        {study.kicker}
      </p>
      <h1 id="case-study-title" className="text-4xl font-bold">
        {study.title}
      </h1>
      <p className="mt-4 text-on-surface-variant">{study.summary}</p>
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {study.sections?.map((section) => (
          <article
            key={section.id}
            className="border border-outline-variant bg-surface-container-low p-4"
          >
            <h3 className="font-mono text-code-sm text-primary-fixed-dim mb-2">
              {section.heading}
            </h3>
            {section.body.length > 0 ? (
              section.body.map((p) => (
                <p key={p} className="text-on-surface-variant">
                  {p}
                </p>
              ))
            ) : (
              <p className="font-mono text-code-sm text-on-surface-variant opacity-60">
                Not written yet.
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
