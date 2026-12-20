"use client";

import { RadioTower, RefreshCw, Unplug } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { LogPost } from "@/data/log";
import { Badge } from "@/components/ui/badge";
import { ScrambleText } from "@/components/ui/scramble-text";
import { AnonymousAvatar } from "./anonymous-avatar";
import { LogMediaView } from "./log-media";

const PAGE_SIZE = 3;
const HEARTS_KEY = "hub-log-hearts";

function readHearts() {
  if (typeof window === "undefined") return new Set<string>();

  try {
    const value: unknown = JSON.parse(localStorage.getItem(HEARTS_KEY) ?? "[]");
    return new Set(
      Array.isArray(value)
        ? value.filter((item): item is string => typeof item === "string")
        : [],
    );
  } catch {
    return new Set<string>();
  }
}

export function LogFeed({ posts }: { posts: LogPost[] }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [hearted, setHearted] = useState<Set<string>>(readHearts);
  const [syncing, setSyncing] = useState<Set<string>>(new Set());
  const [shareStatus, setShareStatus] = useState<Record<string, string>>({});
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLLIElement[]>([]);
  const animatedCountRef = useRef(0);
  const hasMore = visibleCount < posts.length;

  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};
    const start = animatedCountRef.current;
    const cards = cardsRef.current.slice(start, visibleCount);
    animatedCountRef.current = visibleCount;

    void import("gsap").then(({ default: gsap }) => {
      if (cancelled || cards.length === 0) return;
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const tween = gsap.fromTo(
        cards,
        reduceMotion
          ? { opacity: 0 }
          : { opacity: 0, x: -24, filter: "blur(2px)" },
        {
          opacity: 1,
          x: 0,
          filter: "blur(0px)",
          duration: reduceMotion ? 0 : 0.42,
          stagger: reduceMotion ? 0 : 0.08,
          ease: "power3.out",
        },
      );
      cleanup = () => tween.revert();
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [visibleCount]);

  useEffect(() => {
    if (!hasMore || !loadMoreRef.current) return;

    const target = loadMoreRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisibleCount((count) => Math.min(count + PAGE_SIZE, posts.length));
        }
      },
      { rootMargin: "240px" },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [hasMore, posts.length]);

  function toggleHeart(slug: string) {
    setHearted((current) => {
      const next = new Set(current);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      localStorage.setItem(HEARTS_KEY, JSON.stringify([...next]));
      return next;
    });

    setSyncing((current) => new Set(current).add(slug));
    void import("gsap").then(({ default: gsap }) => {
      const icon = document.querySelector(`[data-sync-button="${slug}"] svg`);
      if (!icon) return;
      gsap.fromTo(
        icon,
        { rotate: -180, scale: 0.5, opacity: 0 },
        {
          rotate: 0,
          scale: 1,
          opacity: 1,
          duration: 0.6,
          ease: "back.out(1.7)",
        },
      );
    });
    window.setTimeout(() => {
      setSyncing((current) => {
        const next = new Set(current);
        next.delete(slug);
        return next;
      });
    }, 600);
  }

  async function sharePost(post: LogPost) {
    const url = `${window.location.origin}/hub/log/${post.slug}`;

    try {
      if (navigator.share) {
        await navigator.share({ text: post.body.split("\n\n")[0], url });
        setShareStatus((current) => ({
          ...current,
          [post.slug]: "SIGNAL_RELAYED",
        }));
      } else {
        await navigator.clipboard.writeText(url);
        setShareStatus((current) => ({
          ...current,
          [post.slug]: "LINK_COPIED",
        }));
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setShareStatus((current) => ({
        ...current,
        [post.slug]: "SHARE_FAILED",
      }));
    }
  }

  if (posts.length === 0) {
    return (
      <p className="mx-5 border border-outline-variant bg-surface-container-low p-8 text-center font-mono text-xs uppercase tracking-[0.08em] text-on-surface-variant">
        NO_TRANSMISSIONS {"//"} CHANNEL_EMPTY
      </p>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[720px] px-5">
      <ul className="flex flex-col gap-3">
        {posts.slice(0, visibleCount).map((post, index) => {
          const isHearted = hearted.has(post.slug);
          const isSyncing = syncing.has(post.slug);
          return (
            <li
              key={post.slug}
              ref={(element) => {
                if (element) cardsRef.current[index] = element;
              }}
            >
              <article className="relative border border-outline-variant bg-surface-container-lowest transition-colors hover:border-primary">
                <span className="crosshair crosshair-tl" aria-hidden="true" />
                <span className="crosshair crosshair-br" aria-hidden="true" />

                <header className="flex items-center gap-3 border-b border-outline-variant px-5 py-4">
                  <AnonymousAvatar />
                  <div className="min-w-0 flex-1">
                    <div className="font-heading text-sm uppercase text-on-surface">
                      GIN
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-on-surface-variant">
                      @GIN {"//"} {post.id}
                    </div>
                  </div>
                  <Link
                    href={`/hub/log/${post.slug}`}
                    className="shrink-0 font-mono text-[10px] text-on-surface-variant transition-colors hover:text-primary-fixed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <time dateTime={post.date}>{post.date}</time>
                  </Link>
                </header>

                <Link
                  href={`/hub/log/${post.slug}`}
                  className="block px-5 py-5 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
                >
                  <div className="space-y-4 text-sm leading-7 text-on-surface">
                    {post.body.split("\n\n").map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </Link>

                <LogMediaView media={post.media} />

                <div className="flex flex-wrap gap-2 px-5 py-4">
                  {post.tags.map((tag) => (
                    <Badge variant="tech" key={tag}>
                      {tag.toLowerCase()}
                    </Badge>
                  ))}
                </div>

                <footer className="flex items-center gap-2 border-t border-outline-variant px-4 py-2">
                  <button
                    type="button"
                    data-sync-button={post.slug}
                    onClick={() => toggleHeart(post.slug)}
                    aria-pressed={isHearted}
                    aria-label={isHearted ? "Remove sync" : "Sync signal"}
                    className={`relative flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 overflow-visible px-2 font-mono text-[10px] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${isHearted ? "text-primary-fixed drop-shadow-[0_0_5px_var(--accent-faint)]" : "text-on-surface-variant hover:text-primary-fixed"}`}
                  >
                    {isHearted ? (
                      <Unplug className="size-4" aria-hidden="true" />
                    ) : (
                      <RefreshCw className="size-4" aria-hidden="true" />
                    )}
                    <ScrambleText
                      key={`${post.slug}-${isHearted}-${isSyncing}`}
                      text={isHearted ? "SYNCED" : "SYNC"}
                      scrambleText="01"
                      duration={0.6}
                      isHover={false}
                    />
                    {isHearted && (
                      <span
                        className="size-1 bg-primary-fixed shadow-[0_0_5px_var(--c-success)]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => void sharePost(post)}
                    aria-label="Relay signal"
                    className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 px-2 font-mono text-[10px] uppercase text-on-surface-variant transition-colors hover:text-primary-fixed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <RadioTower className="size-4" aria-hidden="true" />
                    <span>RELAY_SIGNAL</span>
                  </button>
                  <span
                    className="ml-auto font-mono text-[10px] uppercase text-on-surface-variant"
                    role="status"
                    aria-live="polite"
                  >
                    {shareStatus[post.slug] ?? ""}
                  </span>
                </footer>
              </article>
            </li>
          );
        })}
      </ul>

      <div
        ref={loadMoreRef}
        className="py-8 text-center font-mono text-[10px] uppercase tracking-[0.08em] text-on-surface-variant"
      >
        {hasMore ? "LOADING_MORE_TRANSMISSIONS..." : "END_OF_TRANSMISSION"}
      </div>
    </div>
  );
}
