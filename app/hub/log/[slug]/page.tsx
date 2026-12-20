import Link from "next/link";
import { notFound } from "next/navigation";
import { LOG_POSTS, getLogPost } from "@/data/log";
import { Badge } from "@/components/ui/badge";
import { LogMediaView } from "@/components/log/log-media";

export function generateStaticParams() {
  return LOG_POSTS.map((post) => ({ slug: post.slug }));
}

export default async function LogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getLogPost(slug);

  if (!post) {
    notFound();
  }

  const paragraphs = post.body.split("\n\n");

  return (
    <article className="mx-auto w-full max-w-[720px] px-5 py-8">
      <header className="border-b border-outline-variant pb-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs uppercase tracking-[0.08em] text-on-surface-variant">
          <span className="text-primary-fixed-dim">{post.id}</span>
          <time dateTime={post.date}>{post.date}</time>
          <span>{"//"} DISPATCH_ENTRY</span>
        </div>
      </header>

      <div className="mt-6 flex flex-col gap-4">
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="text-sm leading-7 text-on-surface">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-8">
        <LogMediaView media={post.media} />
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <Badge variant="tech" key={tag}>
            {tag.toLowerCase()}
          </Badge>
        ))}
      </div>

      <footer className="mt-10 border-t border-outline-variant pt-4">
        <Link
          href="/hub/log"
          className="font-mono text-xs uppercase tracking-[0.08em] text-on-surface-variant transition-colors hover:text-primary-fixed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          ← BACK_TO_LOG
        </Link>
      </footer>
    </article>
  );
}
