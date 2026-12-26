import type { APIRoute } from "astro";
import { profile, projects } from "../data/portfolio";

export const prerender = true;

const LAST_MODIFIED = "2026-12-26";

export const GET: APIRoute = () => {
  const base = profile.website.replace(/\/+$/, "");
  const urls = [
    `${base}/`,
    ...projects.map((project) => `${base}/work/${project.slug}`),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>\n    <loc>${url}</loc>\n    <lastmod>${LAST_MODIFIED}</lastmod>\n  </url>`
  )
  .join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
