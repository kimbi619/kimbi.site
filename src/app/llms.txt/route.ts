import { about, projects, site, skills, systems, tools } from '@/content';

// A plain text summary for AI assistants and crawlers (the llms.txt convention).
// Built once at deploy time from the same content as the page.
export const dynamic = 'force-static';

export function GET() {
  // Leave out projects whose details are still placeholders.
  const finished = projects.filter((p) => p.stage !== 'todo');

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    ...about.flatMap((para) => [para, '']),
    '## Contact',
    '',
    `- Website: ${site.url}`,
    `- Email: ${site.email}`,
    `- GitHub: ${site.github}`,
    `- LinkedIn: ${site.linkedin}`,
    `- Location: ${site.location}`,
    '',
    '## Projects',
    '',
    ...finished.map((p) => `- ${p.name} (${p.type}, ${p.status.toLowerCase()}): ${p.description}${p.url ? ` ${p.url}` : ''}`),
    '',
    '## System design',
    '',
    ...systems.map((s) => `- ${s.name}: ${s.summary}`),
    '',
    '## Skills',
    '',
    ...skills.map((g) => `- ${g.group}: ${g.items.map((i) => i.name).join(', ')}`),
    `- tools: ${tools.join(', ')}`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
