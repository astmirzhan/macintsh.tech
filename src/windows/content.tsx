import { Fragment } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import {
  BACKGROUND,
  CV_URL,
  EMAIL,
  GITHUB_URL,
  HACKATHONS,
  JOBS,
  LINKEDIN_URL,
  PROJECTS,
  STACK,
  type Project,
  TERMINAL_TEXT,
  type WinId,
} from '../data';
import { prefersReducedMotion } from '../motion';

type Open = (id: WinId, from?: Element | null) => void;

export function About({ play, onOpen }: { play: boolean; onOpen: Open }) {
  const [typed, setTyped] = useState('');

  useEffect(() => {
    if (!play) return;
    if (prefersReducedMotion()) {
      setTyped(TERMINAL_TEXT);
      return;
    }
    let i = 0;
    const timer = setInterval(() => {
      i += 2;
      setTyped(TERMINAL_TEXT.slice(0, i));
      if (i >= TERMINAL_TEXT.length) clearInterval(timer);
    }, 40);
    return () => clearInterval(timer);
  }, [play]);

  return (
    <div class="content pad">
      <p class="prompt">&gt; hello, I'm</p>
      <p class="name">Mirzhan Myssyrgaliyev</p>
      <p class="lead">Software engineering student in Astana. I build and ship web and mobile products.</p>
      <p class="muted">
        React, Next.js, Nest.js and React Native. An app on the App Store, backends on PostgreSQL, and a working
        product built in 24 hours.
      </p>
      <p class="chip">
        <i aria-hidden="true" />
        Open to internships and junior roles · Astana, remote or hybrid
      </p>
      <div class="term" role="img" aria-label="Terminal: skills React, Next.js, Nest.js, React Native; open to work">
        <span>{typed}</span>
        <span class="cursor" aria-hidden="true" />
      </div>
      <div class="btns">
        <button class="btn" type="button" onClick={(e) => onOpen('projects', e.currentTarget)}>
          See projects
        </button>
        <a class="btn dark" href={CV_URL}>
          Download CV
        </a>
        <button class="btn lilac" type="button" onClick={(e) => onOpen('contact', e.currentTarget)}>
          Contact
        </button>
      </div>
    </div>
  );
}

function ProjectArt({ art }: { art: Project['art'] }) {
  if ('custom' in art && art.custom === 'k7') {
    return (
      <div class="p-art k7" aria-hidden="true">
        K7
        <span style="left:10px;bottom:10px">01 goal</span>
        <span style="left:42%;top:12px">02 co-op</span>
        <span style="right:10px;bottom:22px">03 badge</span>
      </div>
    );
  }
  if ('custom' in art) {
    return (
      <div class="p-art arb" aria-hidden="true">
        <div><span>"save": "Сақтау"</span><span>ok</span></div>
        <div><span>"cancel": "Отмена"</span><span>ru?</span></div>
        <div><span>"items": "{'{n}'} зат"</span><span>plural</span></div>
      </div>
    );
  }
  return (
    <div class={`p-art gen ${art.tone}`} aria-hidden="true">
      <strong>{art.label}</strong>
      <div class="chips">
        {art.chips.map((chip) => (
          <span key={chip}>{chip}</span>
        ))}
      </div>
    </div>
  );
}

export function Projects({ onOpenApp }: { onOpenApp: (project: Project, from?: Element | null) => void }) {
  return (
    <>
      <div class="listhead">
        <span>{PROJECTS.length} items</span>
        <span>2025–2026</span>
      </div>
      <div class="content projects">
        {PROJECTS.map((project) => (
          <article class="project" key={project.title}>
            <ProjectArt art={project.art} />
            <h3>{project.title}</h3>
            <p>{project.about}</p>
            <p class="tech">{project.tech}</p>
            <div class="links">
              {project.embed && (
                <button class="open-app" type="button" onClick={(e) => onOpenApp(project, e.currentTarget)}>
                  Open ▸
                </button>
              )}
              {project.links.length === 0 && <span class="tech">Private · demo on request</span>}
              {project.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener">
                  {link.label}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

/** The live site of a deployed project, loaded only while its window is open. */
export function AppView({ project, open }: { project: Project | null; open: boolean }) {
  const embed = project?.embed;
  if (!project || !embed) return <div class="content pad" />;
  const source = project.links.find((link) => link.href.includes('github.com'));
  return (
    <div class="appview">
      <div class="appbar">
        <span class="addr">{embed.url.replace('https://', '')}</span>
        <a href={embed.url} target="_blank" rel="noopener">
          New tab ↗
        </a>
        {source && (
          <a href={source.href} target="_blank" rel="noopener">
            Source ↗
          </a>
        )}
      </div>
      {open && <iframe class="appframe" key={embed.url} src={embed.url} title={`${embed.name}, live app`} />}
    </div>
  );
}

export function Experience() {
  return (
    <div class="content pad">
      {JOBS.map((job) => (
        <article class="job" key={job.title}>
          <p class="when">{job.when}</p>
          <h3>{job.title}</h3>
          <ul>
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

export function Stack() {
  return (
    <div class="content pad">
      {STACK.map(({ group, items }) => (
        <div class="group" key={group}>
          <h3>{group}</h3>
          <div class="keys">
            {items.map((item) => (
              <span class="key" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function Hackathons() {
  return (
    <>
      <div class="listhead">
        <span>{HACKATHONS.length} items</span>
        <span>since 2025</span>
      </div>
      <div class="content pad">
        <ul class="plain">
          {HACKATHONS.map((h) => (
            <li key={h.name}>
              <b>{h.name}</b>
              <span>{h.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export function Background() {
  return (
    <div class="content pad">
      {BACKGROUND.map(({ section, tone, items }) => (
        <Fragment key={section}>
          <h3 class={`sect tone-${tone}`}>{section}</h3>
          <ul class="plain">
            {items.map((item) => (
              <li key={item.name}>
                <b>{item.name}</b>
                <span>{item.note}</span>
              </li>
            ))}
          </ul>
        </Fragment>
      ))}
    </div>
  );
}

const LATER_REPLIES = [
  'No problem. The inbox stays open.',
  'Still here. Still shipping.',
  'OK, the email will wait for you.',
];

export function Contact({ onShake }: { onShake: () => void }) {
  const [reply, setReply] = useState('');
  const laterCount = useRef(0);

  const later = () => {
    setReply('> ' + LATER_REPLIES[laterCount.current++ % LATER_REPLIES.length]);
    onShake();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setReply('> Copied: ' + EMAIL);
    } catch {
      setReply('> Copy blocked here. The address is above.');
    }
  };

  return (
    <div class="content pad">
      <h2 class="alert-title" id="t-contact">
        Say hello?
      </h2>
      <p>I'm looking for an internship or a junior role where I can build real products. Email is the fastest way to reach me.</p>
      <p class="email">
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
      <p class="reply" role="status">
        {reply}
      </p>
      <div class="btns end">
        <button class="btn" type="button" onClick={later}>
          Later
        </button>
        <button class="btn" type="button" onClick={copy}>
          Copy email
        </button>
        <a class="btn dark" href={`mailto:${EMAIL}`}>
          Email ↗
        </a>
      </div>
      <div class="btns end socials">
        <a href={GITHUB_URL} target="_blank" rel="noopener">
          GitHub
        </a>
        <a href={LINKEDIN_URL} target="_blank" rel="noopener">
          LinkedIn
        </a>
      </div>
    </div>
  );
}

export function Trash() {
  return (
    <div class="content pad">
      <p class="mono-note">0 items. Unfinished side projects live on GitHub instead.</p>
    </div>
  );
}
