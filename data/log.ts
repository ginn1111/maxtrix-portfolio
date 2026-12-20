export type LogMedia =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; poster: string; alt: string };

export type LogPost = {
  slug: string;
  id: string;
  date: string;
  body: string;
  tags: string[];
  media: LogMedia;
};

export const LOG_POSTS: LogPost[] = [
  {
    slug: "hub-split-into-channels",
    id: "L004",
    date: "2026-05-21",
    body: "Split the hub into two channels today: LOG and BLOG.\n\nThe old index was doing three jobs at once — landing page, archive, navigation. Nothing felt wrong until I tried to add a second content type. Then it fell apart.\n\nNow each page owns exactly one thing. Log is for raw dispatches like this one. Blog keeps the long-form write-ups. Simple rule, probably should have started there.",
    tags: ["HUB", "REFACTOR"],
    media: {
      type: "image",
      src: "/images/6ixgo_preview.png",
      alt: "Placeholder preview for the hub channel redesign",
    },
  },
  {
    slug: "deleting-code-feels-better",
    id: "L003",
    date: "2026-05-18",
    body: "Removed 300 lines from the portfolio this week. No new features. Just cut what was speculative.\n\nThe rule now: no abstraction until there are two real callers. No config for values that never change. If I can't say who uses it, it goes.\n\nWriting less code turns out to be a skill, and mine needed practice.",
    tags: ["MINIMALISM"],
    media: {
      type: "image",
      src: "/images/payment_preview.png",
      alt: "Placeholder interface preview for the code cleanup dispatch",
    },
  },
  {
    slug: "crt-effects-without-the-sickness",
    id: "L002",
    date: "2026-05-14",
    body: "Spent the evening tuning CRT effects. Scanlines, flicker, phosphor glow.\n\nThe hard part isn't making it look good. It's keeping contrast high enough to actually read the content underneath. Motion budget matters too — flicker as accent, never as wallpaper.\n\nReduced-motion users get the static version. Non-negotiable.",
    tags: ["CSS", "ACCESSIBILITY"],
    media: {
      type: "video",
      poster: "/images/aiozstream_preview.png",
      alt: "Placeholder video poster showing the CRT effect experiment",
    },
  },
  {
    slug: "day-one-of-the-hub",
    id: "L001",
    date: "2026-05-10",
    body: "Starting the hub. The idea: one place for everything I publish — articles, notes, half-finished thoughts.\n\nFirst version is ugly on purpose. Static data, no CMS, no forms. If I still want it in a month, then it gets infrastructure.\n\nDocumenting the journey here so future me can't pretend this was planned all along.",
    tags: ["HUB", "START"],
    media: {
      type: "image",
      src: "/images/avatar.png",
      alt: "Placeholder artwork for the first hub dispatch",
    },
  },
];

export function getLogPost(slug: string) {
  return LOG_POSTS.find((post) => post.slug === slug);
}

export function getSortedLogPosts() {
  return [...LOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));
}
