import type { APIRoute } from "astro";
import {
  credentials,
  education,
  experience,
  profile,
  projects,
} from "../data/portfolio";

export const prerender = true;

function stripEmphasis(text: string): string {
  return text.replace(/\*([^*]+)\*/g, "$1");
}

export const GET: APIRoute = () => {
  const base = profile.website.replace(/\/+$/, "");
  const lines: string[] = [
    `# ${profile.name} (${profile.fullName})`,
    "",
    `Role: ${profile.role}`,
    `Location: ${profile.location}`,
    `Website: ${base}/`,
    `Email: ${profile.email}`,
    `GitHub: ${profile.socials[0].href}`,
    `LinkedIn: ${profile.socials[1].href}`,
    "",
    "## Summary",
    profile.tagline,
    "",
    "## Education",
    `- ${education.degree}, ${education.institution} (${education.period}, GPA ${education.gpa})`,
    "",
    "## Credentials",
    ...credentials.map(
      (c) => `- ${c.title} (${c.issuer}, ${c.date}) - ${c.href}`
    ),
    "",
    "## Experience",
    ...experience.flatMap((item) => [
      `### ${item.role} at ${item.company} (${item.period})`,
      item.summary,
      ...item.bullets.map((b) => `- ${b}`),
      "",
    ]),
    "## Case Studies",
    ...projects.flatMap((project) => [
      `### ${project.title} (${project.year})`,
      `URL: ${base}/work/${project.slug}`,
      `Role: ${project.role}`,
      `Category: ${project.category}`,
      ...project.links.map((link) => `${link.label}: ${link.href}`),
      "",
      ...project.lead.map((p) => `${stripEmphasis(p)}\n`),
      ...project.sections.flatMap((section) => [
        `#### ${section.heading}`,
        ...(section.paragraphs?.map((p) => `${stripEmphasis(p)}\n`) ?? []),
        ...(section.bullets?.map((b) => `- ${stripEmphasis(b)}`) ?? []),
        ...(section.bullets ? [""] : []),
      ]),
      ...(project.statusNote ? [`Note: ${project.statusNote}`, ""] : []),
    ]),
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
