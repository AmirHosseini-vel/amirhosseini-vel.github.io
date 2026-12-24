import { site } from '../config/site';

export const GET = () => new Response(
  `User-agent: *\nAllow: /\n${site.url ? `Sitemap: ${new URL('/sitemap-index.xml', site.url)}\n` : ''}`,
);
