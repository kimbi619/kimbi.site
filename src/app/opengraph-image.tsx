import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { projects, site, slugify } from '@/content';

// The preview card shown when the site is shared (LinkedIn, X, WhatsApp, Slack...).
export const alt = `${site.name}, software engineer and founder`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const fontDir = join(process.cwd(), 'src/app/fonts');
  const [manrope, mono] = await Promise.all([
    readFile(join(fontDir, 'Manrope-ExtraBold.woff')),
    readFile(join(fontDir, 'JetBrainsMono-Regular.woff')),
  ]);
  const folders = projects.slice(0, 4).map((p) => `${slugify(p.name)}/`);
  const host = site.url.replace(/^https?:\/\//, '');

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: '#090b0e',
          backgroundImage:
            'radial-gradient(circle at 85% 15%, rgba(101,169,255,0.22), transparent 45%), linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 56px 56px, 56px 56px',
          color: '#f0f2f5',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 64,
                height: 64,
                border: '2px solid #3a4554',
                borderRadius: 14,
                color: '#65a9ff',
                fontFamily: 'Manrope',
                fontSize: 26,
                fontWeight: 800,
              }}
            >
              {site.initials}
            </div>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: 22, letterSpacing: 3, color: '#c9d0d9' }}>
              {site.name.toUpperCase()}
            </div>
          </div>
          <div
            style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'JetBrains Mono', fontSize: 20, color: '#a6e8c2' }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 6, background: '#7bd8a2' }} />
            {site.availability}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontFamily: 'Manrope', fontSize: 104, fontWeight: 800, letterSpacing: -5, lineHeight: 1 }}>
            {site.name}
          </div>
          <div style={{ marginTop: 22, fontFamily: 'JetBrains Mono', fontSize: 36, color: '#7a828f' }}>
            Software engineer and founder
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              padding: '20px 26px',
              borderRadius: 14,
              background: '#121418',
              fontSize: 24,
              fontFamily: 'JetBrains Mono',
            }}
          >
            <div style={{ display: 'flex', gap: 12 }}>
              <span style={{ color: '#7bd8a2' }}>kimbi@portfolio</span>
              <span style={{ color: '#65a9ff' }}>~</span>
              <span style={{ color: '#c4c9d1' }}>% ls ~/projects</span>
            </div>
            <div style={{ display: 'flex', gap: 22, color: '#65a9ff' }}>
              {folders.map((f) => (
                <span key={f}>{f}</span>
              ))}
            </div>
          </div>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: 26, color: '#65a9ff' }}>{host}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Manrope', data: manrope, weight: 800, style: 'normal' },
        { name: 'JetBrains Mono', data: mono, weight: 400, style: 'normal' },
      ],
    },
  );
}
