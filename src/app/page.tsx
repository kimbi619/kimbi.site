import { about, aboutCard, capabilities, hero, site, tickerItems, tools } from '@/content';
import { ArrowDownRight, ArrowUp, ArrowUpRight } from '@/components/Icons';
import Clock from '@/components/Clock';
import CopyEmail from '@/components/CopyEmail';
import StructuredData from '@/components/StructuredData';
import SystemDesign from '@/components/SystemDesign';
import Terminal from '@/components/Terminal';
import Work from '@/components/Work';

const pad = (n: number) => String(n).padStart(2, '0');

function Brand() {
  return (
    <a className="brand" href="#top">
      <span className="brand-mark">{site.initials}</span>
      <span>{site.name}</span>
    </a>
  );
}

/** Renders aboutCard as a syntax-highlighted TypeScript object. */
function CodeValue({ value }: { value: string | string[] | boolean }) {
  if (typeof value === 'boolean') return <span className="c-bool">{String(value)}</span>;
  if (Array.isArray(value))
    return (
      <>
        [
        {value.map((v, i) => (
          <span key={v}>
            <span className="c-str">&apos;{v}&apos;</span>
            {i < value.length - 1 && ', '}
          </span>
        ))}
        ]
      </>
    );
  return <span className="c-str">&apos;{value}&apos;</span>;
}

export default function Home() {
  // Ticker content is doubled so the scroll animation loops seamlessly.
  const ticker = [...tickerItems, ...tickerItems];
  const cardLines = Object.entries(aboutCard);

  return (
    <>
      <StructuredData />
      <header className="nav-wrap">
        <div className="nav shell">
          <Brand />
          <nav className="nav-links" aria-label="Main">
            <a href="#terminal">Terminal</a>
            <a href="#work">Work</a>
            <a href="#systems">Systems</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="nav-right">
            <Clock timeZone={site.timeZone} label="WAT" />
            <a className="availability" href={`mailto:${site.email}`}>
              <span className="pulse" /> <span className="avail-long">{site.availability}</span>
              <span className="avail-short">Available</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-grid" aria-hidden="true" />
          <div className="shell hero-inner">
            <p className="hero-kicker label">
              <span className="eyebrow-line" />
              {hero.roles.map((role, i) => (
                <span key={role}>
                  {i > 0 && <span className="slash">/ </span>}
                  {role}
                </span>
              ))}
            </p>
            <h1>
              I build software
              <br />
              that <span className="muted">moves things</span>
              <span className="caret" aria-hidden="true" />
            </h1>
            <div className="hero-bottom">
              <p className="hero-copy">{hero.intro}</p>
              <a className="round-link" href="#terminal" aria-label="Open the terminal">
                <ArrowDownRight size={22} />
              </a>
            </div>
            <div className="hero-meta label">
              <span>
                <b>loc</b> {site.location}
              </span>
              <span>
                <b>scope</b> full stack to infra
              </span>
              <span>
                <b>uptime</b> {site.experience}
              </span>
              <span>
                <b>status</b> <span className="ok">● shipping</span>
              </span>
            </div>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {ticker.map((item, i) => (
              <span key={i}>
                <i>$</i> {item}
              </span>
            ))}
          </div>
        </div>

        <section className="section shell" id="terminal">
          <div className="section-head reveal">
            <div>
              <span className="label">01 / Terminal</span>
              <h2>
                Have a look around. <span className="muted">It&apos;s interactive.</span>
              </h2>
            </div>
            <p className="section-note">
              Click a command, or click inside and type your own. Try <code>help</code>, <code>cd projects</code> or{' '}
              <code>sudo hire-me</code>.
            </p>
          </div>
          <div className="reveal">
            <Terminal />
          </div>
        </section>

        <section className="section shell" id="work">
          <div className="section-head reveal">
            <div>
              <span className="label">02 / Selected work</span>
              <h2>
                Things I&apos;ve <span className="muted">worked on.</span>
              </h2>
            </div>
            <p className="section-note">
              A selection of products, platforms and engineering work across different problem spaces.
            </p>
          </div>

          <Work />
        </section>

        <section className="section shell" id="systems">
          <div className="section-head reveal">
            <div>
              <span className="label">03 / System design</span>
              <h2>
                Systems I design. <span className="muted">Built to hold up.</span>
              </h2>
            </div>
            <p className="section-note">
              Patterns I reach for in modern products, and the decisions that make them work in production.
            </p>
          </div>
          <div className="reveal">
            <SystemDesign />
          </div>
        </section>

        <section className="about-band" id="about">
          <div className="shell about-grid">
            <div className="reveal">
              <span className="label">04 / How I think</span>
              <h2>
                Curious by nature.
                <br />
                <span className="muted">Practical by design.</span>
              </h2>
              <div className="about-copy">
                {about.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            <figure className="code-card reveal" aria-label="About me, as code">
              <figcaption className="code-tab">
                <span className="code-dot" /> kimbi.ts
              </figcaption>
              <pre>
                <code>
                  <span className="c-line">
                    <span className="c-kw">export const</span> <span className="c-var">kimbi</span> = {'{'}
                  </span>
                  {cardLines.map(([k, v]) => (
                    <span className="c-line" key={k}>
                      {'  '}
                      <span className="c-key">{k}</span>: <CodeValue value={v} />,
                    </span>
                  ))}
                  <span className="c-line">{'}'};</span>
                  <span className="c-line"> </span>
                  <span className="c-line c-comment">{'// always learning, always shipping'}</span>
                </code>
              </pre>
            </figure>
          </div>
        </section>

        <section className="section shell">
          <div className="section-head reveal">
            <div>
              <span className="label">05 / Capabilities</span>
              <h2>
                Where I <span className="muted">create value.</span>
              </h2>
            </div>
          </div>
          <div className="cap-grid">
            {capabilities.map((c, i) => (
              <div className="cap reveal" key={c.title}>
                <div className="cap-top">
                  <span className="label accent">{pad(i + 1)}</span>
                  <span className="cap-glyph" aria-hidden="true">
                    {c.glyph}
                  </span>
                </div>
                <h3>{c.title}</h3>
                <p>{c.description}</p>
              </div>
            ))}
          </div>
          <div className="stack-line reveal">
            <span className="label">Tools I work with</span>
            <ul className="tools">
              {tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-grid" aria-hidden="true" />
          <div className="shell contact-inner">
            <span className="label">06 / Get in touch</span>
            <h2>
              Have something
              <br />
              worth <span className="muted">building?</span>
            </h2>

            <div className="email-row">
              <a className="email-big" href={`mailto:${site.email}`}>
                {site.email}
                <ArrowUpRight size={26} />
              </a>
              <CopyEmail email={site.email} />
            </div>

            <p className="contact-note">Open to interesting engineering roles, collaborations and conversations.</p>

            <div className="contact-links">
              <a href={site.github} target="_blank" rel="noreferrer">
                <span className="label">GitHub</span>
                <strong>github.com/{site.githubHandle}</strong>
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer">
                <span className="label">LinkedIn</span>
                <strong>in/{site.linkedinHandle}</strong>
              </a>
              <a href={`mailto:${site.email}`}>
                <span className="label">Email</span>
                <strong>{site.email}</strong>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer shell label">
        <Brand />
        <span className="footer-note">
          © {new Date().getFullYear()} {site.name}. Built with Next.js
        </span>
        <a href="#top">
          Back to top <ArrowUp size={13} />
        </a>
      </footer>
    </>
  );
}
