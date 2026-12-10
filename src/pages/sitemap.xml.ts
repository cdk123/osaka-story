import type { APIRoute } from 'astro';
import { places } from '../data/places';
import { stories } from '../data/stories';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const origin = site?.toString().replace(/\/$/, '') || 'https://osaka-story.sonagicreative.workers.dev';
  const lastmod = new Date().toISOString().slice(0, 10);

  const routes = [
    '/',
    '/december/',
    '/stories/',
    '/stories/special-appendix/',
    ...stories.map((s) => `/stories/${s.id}/`),
    '/places/',
    ...places.map((p) => `/places/${p.id}/`),
    '/survival/',
    '/picks/'
  ];

  const urlsXml = routes
    .map((route) => `  <url><loc>${origin}${route}</loc><lastmod>${lastmod}</lastmod></url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
};
