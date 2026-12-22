import type { APIRoute } from 'astro';
import { buildLlmsTxt } from '../data/site';

export const GET: APIRoute = () => {
  return new Response(buildLlmsTxt(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
