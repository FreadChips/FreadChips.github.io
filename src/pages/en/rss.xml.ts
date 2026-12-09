import type { APIRoute } from 'astro';
import { buildFeed } from '../../lib/blog';

export const GET: APIRoute = ({ site }) => buildFeed(site ?? new URL('https://freadchips.github.io'), 'en');
