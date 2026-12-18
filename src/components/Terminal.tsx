'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { CSSProperties, KeyboardEvent, MouseEvent, ReactNode } from 'react';
import { about, projects, site, skills, slugify, tools, type Project } from '@/content';

/* ------------------------------------------------------------------ */
/*  A tiny fake filesystem                                             */
/*                                                                     */
/*  ~/                                                                 */
/*  ├── projects/<slug>/README.md                                      */
/*  ├── about.md                                                       */
/*  ├── skills.txt                                                     */
/*  ├── stack.txt                                                      */
/*  └── contact.txt                                                    */
/* ------------------------------------------------------------------ */

const HOST = 'portfolio';
const HOME_FILES = ['about.md', 'skills.txt', 'stack.txt', 'contact.txt'];
const bySlug = new Map(projects.map((p) => [slugify(p.name), p]));
const slugs = [...bySlug.keys()];

type FsNode = { kind: 'dir'; children: string[] } | { kind: 'file' };

function lookup(path: string): FsNode | null {
  if (path === '~') return { kind: 'dir', children: ['projects/', ...HOME_FILES] };
  if (path === '~/projects') return { kind: 'dir', children: slugs.map((s) => `${s}/`) };
  const m = path.match(/^~\/projects\/([^/]+)(\/README\.md)?$/);
  if (m && bySlug.has(m[1])) return m[2] ? { kind: 'file' } : { kind: 'dir', children: ['README.md'] };
  if (HOME_FILES.some((f) => path === `~/${f}`)) return { kind: 'file' };
  return null;
}

/** Turn a user-typed path into a normalized "~/…" path. */
function resolve(cwd: string, arg: string): string {
  const a = arg.replace(/^\/home\/kimbi/, '~');
  const absolute = a.startsWith('~') || a.startsWith('/');
  const parts = absolute ? [] : cwd.split('/').slice(1);
  for (const seg of a.replace(/^~/, '').split('/')) {
    if (!seg || seg === '.') continue;
    if (seg === '..') parts.pop();
    else parts.push(seg);
  }
  return ['~', ...parts].join('/');
}

/** Shortest way to refer to `path` from `cwd` (for commands we type on the user's behalf). */
function relative(cwd: string, path: string) {
  return path.startsWith(`${cwd}/`) ? path.slice(cwd.length + 1) : path;
}

/* ------------------------------------------------------------------ */
/*  Command output                                                     */
/* ------------------------------------------------------------------ */

type Run = (cmd: string) => void;

const Err = ({ children }: { children: ReactNode }) => <div className="t-err">{children}</div>;

function Cmd({ cmd, run, children }: { cmd: string; run: Run; children?: ReactNode }) {
  return (
    <button type="button" className="t-link" onClick={() => run(cmd)}>
      {children ?? cmd}
    </button>
  );
}

const HELP: [string, string, string?][] = [
  ['help', 'show this list'],
  ['whoami', 'who you are talking to'],
  ['ls [-l] [dir]', 'list files', 'ls -l ~/projects'],
  ['cd <dir>', 'change directory', 'cd projects'],
  ['cat <file>', 'print a file', 'cat about.md'],
  ['skills', 'skill levels'],
  ['stack', 'tools I work with'],
  ['neofetch', 'system summary'],
  ['contact', 'ways to reach me'],
  ['open <name>', 'open github | linkedin | email', 'open github'],
  ['history', 'commands you have run'],
  ['clear', 'clear the screen (ctrl+L)'],
];

function Help({ run }: { run: Run }) {
  return (
    <div className="t-grid t-help">
      {HELP.map(([usage, desc, example]) => (
        <div className="t-row" key={usage}>
          <Cmd cmd={example ?? usage} run={run}>
            {usage}
          </Cmd>
          <span className="t-dim">{desc}</span>
        </div>
      ))}
      <div className="t-dim t-gap">Press Tab to finish a word, use the up and down arrows for past commands, and click anything underlined.</div>
    </div>
  );
}

function Whoami() {
  return (
    <div>
      <div>
        <span className="t-accent">{site.name}</span>, software engineer and founder
      </div>
      <div className="t-dim">
        {site.location}, {site.experience} building, {site.availability.toLowerCase()}
      </div>
    </div>
  );
}

function Status({ p }: { p: Project }) {
  return <span className={`t-stage t-stage-${p.stage}`}>● {p.status.toLowerCase()}</span>;
}

