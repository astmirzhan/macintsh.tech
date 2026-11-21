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
  STACK,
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

export function Projects() {
  return (
    <>
      <div class="listhead">
        <span>2 items</span>
        <span>2026</span>
      </div>
      <div class="content projects">
        <article class="project">
          <div class="p-art k7" aria-hidden="true">
            K7
            <span style="left:10px;bottom:10px">01 goal</span>
            <span style="left:42%;top:12px">02 co-op</span>
            <span style="right:10px;bottom:22px">03 badge</span>
          </div>
          <h3>K7 — your goal is a quest</h3>
          <p>
            Turns a personal goal into a short quest. Pick three goals, get a quest map for your city, and meet
            people nearby starting the same thing. Co-op stages need a second person, so every badge is earned
            together.
          </p>
          <p class="tech">
            Business Cup 2.0 · 24h · Next.js 16 · React 19 · TypeScript · Supabase (RLS) · Stripe · Gemini · Vitest ·
            Playwright
          </p>
          <div class="links">
            <a href="https://k7-indol.vercel.app" target="_blank" rel="noopener">
              Live app ↗
            </a>
            <a href="https://github.com/astmirzhan/K7" target="_blank" rel="noopener">
              Source ↗
            </a>
          </div>
        </article>
        <article class="project">
          <div class="p-art arb" aria-hidden="true">
            <div><span>"save": "Сақтау"</span><span>ok</span></div>
            <div><span>"cancel": "Отмена"</span><span>ru?</span></div>
            <div><span>"items": "{'{n}'} зат"</span><span>plural</span></div>
          </div>
          <h3>Qazaq Loc QA</h3>
          <p>A localization QA tool for Kazakh ARB files, built by our team for the Grand Mobile case at Decentrathon 6.0.</p>
          <p class="tech">Decentrathon 6.0 · Oct 2026 · team project</p>
          <div class="links">
            <a href="https://github.com/astmirzhan/Grand-Mobile-Decentrathon-6.0" target="_blank" rel="noopener">
              Source ↗
            </a>
          </div>
        </article>
      </div>
    </>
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
