import type { MetadataRoute } from 'next';
import { projects, site } from '@/content';

// One page site: list the home page, plus its images so they can show up in image search.
export default function sitemap(): MetadataRoute.Sitemap {
  const images = [
    `${site.url}/opengraph-image`,
    ...projects.flatMap((p) => {
      if (!p.showcase) return [];
      const s = p.showcase;
      const files = s.kind === 'devices' ? [s.desktop, s.mobile] : [s.image];
      return files.filter((f) => f !== undefined).map((f) => `${site.url}${f.src}`);
    }),
  ];

  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
      images,
    },
  ];
}
