import Image from 'next/image';
import type { CSSProperties } from 'react';
import { projects, slugify, type Project, type Showcase } from '@/content';

const pad = (n: number) => String(n).padStart(2, '0');
const host = (url: string) => new URL(url).hostname.replace(/^www\./, '');

// Laptop screen is 16:10. Work out how far the long screenshot must move
// so its bottom edge ends at the bottom of the screen.
const SCREEN_RATIO = 10 / 16;

function Devices({ s }: { s: Extract<Showcase, { kind: 'devices' }> }) {
  const imgRatio = s.desktop.height / s.desktop.width;
  const shift = -(1 - SCREEN_RATIO / imgRatio) * 100;

  return (
    <div className="devices">
      <div className="laptop">
        <div className="laptop-bezel">
          <div className="laptop-screen">
            <div className="laptop-scroll" style={{ '--shift': `${shift}%` } as CSSProperties}>
              <Image
                src={s.desktop.src}
                width={s.desktop.width}
                height={s.desktop.height}
                alt={s.desktop.alt}
                sizes="(max-width: 760px) 90vw, 680px"
              />
            </div>
          </div>
        </div>
        <div className="laptop-base" />
      </div>
      {s.mobile && (
        <div className="phone">
          <Image src={s.mobile.src} width={s.mobile.width} height={s.mobile.height} alt={s.mobile.alt} sizes="180px" />
        </div>
      )}
    </div>
  );
}

function Floating({ s }: { s: Extract<Showcase, { kind: 'image' }> }) {
  return (
    <div className="floating">
      <Image src={s.image.src} width={s.image.width} height={s.image.height} alt={s.image.alt} sizes="(max-width: 760px) 90vw, 620px" />
    </div>
  );
}

function Status({ p }: { p: Project }) {
  return <span className={`stage stage-${p.stage}`}>{p.status}</span>;
}

function ShowcasePanel({ p, n, reverse }: { p: Project; n: number; reverse: boolean }) {
  const s = p.showcase!;
  return (
    <article className={`showcase reveal${reverse ? ' reverse' : ''}`} style={{ '--tint': s.tint } as CSSProperties}>
      <div className="showcase-text">
        <div className="showcase-top">
          <span className="work-path">
            {pad(n)} ~/projects/{slugify(p.name)}
          </span>
          <Status p={p} />
        </div>
        <span className="label accent">{p.type}</span>
        <h3>{p.name}</h3>
        <p>{p.description}</p>
        <ul className="tags">
          {p.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {p.url && (
          <a className="visit" href={p.url} target="_blank" rel="noreferrer">
            Visit {host(p.url)} <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
      <div className="showcase-visual">{s.kind === 'devices' ? <Devices s={s} /> : <Floating s={s} />}</div>
    </article>
  );
}

export default function Work() {
  const featured = projects.filter((p) => p.showcase);
  const others = projects.filter((p) => !p.showcase);
  const number = (p: Project) => projects.indexOf(p) + 1;

  return (
    <>
      <div className="showcases">
        {featured.map((p, i) => (
          <ShowcasePanel key={p.name} p={p} n={number(p)} reverse={i % 2 === 1} />
        ))}
      </div>

      {others.length > 0 && (
        <>
          <div className="more-head reveal">
            <span className="label">More projects</span>
            <span className="label muted">{others.length} entries</span>
          </div>
          <ol className="work-list">
            {others.map((p) => (
              <li className="work-row reveal" key={p.name}>
                <span className="work-num">{pad(number(p))}</span>
                <div className="work-main">
                  <div className="work-title">
                    <h3>{p.name}</h3>
                    <span className="label accent">{p.type}</span>
                  </div>
                  <p>{p.description}</p>
                  <ul className="tags">
                    {p.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                <div className="work-side">
                  <Status p={p} />
                  {p.url && (
                    <a className="visit" href={p.url} target="_blank" rel="noreferrer">
                      {host(p.url)} ↗
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </>
      )}
    </>
  );
}
