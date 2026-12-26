import type { MetadataRoute } from 'next';
import { site } from '@/content';

// Everything on the site is public, so every crawler (search engines and AI assistants) is welcome.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
