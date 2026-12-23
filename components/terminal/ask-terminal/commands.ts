// Preset commands answered from the site's own data.
// Anything that is not an exact preset falls through to Gin's agent (agent-stub.ts).
import { BLOG_POSTS } from "@/data/blog";
import { CASE_STUDIES } from "@/data/case-studies";
import { EXPERIENCES } from "@/data/experiences";
import { PROJECTS } from "@/data/projects";
import { TESTIMONIALS } from "@/data/testimonials";
import { calculateYOE } from "@/lib/yoe";

export type Tone =
  "banner" | "cmd" | "out" | "dim" | "accent" | "error" | "agent";
export type Line = {
  id: number;
  tone: Tone;
  text: string;
  href?: string;
  pending?: boolean;
};
export type OutLine = Omit<Line, "id">;
export type CommandResult = {
  lines: OutLine[];
  navigate?: string;
  clear?: boolean;
};

export const PAGES: Record<string, string> = {
  home: "/",
  specs: "/specs",
  experiences: "/experiences",
  "case-studies": "/case-studies",
  projects: "/projects",
  testimonials: "/testimonials",
  hub: "/hub",
  contact: "/contact",
};

type Preset = {
  name: string;
  usage?: string;
  hint: string;
  needsArg?: boolean;
};

export const PRESETS: Preset[] = [
  { name: "help", hint: "list preset commands" },
  { name: "intro", hint: "replay the intro cards" },
  { name: "whoami", hint: "who Gin is, in one screen" },
  { name: "stack", hint: "languages and tools" },
  { name: "experience", hint: "roles and employers" },
  {
    name: "projects",
    usage: "projects [n]",
    hint: "list projects, or show #n",
  },
  { name: "case-studies", hint: "engineering write-ups" },
  { name: "testimonials", hint: "what people say" },
  { name: "posts", hint: "blog posts" },
  { name: "contact", hint: "book a call" },
  { name: "ls", hint: "list pages" },
  { name: "cd", usage: "cd <page>", hint: "go to a page", needsArg: true },
  { name: "clear", hint: "clear the screen" },
];

// The intro: one fact per ASCII card; the deck cycles on an interval.
export type IntroCard = {
  label: string;
  art: string;
  fact: string;
  cmd: string;
};

export const INTRO_CARDS: IntroCard[] = [
  {
    label: "GIN",
    art: String.raw` ██████╗ ██╗███╗   ██╗
██╔════╝ ██║████╗  ██║
██║  ███╗██║██╔██╗ ██║
██║   ██║██║██║╚██╗██║
╚██████╔╝██║██║ ╚████║
 ╚═════╝ ╚═╝╚═╝  ╚═══╝`,
    fact: "Fullstack developer",
    cmd: "whoami",
  },
  {
    label: "STATUS",
    art: String.raw`  ((( o )))
     /|\
    / | \
   /  |  \
  /___|___\ `,
    fact: "Open for freelance",
    cmd: "contact",
  },
  {
    label: "STACK",
    art: String.raw`    __      __
   / /  /\  \ \
  < <  /  \  > >
   \_\/    \/_/`,
    fact: "React · Next.js · RN",
    cmd: "stack",
  },
  {
    label: "UPTIME",
    art: String.raw`  _______
  \ ::: /
   \ : /
   / . \
  /_:::_\ `,
    fact: `${calculateYOE()} years shipping`,
    cmd: "experience",
  },
  {
    label: "WORKFLOW",
    art: String.raw`   [o_o]
   /|_|\
    | |
   _| |_`,
    fact: "AI agents, daily",
    cmd: "case-studies",
  },
  {
    label: "PROJECTS",
    art: String.raw`  ___
 |   |______
 |          |
 |   [${String(PROJECTS.length).padStart(2, "0")}]   |
 |__________|`,
    fact: `${PROJECTS.length} shipped`,
    cmd: "projects",
  },
];

const INTRO: OutLine[] = [{ tone: "banner", text: "intro" }];

export const BOOT: OutLine[] = INTRO;

// Printed one by one once the intro deck has played (or was skipped).
export const INIT: OutLine[] = [
  { tone: "dim", text: `[ OK ] presets loaded (${PRESETS.length})` },
  { tone: "dim", text: "[ OK ] agent link: stub" },
  {
    tone: "accent",
    text: "Ask me anything about Gin. / for commands, @ for pages.",
  },
];

const pad = (label: string, value: string, width = 17) =>
  `${label.toUpperCase().padEnd(width, ".")}${value}`;

function help(): CommandResult {
  return {
    lines: [
      { tone: "accent", text: "PRESET COMMANDS" },
      {
        tone: "out",
        text: PRESETS.map(
          (p) => `  ${(p.usage ?? p.name).padEnd(16)}${p.hint}`,
        ).join("\n"),
      },
      { tone: "dim", text: "Anything else is a question for Gin's agent." },
    ],
  };
}

