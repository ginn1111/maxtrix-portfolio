import { LogFeed } from "@/components/log/log-feed";
import { getSortedLogPosts } from "@/data/log";

export default function LogIndexPage() {
  const posts = getSortedLogPosts();
  return (
    <div className="mx-auto w-full max-w-container-max py-8">
      <header className="mb-6 border-b border-outline-variant px-5 pb-4">
        <h1 className="font-heading text-headline-lg font-bold uppercase text-primary-fixed-dim animate-flicker">
          LOG.DISPATCH
        </h1>
        <p className="mt-2 font-mono text-code-sm text-on-surface-variant">
          STREAMING DISPATCHES... [ OK ] | ENTRIES:{" "}
          {posts.length.toString().padStart(2, "0")} | SORT: NEWEST_FIRST
        </p>
      </header>

      <LogFeed posts={posts} />
    </div>
  );
}
