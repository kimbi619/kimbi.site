import { projects, site, skills, tools } from '@/content';

// Schema.org data so search engines understand this is a person's profile page.
// Check it with https://search.google.com/test/rich-results after deploying.
export default function StructuredData() {
  const personId = `${site.url}/#person`;
  const knowsAbout = [...new Set([...skills.flatMap((g) => g.items.map((i) => i.name)), ...tools, 'System design', 'RAG', 'AI agents'])];

  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: site.name,
        url: site.url,
        image: `${site.url}/opengraph-image`,
        jobTitle: 'Software Engineer',
        description: site.description,
        email: `mailto:${site.email}`,
        address: { '@type': 'PostalAddress', addressCountry: 'CM' },
        sameAs: [site.github, site.linkedin],
        knowsAbout,
      },
      {
        '@type': 'ProfilePage',
        '@id': `${site.url}/#profile`,
        url: site.url,
        name: site.title,
        description: site.description,
        inLanguage: 'en',
        mainEntity: { '@id': personId },
        // Projects whose details are still placeholders are left out.
        hasPart: projects
          .filter((p) => p.stage !== 'todo')
          .map((p) => ({
            '@type': 'CreativeWork',
            name: p.name,
            description: p.description,
            genre: p.type,
            keywords: p.tags.join(', '),
            ...(p.url ? { url: p.url } : {}),
            creator: { '@id': personId },
          })),
      },
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: 'en',
        author: { '@id': personId },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Escape "<" so the JSON can never close the script tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
