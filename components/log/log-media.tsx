import { Play } from "lucide-react";
import Image from "next/image";
import type { LogMedia } from "@/data/log";

export function LogMediaView({ media }: { media: LogMedia }) {
  const src = media.type === "image" ? media.src : media.poster;

  return (
    <figure className="relative aspect-video overflow-hidden border-y border-outline-variant bg-surface-container-low">
      <Image
        src={src}
        alt={media.alt}
        fill
        sizes="(min-width: 768px) 680px, 100vw"
        className="object-cover grayscale contrast-110"
      />
      <span
        className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_3px,rgba(0,0,0,0.18)_3px,rgba(0,0,0,0.18)_4px)]"
        aria-hidden="true"
      />
      <span className="absolute left-3 top-3 border border-primary-fixed-dim bg-background/85 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-primary-fixed-dim">
        {media.type === "video" ? "VIDEO_PLACEHOLDER" : "IMAGE_PLACEHOLDER"}
      </span>
      {media.type === "video" && (
        <span className="absolute inset-0 grid place-items-center" aria-hidden="true">
          <span className="grid size-14 place-items-center border border-primary-fixed-dim bg-background/80 text-primary-fixed-dim">
            <Play className="size-5" fill="currentColor" />
          </span>
        </span>
      )}
    </figure>
  );
}
