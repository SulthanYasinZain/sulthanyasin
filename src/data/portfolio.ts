import type { BrandId } from "../components/BrandMark.astro";
import type { WorkImageKey } from "../components/WorkFigure.astro";

export type SocialLink = {
  label: string;
  href: string;
  external: boolean;
};

export type ExperienceItem = {
  company: string;
  brand: BrandId;
  role: string;
  period: string;
  summary: string;
  bullets: string[];
};

export type EducationItem = {
  institution: string;
  brand: BrandId;
  degree: string;
  period: string;
  gpa: string;
};

export type CredentialItem = {
  title: string;
  issuer: string;
  date: string;
  href: string;
};

export type ProjectMetric = {
  value: string;
  label: string;
};

export type ProjectSectionFigure = {
  imageKey: WorkImageKey;
  alt: string;
  caption: string;
};

export type ProjectSection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  figure?: ProjectSectionFigure;
};

export type ProjectLink = {
  label: string;
  href: string;
  external: boolean;
};

export type ProjectSlug = "anagata-lms" | "cevrio" | "bibo" | "x-clone";

export type ProjectCaseStudy = {
  slug: ProjectSlug;
  shortcut: "1" | "2" | "3";
  title: string;
  shortDesc: string;
  role: string;
  category: string;
  year: string;
  tagline: string;
  seoTitle?: string;
  seoDescription?: string;
  summary: string;
  lead: string[];
  figureCaption: string;
  heroImageKey?: WorkImageKey;
  metrics: ProjectMetric[];
  stack: string[];
  links: ProjectLink[];
  image: string;
  imageAlt: string;
  statusNote?: string;
  sections: ProjectSection[];
};

export const profile = {
  name: "Sulthan Yasin",
  fullName: "Muhammad Sulthan Yasin Zain",
  role: "Software Engineer",
  tagline:
    "Full-stack web engineering with strong UI craft, automated testing, and AWS cloud fundamentals.",
  location: "Tangerang Selatan, Indonesia",
  email: "sulthanzain28@gmail.com",
  website: "https://sulthanyasin.dev",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/SulthanYasinZain",
      external: true,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/muhammad-sulthan-yasin-zain/",
      external: true,
    },
    {
      label: "Email",
      href: "mailto:sulthanzain28@gmail.com",
      external: false,
    },
  ] satisfies SocialLink[],
};

export const experience: ExperienceItem[] = [
  {
    company: "PT Anagata Sisedu Nusantara",
    brand: "anagata",
    role: "Fullstack Developer Intern",
    period: "Jun – Sep 2026",
    summary:
      "Independently redeveloped the company LMS from Laravel to Next.js, lifted Lighthouse performance from ~40 to 90+, authored ~200 Jest unit tests, and deployed with Docker on AWS EC2.",
    bullets: [
      "Independently redeveloped the LMS from Laravel to Next.js across Admin, Mentor, Student, and School roles.",
      "Lifted dashboard Lighthouse Performance from ~40 to 90+ and authored ~200 Jest unit tests.",
      "Built Redis login rate limiting & backend caching (excluding credentials), an admin RAG chatbot, and Docker deployment on AWS EC2.",
    ],
  },
  {
    company: "PT Anagata Sisedu Nusantara",
    brand: "anagata",
    role: "UI/UX Intern",
    period: "Aug – Dec 2025",
    summary:
      "Improved cross-breakpoint responsiveness of the company profile website and collaborated with an external vendor on design and implementation handoff.",
    bullets: [
      "Improved cross-breakpoint responsiveness of the company profile website.",
      "Collaborated with an external vendor on design refinement and handoff.",
    ],
  },
];

export const education: EducationItem = {
  institution: "UPN Veteran Jakarta",
  brand: "upnvj",
  degree: "B.Sc. Information Systems",
  period: "2023 – Present",
  gpa: "3.89 / 4.00",
};

export const credentials: CredentialItem[] = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "AWS",
    date: "Nov 2026",
    href: "https://www.credly.com/badges/3de7f833-1d2f-4426-b39b-03b2bf5a172c/linked_in_profile",
  },
  {
    title: "CS50x: Introduction to Computer Science",
    issuer: "Harvard University",
    date: "Dec 2024",
    href: "https://certificates.cs50.io/d12649bc-0799-4716-9cb3-21895d668dce.pdf?size=letter",
  },
];

