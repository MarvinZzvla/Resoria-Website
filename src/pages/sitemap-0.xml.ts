import type { APIRoute } from 'astro';
import { buildSitemapXml } from '../lib/sitemap';

export const GET: APIRoute = ({ site }) => {
  return new Response(buildSitemapXml(site), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