function Listing({ path, cwd, entries, long, run }: { path: string; cwd: string; entries: string[]; long: boolean; run: Run }) {
  const target = (name: string, dir: boolean) => {
    const full = `${path}/${name}`;
    const project = bySlug.get(name);
    if (project) return `cat ${relative(cwd, full)}/README.md`;
    return dir ? `ls -l ${relative(cwd, full)}` : `cat ${relative(cwd, full)}`;
  };

  const items = entries.map((e) => {
    const dir = e.endsWith('/');
    const name = e.replace(/\/$/, '');
    return { e, dir, name, project: bySlug.get(name) };
  });

  if (!long) {
    return (
      <div className="t-ls">
        {items.map(({ e, dir, name }) => (
          <Cmd key={e} cmd={target(name, dir)} run={run}>
            <span className={dir ? 't-dir' : undefined}>{e}</span>
          </Cmd>
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="t-dim">total {entries.length}</div>
      <div className="t-grid t-long">
        {items.map(({ e, dir, name, project }, i) => (
          <div className="t-row t-in" key={e} style={{ '--i': i } as CSSProperties}>
            <span className="t-dim t-perm">{dir ? 'drwxr-xr-x' : '-rw-r--r--'}</span>
            <span className="t-dim t-owner">{site.handle}</span>
            {project ? <Status p={project} /> : <span className="t-dim">staff</span>}
            <Cmd cmd={target(name, dir)} run={run}>
              <span className={dir ? 't-dir' : undefined}>{e}</span>
            </Cmd>
          </div>
        ))}
      </div>
      {path === '~/projects' && <div className="t-dim t-gap">↳ click a project to read its README</div>}
    </div>
  );
}

function Readme({ p, run }: { p: Project; run: Run }) {
  return (
    <div className="t-readme">
      <div className="t-h"># {p.name}</div>
      <div className="t-dim">
        {p.type.toLowerCase()}, <Status p={p} />
      </div>
      <p>{p.description}</p>
      <div className="t-tags">
        {p.tags.map((t) => (
          <span key={t}>[{t}]</span>
        ))}
      </div>
      <div className="t-gap">
        {p.url ? (
          <a href={p.url} target="_blank" rel="noreferrer" className="t-link">
            Visit {p.url.replace(/^https?:\/\//, '')}
          </a>
        ) : (
          <span className="t-dim">no public link yet</span>
        )}
        {'  '}
        <Cmd cmd="ls -l ~/projects" run={run}>
          back to projects
        </Cmd>
      </div>
    </div>
  );
}

function Skills() {
  let i = 0;
  return (
    <div className="t-skills">
      {skills.map((g) => (
        <div key={g.group} className="t-skill-group">
          <div className="t-accent">{g.group}/</div>
          {g.items.map((s) => (
            <div className="t-skill t-in" key={s.name} style={{ '--i': i++ } as CSSProperties}>
              <span className="t-skill-name">{s.name}</span>
              <span className="t-bar" aria-hidden="true">
                <span className="t-bar-fill" style={{ '--w': `${s.level}%` } as CSSProperties} />
              </span>
              <span className="t-dim">{String(s.level).padStart(3, ' ')}%</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function Stack() {
  return (
    <div className="t-tags">
      {tools.map((t) => (
        <span key={t}>[{t}]</span>
      ))}
    </div>
  );
}

function Contact() {
  const rows: [string, string, string][] = [
    ['email', site.email, `mailto:${site.email}`],
    ['github', `github.com/${site.githubHandle}`, site.github],
    ['linkedin', `linkedin.com/in/${site.linkedinHandle}`, site.linkedin],
  ];
  return (
    <div className="t-grid t-contact">
      {rows.map(([k, label, href]) => (
        <div className="t-row" key={k}>
          <span className="t-dim">{k}</span>
          <a className="t-link" href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer">
            {label}
          </a>
        </div>
      ))}
    </div>
  );
}

const ASCII = String.raw` _  __ ____
| |/ /|  _ \
| ' / | | | |
| . \ | |_| |
|_|\_\|____/`;

function Neofetch() {
  const info: [string, string][] = [
    ['Name', site.name],
    ['Role', 'Software Engineer, Founder'],
    ['Location', `${site.location} (WAT, UTC+1)`],
    ['Uptime', `${site.experience} building`],
    ['Shell', 'zsh 5.9'],
    ['Projects', String(projects.length)],
    ['Stack', tools.slice(0, 5).join(', ')],
    ['Contact', site.email],
  ];
  return (
    <div className="t-neofetch">
      <pre className="t-accent t-ascii">{ASCII}</pre>
      <div>
        <div>
          <span className="t-accent">{site.handle}</span>@<span className="t-accent">{HOST}</span>
        </div>
        <div className="t-dim">{'-'.repeat(site.handle.length + HOST.length + 1)}</div>
        {info.map(([k, v]) => (
          <div key={k}>
            <span className="t-accent">{k}</span>: {v}
          </div>
        ))}
        <div className="t-swatches" aria-hidden="true">
          {['#1d1f24', '#ff6b6b', '#7bd8a2', '#f5c86a', '#65a9ff', '#c792ea', '#5fd7d7', '#e6e8eb'].map((c) => (
            <span key={c} style={{ background: c }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function fileContents(path: string, run: Run): ReactNode {
  switch (path) {
    case '~/about.md':
      return (
        <div className="t-readme">
          <div className="t-h"># About</div>
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      );
    case '~/skills.txt':
      return <Skills />;
    case '~/stack.txt':
      return <Stack />;
    case '~/contact.txt':
      return <Contact />;
  }
  const p = bySlug.get(path.split('/')[2]);
  return p ? <Readme p={p} run={run} /> : null;
}

/* ------------------------------------------------------------------ */
/*  The shell                                                          */
/* ------------------------------------------------------------------ */

const COMMANDS = ['help', 'whoami', 'ls', 'cd', 'cat', 'pwd', 'skills', 'stack', 'neofetch', 'contact', 'open', 'echo', 'date', 'history', 'clear', 'sudo'];

type Ctx = { cwd: string; history: string[]; run: Run };
type Result = { out?: ReactNode; cwd?: string; clear?: boolean };

function execute(raw: string, ctx: Ctx): Result {
  const [cmd = '', ...args] = raw.trim().split(/\s+/).filter(Boolean);
  const flags = args.filter((a) => a.startsWith('-'));
  const [operand] = args.filter((a) => !a.startsWith('-'));

  switch (cmd) {
    case '':
      return {};
    case 'help':
      return { out: <Help run={ctx.run} /> };
    case 'whoami':
      return { out: <Whoami /> };
    case 'pwd':
      return { out: `/home/${site.handle}${ctx.cwd.slice(1)}` };
    case 'ls': {
      const path = resolve(ctx.cwd, operand ?? '.');
      const node = lookup(path);
      if (!node) return { out: <Err>ls: {operand}: No such file or directory</Err> };
      if (node.kind === 'file') return { out: operand };
      const long = flags.some((f) => f.includes('l'));
      return { out: <Listing path={path} cwd={ctx.cwd} entries={node.children} long={long} run={ctx.run} /> };
    }
    case 'cd': {
      const path = resolve(ctx.cwd, operand ?? '~');
      const node = lookup(path);
      if (!node) return { out: <Err>cd: no such file or directory: {operand}</Err> };
      if (node.kind === 'file') return { out: <Err>cd: not a directory: {operand}</Err> };
      return { cwd: path };
    }
    case 'cat': {
      if (!operand) return { out: <Err>usage: cat &lt;file&gt;</Err> };
      const path = resolve(ctx.cwd, operand);
      const node = lookup(path);
      if (!node) return { out: <Err>cat: {operand}: No such file or directory</Err> };
      if (node.kind === 'dir') return { out: <Err>cat: {operand}: Is a directory</Err> };
      return { out: fileContents(path, ctx.run) };
    }
    case 'skills':
      return { out: <Skills /> };
    case 'stack':
      return { out: <Stack /> };
    case 'neofetch':
      return { out: <Neofetch /> };
    case 'contact':
      return { out: <Contact /> };
    case 'open': {
      const links: Record<string, string> = { github: site.github, linkedin: site.linkedin, email: `mailto:${site.email}` };
      const project = operand ? bySlug.get(operand.replace(/\/$/, '').split('/').pop() ?? '') : undefined;
      const url = operand ? (links[operand] ?? project?.url) : undefined;
      if (!operand) return { out: <Err>usage: open github | linkedin | email</Err> };
      if (project && !url) return { out: <Err>open: {project.name} has no public link yet</Err> };
      if (!url) return { out: <Err>open: {operand}: not found</Err> };
      if (url.startsWith('mailto:')) window.location.href = url;
      else window.open(url, '_blank', 'noopener,noreferrer');
      return { out: <span className="t-dim">opening {url.replace(/^mailto:/, '')} …</span> };
    }
    case 'echo':
      return { out: args.join(' ') };
    case 'date':
      return { out: new Date().toString() };
    case 'history':
      return {
        out: (
          <div className="t-grid t-history">
            {ctx.history.map((h, i) => (
              <div className="t-row" key={i}>
                <span className="t-dim">{String(i + 1).padStart(4, ' ')}</span>
                <span>{h}</span>
              </div>
            ))}
          </div>
        ),
      };
    case 'clear':
      return { clear: true };
    case 'sudo':
      if (args[0] === 'hire-me')
        return {
          out: (
            <div>
              <div className="t-dim">[sudo] password for visitor: ••••••••</div>
              <div className="t-ok">✓ access granted</div>
              <div>
                Email me at{' '}
                <a className="t-link" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </div>
            </div>
          ),
        };
      return { out: <Err>visitor is not in the sudoers file. Maybe try sudo hire-me</Err> };
    case 'exit':
      return { out: <span className="t-dim">There is no escape. Try `contact` instead.</span> };
    default:
      return { out: <Err>zsh: command not found: {cmd}</Err> };
  }
}

/** Tab completion for command names and paths. */
function complete(input: string, cwd: string): string {
  const [, before, word] = input.match(/^(.*?)(\S*)$/) ?? ['', '', ''];
  let candidates: string[] = [];

  if (!before.trim()) {
    candidates = COMMANDS.filter((c) => c.startsWith(word));
  } else {
    const slash = word.lastIndexOf('/');
    const dirPart = slash >= 0 ? word.slice(0, slash + 1) : '';
    const partial = word.slice(slash + 1);
    const node = lookup(resolve(cwd, dirPart || '.'));
    if (node?.kind === 'dir') candidates = node.children.filter((c) => c.startsWith(partial)).map((c) => dirPart + c);
  }

  if (candidates.length === 0) return input;
  if (candidates.length === 1) return before + candidates[0] + (candidates[0].endsWith('/') ? '' : ' ');
  let prefix = candidates[0];
  for (const c of candidates) while (!c.startsWith(prefix)) prefix = prefix.slice(0, -1);
  return before + prefix;
}

// "Last login: Thu Dec  3 19:21:07 on ttys001", computed once on the client.
let loginStamp: string | null = null;
const getLoginStamp = () => {
  if (loginStamp === null) {
    const d = new Date();
    const day = d.toLocaleDateString('en-US', { weekday: 'short' });
    const mon = d.toLocaleDateString('en-US', { month: 'short' });
    const time = d.toTimeString().slice(0, 8);
    loginStamp = `Last login: ${day} ${mon} ${String(d.getDate()).padStart(2, ' ')} ${time} on ttys001`;
  }
  return loginStamp;
};
const noopSubscribe = () => () => {};

type Entry = { id: number; cwd: string; cmd: string; out?: ReactNode };

const PRESETS = ['whoami', 'ls -l ~/projects', 'skills', 'neofetch', 'cat about.md', 'contact', 'help', 'clear'];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function Prompt({ cwd }: { cwd: string }) {
  return (
    <span className="t-prompt">
      <span className="t-user">
        {site.handle}@{HOST}
      </span>{' '}
      <span className="t-path">{cwd}</span> <span className="t-sym">%</span>{' '}
    </span>
  );
}

export default function Terminal() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [cwd, setCwd] = useState('~');
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);

  const cwdRef = useRef('~');
  const historyRef = useRef<string[]>([]);
  const historyIdx = useRef<number | null>(null);
  const busyRef = useRef(false);
  const idRef = useRef(0);
  const typeRef = useRef<Run>(() => {});

  const windowRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const lastLogin = useSyncExternalStore(noopSubscribe, getLoginStamp, () => '');

  const submit = useCallback((raw: string) => {
    const cmd = raw.trim();
    if (cmd) historyRef.current = [...historyRef.current, cmd];
    historyIdx.current = null;

    const cwdBefore = cwdRef.current;
    const res = execute(cmd, { cwd: cwdBefore, history: historyRef.current, run: (c) => typeRef.current(c) });
    const id = ++idRef.current;
    if (res.clear) setEntries([]);
    else setEntries((prev) => [...prev, { id, cwd: cwdBefore, cmd: raw, out: res.out }]);
    if (res.cwd) {
      cwdRef.current = res.cwd;
      setCwd(res.cwd);
    }
    setInput('');
  }, []);

  // Type a command out character by character, then run it.
  const typeAndRun = useCallback(
    async (cmd: string) => {
      if (busyRef.current) return;
      busyRef.current = true;
      setBusy(true);
      const instant = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!instant) {
        for (let i = 1; i <= cmd.length; i++) {
          setInput(cmd.slice(0, i));
          await sleep(22 + Math.random() * 38);
        }
        await sleep(140);
      }
      submit(cmd);
      busyRef.current = false;
      setBusy(false);
    },
    [submit],
  );

  useEffect(() => {
    typeRef.current = typeAndRun;
  }, [typeAndRun]);

  // Keep the newest output in view (inside the terminal only, never the page).
  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [entries, input]);

  // Run a first command once the terminal scrolls into view.
  useEffect(() => {
    const el = windowRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          setTimeout(() => typeRef.current('ls -l ~/projects'), 450);
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (busyRef.current) {
      e.preventDefault();
      return;
    }
    const hist = historyRef.current;
    if (e.key === 'Enter') {
      e.preventDefault();
      submit(input);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      setInput(complete(input, cwdRef.current));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!hist.length) return;
      const i = historyIdx.current === null ? hist.length - 1 : Math.max(0, historyIdx.current - 1);
      historyIdx.current = i;
      setInput(hist[i]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx.current === null) return;
      const i = historyIdx.current + 1;
      historyIdx.current = i >= hist.length ? null : i;
      setInput(i >= hist.length ? '' : hist[i]);
    } else if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      setEntries([]);
    } else if (e.ctrlKey && e.key.toLowerCase() === 'c') {
      if (window.getSelection()?.toString()) return; // let copy through
      e.preventDefault();
      const entry = { id: ++idRef.current, cwd: cwdRef.current, cmd: `${input}^C` };
      setEntries((prev) => [...prev, entry]);
      setInput('');
    }
  };

  // Clicking anywhere in the body focuses the prompt, unless the visitor is selecting text or clicking a link.
  const focusPrompt = (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest('a, button')) return;
    if (window.getSelection()?.toString()) return;
    inputRef.current?.focus({ preventScroll: true });
  };

  return (
    <div className="terminal" ref={windowRef}>
      <div className="t-titlebar">
        <div className="t-lights" aria-hidden="true">
          <span className="t-light t-close">
            <svg viewBox="0 0 8 8">
              <path d="M2 2l4 4M6 2 2 6" />
            </svg>
          </span>
          <span className="t-light t-min">
            <svg viewBox="0 0 8 8">
              <path d="M1.5 4h5" />
            </svg>
          </span>
          <span className="t-light t-max">
            <svg viewBox="0 0 8 8">
              <path d="M2.2 5.8V2.6l3.2 3.2H2.2zM5.8 2.2v3.2L2.6 2.2h3.2z" />
            </svg>
          </span>
        </div>
        <div className="t-title">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M1.5 3.5a1 1 0 0 1 1-1h3.6l1.4 1.5h6a1 1 0 0 1 1 1v7.5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1z" />
          </svg>
          {site.handle}@portfolio: {cwd}
        </div>
      </div>

      <div className="t-toolbar" role="toolbar" aria-label="Quick commands">
        {PRESETS.map((p) => (
          <button key={p} type="button" className="t-chip" disabled={busy} onClick={() => typeAndRun(p)}>
            <span className="t-sym">$</span> {p}
          </button>
        ))}
      </div>

      <div className="t-body" ref={bodyRef} onMouseUp={focusPrompt}>
        <div className="t-dim">{lastLogin}</div>
        <div className="t-dim t-gap-b">
          Welcome. Click a command above or type <span className="t-accent">help</span>.
        </div>

        <div aria-live="polite">
          {entries.map((e) => (
            <div className="t-entry" key={e.id}>
              <div>
                <Prompt cwd={e.cwd} />
                <span className="t-cmd">{e.cmd}</span>
              </div>
              {e.out != null && <div className="t-out">{e.out}</div>}
            </div>
          ))}
        </div>

        <label className="t-line">
          <Prompt cwd={cwd} />
          <input
            ref={inputRef}
            className="t-input"
            value={input}
            onChange={(e) => {
              if (!busyRef.current) setInput(e.target.value);
            }}
            onKeyDown={onKeyDown}
            readOnly={busy}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            aria-label="Terminal command"
          />
        </label>
      </div>
    </div>
  );
}
