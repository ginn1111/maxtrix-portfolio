import { BlogArchive } from "@/components/blog/blog-archive";
import { BLOG_POSTS } from "@/data/blog";

export default function BlogIndexPage() {
  return (
    <div className="mx-auto w-full max-w-container-max py-8">
      <header className="mb-6 border-b border-outline-variant px-5 pb-4">
        <h1 className="font-heading text-headline-lg font-bold uppercase text-primary-fixed-dim animate-flicker">
          BLOG.ARCHIVE
        </h1>
        <p className="mt-2 font-mono text-code-sm text-on-surface-variant">
          FETCHING KNOWLEDGE_ARCHIVE... [ OK ] | NODES_DETECTED:{" "}
          {BLOG_POSTS.length.toString().padStart(2, "0")}
        </p>
      </header>

      <section aria-labelledby="archive-title">
        <div className="mb-3 flex flex-col justify-between gap-2 px-5 text-[11px] uppercase tracking-[0.08em] text-on-surface-variant sm:flex-row">
          <span id="archive-title">ACTIVE_NODES:</span>
          <span>FILTER: ALL_STACKS</span>
        </div>
        <BlogArchive posts={BLOG_POSTS} />
      </section>
    </div>
  );
}