function whoami(): CommandResult {
  return {
    lines: [
      { tone: "accent", text: "GIN // PHAM VAN THUAN" },
      {
        tone: "out",
        text: [
          pad("role", "FULLSTACK DEVELOPER"),
          pad("experience", `${calculateYOE()} YEARS`),
          pad("status", "OPEN_FOR_FREELANCE"),
          pad("workflow", "AI_AGENTS, DAILY"),
          pad("projects", PROJECTS.length.toString().padStart(2, "0")),
        ].join("\n"),
      },
      { tone: "dim", text: "→ full profile: cd specs", href: "/specs" },
    ],
  };
}

function stack(): CommandResult {
  const tech = [...new Set(EXPERIENCES.flatMap((e) => e.tech))];
  return {
    lines: [
      { tone: "out", text: pad("languages", "TS / JS / GO / PYTHON") },
      {
        tone: "out",
        text: pad("frameworks", "REACT / NEXT.JS / REACT NATIVE"),
      },
      { tone: "dim", text: `USED AT WORK: ${tech.join(" · ")}` },
    ],
  };
}

function experience(): CommandResult {
  return {
    lines: [
      ...EXPERIENCES.flatMap<OutLine>((e) => [
        {
          tone: "accent",
          text: `${e.period.padEnd(20)}${e.role} @ ${e.company}`,
        },
        { tone: "dim", text: `${"".padEnd(20)}${e.type} // ${e.domain}` },
      ]),
      { tone: "dim", text: "→ cd experiences", href: "/experiences" },
    ],
  };
}

function projects(arg: string): CommandResult | null {
  if (!arg) {
    return {
      lines: [
        ...PROJECTS.map<OutLine>((p, i) => ({
          tone: "out",
          text: `[${String(i + 1).padStart(2, "0")}] ${p.title} — ${p.company}`,
          href: `/projects/${p.id}`,
        })),
        { tone: "dim", text: "projects <n> for details" },
      ],
    };
  }
  const n = Number(arg);
  if (!Number.isInteger(n)) return null;
  const p = PROJECTS[n - 1];
  if (!p)
    return {
      lines: [{ tone: "error", text: `no project #${arg}. try: projects` }],
    };
  return {
    lines: [
      { tone: "accent", text: `${p.title} — ${p.company}` },
      { tone: "out", text: p.description },
      { tone: "dim", text: `TAGS: ${p.tags.join(" · ")}` },
      { tone: "out", text: p.features.map((f) => `  - ${f}`).join("\n") },
      { tone: "dim", text: "→ open project page", href: `/projects/${p.id}` },
    ],
  };
}

function caseStudies(): CommandResult {
  return {
    lines: CASE_STUDIES.flatMap<OutLine>((c) => [
      {
        tone: "out",
        text: `[${c.kicker}] ${c.title}`,
        href: `/case-studies/${c.id}`,
      },
      { tone: "dim", text: `  ${c.summary}` },
    ]),
  };
}

function testimonials(): CommandResult {
  return {
    lines: TESTIMONIALS.flatMap<OutLine>((t) => [
      { tone: "out", text: `"${t.quote}"` },
      { tone: "dim", text: `  — ${t.name}, ${t.role}` },
    ]),
  };
}

function posts(): CommandResult {
  return {
    lines: BLOG_POSTS.map<OutLine>((p) => ({
      tone: "out",
      text: `${p.date}  ${p.title}`,
      href: `/hub/blog/${p.slug}`,
    })),
  };
}

function contact(): CommandResult {
  return {
    lines: [
      {
        tone: "accent",
        text: "Booking a call is the fastest way to work together.",
      },
      { tone: "out", text: "→ cd contact", href: "/contact" },
    ],
  };
}

function ls(): CommandResult {
  return {
    lines: [
      {
        tone: "out",
        text: Object.entries(PAGES)
          .map(([name, href]) => `  ${name.padEnd(14)}${href}`)
          .join("\n"),
      },
      { tone: "dim", text: "cd <page> to go there" },
    ],
  };
}

function cd(args: string[]): CommandResult | null {
  if (args.length === 0)
    return { lines: [{ tone: "error", text: "usage: cd <page>. try: ls" }] };
  if (args.length > 1) return null;
  const name = args[0].replace(/^\/+/, "") || "home";
  const href = PAGES[name.toLowerCase()];
  if (!href)
    return {
      lines: [{ tone: "error", text: `no such page: ${name}. try: ls` }],
    };
  return { lines: [{ tone: "dim", text: `→ ${href}` }], navigate: href };
}

/** Returns null when the input is not an exact preset, so it goes to the agent. */
export function runPreset(input: string): CommandResult | null {
  const [head, ...args] = input.trim().replace(/^\//, "").split(/\s+/);
  const cmd = head.toLowerCase();
  const arg = args.join(" ");
  if (cmd === "cd") return cd(args);
  if (cmd === "projects") return projects(arg);
  if (args.length > 0) return null;
  switch (cmd) {
    case "help":
      return help();
    case "intro":
      return { lines: INTRO };
    case "whoami":
      return whoami();
    case "stack":
      return stack();
    case "experience":
      return experience();
    case "case-studies":
      return caseStudies();
    case "testimonials":
      return testimonials();
    case "posts":
      return posts();
    case "contact":
      return contact();
    case "ls":
      return ls();
    case "clear":
      return { lines: [], clear: true };
    default:
      return null;
  }
}
