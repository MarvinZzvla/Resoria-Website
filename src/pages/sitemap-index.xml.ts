import type { APIRoute } from 'astro';
import { buildSitemapIndexXml } from '../lib/sitemap';

export const GET: APIRoute = ({ site }) => {
  return new Response(buildSitemapIndexXml(site), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
