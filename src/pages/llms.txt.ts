import type { APIRoute } from "astro";
import {
  credentials,
  education,
  experience,
  profile,
  projects,
} from "../data/portfolio";

export const prerender = true;

export const GET: APIRoute = () => {
  const base = profile.website.replace(/\/+$/, "");
  const lines: string[] = [
    `# ${profile.name}`,
    "",
    `> ${profile.fullName} is a ${profile.role} and ${education.degree} student at ${education.institution} (${education.gpa} GPA), focused on full-stack web systems, UI craft, and AWS cloud fundamentals.`,
    "",
    "## Profile",
    `- Website: ${base}/`,
    `- Location: ${profile.location}`,
    `- Email: ${profile.email}`,
    `- GitHub: ${profile.socials[0].href}`,
    `- LinkedIn: ${profile.socials[1].href}`,
    "",
    "## Education & Credentials",
    `- ${education.degree}, ${education.institution} (${education.period}, GPA ${education.gpa})`,
    ...credentials.map(
      (c) => `- ${c.title} (${c.issuer}, ${c.date}): ${c.href}`
    ),
    "",
    "## Experience",
    ...experience.map(
      (item) => `- ${item.role} at ${item.company} (${item.period}): ${item.summary}`
    ),
    "",
    "## Case Studies",
    ...projects.flatMap((p) => [
      `- [${p.title}](${base}/work/${p.slug}): ${p.tagline}`,
      ...p.links.map((link) => `  - [${link.label}](${link.href})`),
    ]),
    "",
    "## Full Context",
    `- [Complete site content](${base}/llms-full.txt): Full case study text and details in plain Markdown`,
    `- [Sitemap](${base}/sitemap.xml): Canonical URL index`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