export const projects: ProjectCaseStudy[] = [
  {
    slug: "x-clone",
    shortcut: "1",
    title: "X-Clone",
    shortDesc: "DevSecOps social app on Cloudflare Workers",
    role: "Solo Engineer · DevSecOps & Full-Stack",
    category: "DevSecOps & Edge Systems",
    year: "2026",
    tagline:
      "A server-rendered social app on Cloudflare Workers built to test real DevSecOps controls: hardened auth, KV rate limiting, 6-job security CI, and live OWASP ZAP scanning.",
    seoTitle: "X-Clone DevSecOps on Cloudflare Workers · Sulthan Yasin",
    seoDescription:
      "How I built and hardened X-Clone on Cloudflare Workers with PBKDF2 auth, KV rate limiting, Semgrep, Trivy, Gitleaks, OWASP ZAP DAST, and 31 Vitest tests.",
    summary:
      "Built and deployed a live Hono + HTMX social application on Cloudflare Workers (D1, KV, R2) protected by PBKDF2-SHA256 authentication, strict security headers, KV rate limiting, 31 Vitest unit tests, a 6-job GitHub Actions DevSecOps pipeline, and 15-minute /health uptime monitoring.",
    lead: [
      "Security done right stays invisible until something tries to break your app. Done wrong, it gets bolted on at the end, or skipped the moment a deadline gets tight.",
      "I built X-Clone to practice the opposite order. It's a working social app at [x.sulthanyasin.dev](https://x.sulthanyasin.dev) with posts, comments, likes, reposts, follows, profiles, and image uploads, built specifically to put a real DevSecOps loop around a live edge app.",
      "So how do you harden a small Cloudflare Workers app without burying a solo codebase in enterprise noise?",
      "Step one is shrinking what can go wrong in the first place.",
    ],
    figureCaption:
      "Notice how every push clears six automated checks before code ever sits in front of D1, KV, and R2.",
    metrics: [
      { value: "6 Gates", label: "Security CI Jobs" },
      { value: "31 Tests", label: "Vitest Passing" },
      { value: "15 min", label: "Uptime Probe" },
    ],
    stack: [
      "Hono 5",
      "HTMX",
      "Cloudflare Workers",
      "D1 / KV / R2",
      "Vitest",
      "Semgrep",
      "Trivy",
      "Gitleaks",
      "OWASP ZAP",
    ],
    links: [
      {
        label: "Live site",
        href: "https://x.sulthanyasin.dev",
        external: true,
      },
      {
        label: "GitHub",
        href: "https://github.com/SulthanYasinZain/x-clone",
        external: true,
      },
    ],
    image: "",
    imageAlt:
      "Architecture diagram of X-Clone DevSecOps pipeline showing six GitHub Actions security checks, hardened Cloudflare Workers edge middleware, D1/KV/R2 bindings, and 15-minute health monitoring",
    sections: [
      {
        id: "shrinking-the-surface",
        heading: "Shrinking the surface",
        paragraphs: [
          "X-Clone runs on Hono 5 and HTMX over Cloudflare Workers, backed by D1 for SQLite data, KV for sessions and rate limits, and R2 for uploaded images.",
          "Skipping a heavy client framework cuts out whole classes of front-end state bugs. HTMX swaps server-rendered HTML fragments straight from the Worker, and every user-authored string runs through a single escapeHtml helper before it ever hits a response.",
          "Image uploads face the same rule. Non-image MIME types fail with 415, files over 5 MB fail with 413, and accepted files land in R2 under random UUID keys so nobody can guess or overwrite paths.",
          "Fewer moving parts means fewer places to hide a bug.",
        ],
      },
      {
        id: "auth-and-rate-limits",
        heading: "Auth and rate limits",
        paragraphs: [
          "Passwords are derived directly with Web Crypto using PBKDF2-SHA256 across 100,000 iterations and a random 16-byte salt. Verification runs a constant-time byte XOR loop so response timing can't leak matching prefixes.",
          "Sessions live in KV as 32-byte random hex tokens with a 7-day TTL, sent in HttpOnly, SameSite=Lax cookies that flip to Secure over HTTPS. Every response also passes through securityHeaders middleware for a strict Content-Security-Policy (no inline scripts, frame-ancestors none, form-action self), nosniff, DENY framing, and HTTPS-only HSTS.",
          "Rate limiting sits in KV too, keyed by CF-Connecting-IP: 5 requests per minute on /login and /register, and 60 per minute on write routes, returning 429 with Retry-After and an HTMX alert fragment.",
          "There's a deliberate trade-off here. KV is eventually consistent, and the limiter fails *open* if KV errors. I'm giving up exact-to-the-request counting so a storage hiccup never locks real users out.",
        ],
      },
      {
        id: "six-gates-in-ci",
        heading: "Six gates in CI",
        paragraphs: [
          "Middleware only protects against the mistakes you remembered to code. To catch bad dependencies, leaked secrets, and live header regressions, every push to main or dev runs six least-privilege GitHub Actions jobs across four layers:",
        ],
        bullets: [
          "Quality: frozen pnpm install, Worker type generation with tsc, 31 Vitest tests (auth, feed, security headers, rate limits, and health), and a production build.",
          "Static & dependency scans: Semgrep SAST (p/auto) paired with pnpm audit --audit-level high against pnpm-lock.yaml.",
          "Filesystem & secrets: Trivy failing on HIGH or CRITICAL unfixed issues, plus Gitleaks scanning the full git history (fetch-depth: 0).",
          "Live DAST: OWASP ZAP baseline scanning the real production deployment at [x.sulthanyasin.dev](https://x.sulthanyasin.dev).",
        ],
      },
      {
        id: "tuning-out-the-noise",
        heading: "Tuning out the noise",
        paragraphs: [
          "The first OWASP ZAP runs broke CI, and not for a good reason. Baseline scans throw warnings on details like inline style blocks, and failing builds on low-signal warnings trains you to ignore red checks.",
          "I updated the workflow to pass -I so ZAP ignores informational warnings while still failing hard on real alerts. A noisy gate isn't a gate. A failure has to mean *stop*.",
        ],
      },
      {
        id: "watching-production",
        heading: "Watching production",
        paragraphs: [
          "Hardening doesn't end at deploy. In production, requestLogger writes one structured JSON line per request to Workers Logs (method, path, status, duration, and IP) while deliberately leaving out query strings, request bodies, and cookies.",
          "Every 15 minutes, a separate uptime workflow curls /health, which probes D1, KV, and R2 in parallel and returns 503 if any binding fails. If something breaks at the edge, you want to hear it from your own monitor *first*.",
        ],
      },
    ],
  },
  {
    slug: "bibo",
    shortcut: "2",
    title: "BIBO",
    shortDesc: "3rd-place accessible reading app",
    role: "UI/UX Lead · 3-Person Team",
    category: "UI/UX & Accessibility",
    year: "2026",
    tagline:
      "A calm, adaptive reading app for children ages 3 to 8 with dyslexia symptoms, built for TechSprint Innovation Cup 2026.",
    seoTitle: "BIBO Accessible Reading App Case Study · Sulthan Yasin",
    seoDescription:
      "How our team designed BIBO, a 3rd-place dyslexia-friendly reading app with OpenDyslexic UI, story simplification, 100% Maze UAT success, and 88.8 SUS.",
    summary:
      "Led a three-member UPN Veteran Jakarta team through User-Centered Design, Figma design system architecture, and Maze usability testing, placing 3rd at TechSprint Innovation Cup 2026 with 100% UAT task success and an 88.83 SUS average (n=15).",
    lead: [
      "Most children's reading apps are loud. Saturated colors, countdown timers, and busy menus fight for attention on every tap.",
      "For a child with dyslexia, that isn't playful, it's visual stress. Mirror letters like b, d, p, and q start blurring together, and one crowded screen is enough to make a seven-year-old close the app.",
      "So how do you design a reading tool that feels *calm* enough for a child to stay focused, while still giving a working parent a clear way to help at home?",
      "We started by listening to where families actually get stuck.",
    ],
    figureCaption:
      "High-fidelity screens from BIBO covering story selection, weekly progress tracking, onboarding assessment, and audio-assisted vocabulary.",
    heroImageKey: "bibo-hero",
    metrics: [
      { value: "3rd Place", label: "TechSprint Cup 2026" },
      { value: "88.8", label: "SUS Score (n=15)" },
      { value: "100%", label: "UAT Success (n=20)" },
    ],
    stack: [
      "Figma",
      "Illustrator",
      "Design Systems",
      "Accessibility",
      "Maze UAT",
      "SUS Testing",
    ],
    links: [],
    image: "",
    imageAlt:
      "Five high-fidelity mobile screens from BIBO showing onboarding, story catalog, weekly learning progress, reading habit assessment, and audio vocabulary playback",
    statusNote:
      "Team-project results from TechSprint Innovation Cup 2026 (3-member team PKPM at UPN Veteran Jakarta, led by Sulthan Yasin; 18 Maze respondents in the per-task report, 20 by final presentation, and 15 SUS respondents averaging 88.83).",
    sections: [
      {
        id: "why-existing-tools-fall-short",
        heading: "Why existing tools fall short",
        paragraphs: [
          "In Indonesia, families dealing with early reading struggles usually hit a gap right down the middle. Private speech therapy and shadow teachers work well, yet they're expensive, require flexible weekday schedules, and cluster in big cities.",
          "General reading apps sit on the other side. They're built for typical readers, with sharp white-on-black glare, decorative fonts, and zero controls for spacing or text difficulty. Instead of helping, they pile on cognitive overload.",
          "Our three-person team designed BIBO for ages 3 to 8 around two real perspectives: a first-grader who confuses similar letters and tires out on long paragraphs, and a parent who only has evenings or weekends to sit beside them. Every screen had to work for both.",
        ],
      },
      {
        id: "designing-for-calm",
        heading: "Designing for calm",
        paragraphs: [
          "Kids products usually reach for bright, saturated screens. We deliberately traded that arcade energy for restraint.",
          "Most of the interface rests on quiet neutrals (#FAFAFA, #E5E5E5, #0A0A0A) tested to WCAG AAA contrast so text stays clear without harsh glare. During onboarding, families can also pick a soft cream, light blue, or gray reading background to ease visual stress.",
          "Color only shows up when it has a job: soft blue (#8EC5FF) to calm reading anxiety, warm yellow (#FFDF20) for warmth, and green (#7BF1A8) for progress. For type, we paired Atkinson Hyperlegible Next as the default font with an OpenDyslexic toggle that weights the bottom of each letter so b, d, p, and q stop flipping.",
          "We also leaned on Hick's Law and Jakob's Law to keep menus predictable. Fewer options per screen means kids don't freeze before they even start reading.",
        ],
        figure: {
          imageKey: "bibo-system",
          alt: "BIBO design system covering brand foundation, calm color palette, Atkinson Hyperlegible Next and OpenDyslexic typography, icons, and components",
          caption:
            "Notice how neutral surfaces do most of the work while yellow, blue, and green only signal state, warmth, or progress.",
        },
      },
      {
        id: "read-simplify-and-practice",
        heading: "Read, simplify, and practice",
        paragraphs: [
          "We split BIBO into two clear halves: a linear onboarding to capture the child's age, reading level, and screen preferences, followed by a quiet home dashboard. Inside, everything supports four everyday loops:",
        ],
        bullets: [
          "Read: short stories with karaoke-style audio playback, adjustable text size and spacing, an OpenDyslexic toggle, and color highlights on confusing or repeated words.",
          "Simplify: one tap turns a dense paragraph into short, plain bullet points so comprehension comes before endurance.",
          "Practice: an illustrated visual glossary (Kata Baru) with audio pronunciation, plus four short mini games (Tebak Kata, Read & Match, Susun Kalimat, and Memory Game) guided by our custom Bibo chicken mascot.",
          "Parent view: weekly progress charts, short topic-filtered dyslexia tips, study reminders, and parental controls for home sessions.",
        ],
        figure: {
          imageKey: "bibo-reading",
          alt: "Side-by-side BIBO reading screens showing OpenDyslexic font, yellow and blue repeated-word highlights, and story simplification",
          caption:
            "Notice how OpenDyslexic type, repeated-word highlights, and one-tap simplification sit right in the reading flow.",
        },
      },
      {
        id: "what-100-percent-hid",
        heading: "What 100% success hid",
        paragraphs: [
          "We tested the interactive Figma prototype in Maze across six task blocks (18 respondents in our proposal report, reaching 20 by the final pitch). Every single task hit 100% completion and 0% drop-off. In our System Usability Scale survey across 15 respondents, BIBO averaged 88.83, with individual scores between 67.5 and 100, placing 3rd at TechSprint Innovation Cup 2026.",
          "On paper, 100% completion looks finished. Dig into the task breakdown, though, and two friction points stood out right away.",
          "First, while our visual glossary (Kata Baru) took just 7.7 seconds with a 7.1% misclick rate, first-time login and setup averaged 92.6 seconds and 13.9% misclicks. Putting screening, adaptive screen setup, and OTP verification up front gave us personalized stories, *but* it asked a lot of patience on screen one.",
          "Second, our Read & Match mini game averaged 31.0 seconds and hit the highest misclick rate at 14.1% (overall study average: 11.7%). People finished every task, yet still tapped just outside buttons or hesitated on prototype transitions.",
          "So we went back into Figma, enlarged button hitboxes across key actions, and tightened prototype flows so every tap felt *predictable* on the first try. Good accessibility lives in those unglamorous millimeters.",
        ],
        figure: {
          imageKey: "bibo-iteration",
          alt: "BIBO iterative design progression from low-fidelity wireframe to mid-fidelity layout and final high-fidelity screen",
          caption:
            "How the reading experience evolved from low-fidelity structure to mid-fidelity flow tests and final high-fidelity screens.",
        },
      },
    ],
  },
];
