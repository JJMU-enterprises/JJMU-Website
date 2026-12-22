import type { APIRoute } from 'astro';
import { buildRssXml } from '../../data/site';

export const GET: APIRoute = () => {
  return new Response(buildRssXml(), {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};
