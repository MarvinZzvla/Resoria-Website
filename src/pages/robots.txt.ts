import type { APIRoute } from 'astro';
import { buildRobotsTxt } from '../lib/crawler-files';

export const GET: APIRoute = ({ site }) => {
  return new Response(buildRobotsTxt(site), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
