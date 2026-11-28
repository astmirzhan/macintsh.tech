import { useCallback, useEffect, useRef, useState } from 'preact/hooks';
import { CV_URL, ICON_IDS, WIN_IDS, WINDOWS, isWinId, type IconId, type Project, type WinId } from './data';
import { ICONS } from './icons';
import { measureHidden, zoomRects } from './motion';
import { Window, type WinState } from './Window';
import { Boot } from './Boot';
import { About, AppView, Background, Contact, Experience, Hackathons, Projects, Stack, Trash } from './windows/content';

type Wins = Record<WinId, WinState>;

/** About.txt is open from the first paint, so the prerendered page is never an empty desktop. */
const initialWins = (): Wins =>
  Object.fromEntries(WIN_IDS.map((id) => [id, { open: id === 'about', z: id === 'about' ? 11 : 10, max: false }])) as Wins;

const setHash = (id: WinId | null) => {
  try {
    history.replaceState(null, '', id ? `#${id}` : location.pathname + location.search);
  } catch {
    /* history can be blocked in sandboxes; the hash is only a convenience */
  }
};

export function App() {
  const [wins, setWins] = useState<Wins>(initialWins);
  const [active, setActive] = useState<WinId | null>('about');
  const [booting, setBooting] = useState(false);
  const [session, setSession] = useState(0); // bumps on Restart to replay the terminal
  const [clock, setClock] = useState('');
  const [appProject, setAppProject] = useState<Project | null>(null); // project shown in the app window
  const [mounted, setMounted] = useState(false); // false in the prerendered HTML and during hydration

  const winsRef = useRef(wins);
  winsRef.current = wins;
  const topZ = useRef(11);
  const winEls = useRef<Partial<Record<WinId, HTMLElement | null>>>({});
  const iconEls = useRef<Partial<Record<WinId, HTMLElement | null>>>({});

  const patch = (id: WinId, change: Partial<WinState>) =>
    setWins((prev) => ({ ...prev, [id]: { ...prev[id], ...change } }));

  const focusWin = useCallback((id: WinId) => {
    if (active === id && winsRef.current[id].z === topZ.current) return;
    patch(id, { z: ++topZ.current });
    setActive(id);
  }, [active]);

  const openWin = useCallback((id: WinId, from?: Element | null) => {
    if (winsRef.current[id].open) {
      focusWin(id);
      return;
    }
    const el = winEls.current[id];
    const src = from ?? iconEls.current[id];
    zoomRects(src?.getBoundingClientRect() ?? null, el ? measureHidden(el) : null, () => {
      patch(id, { open: true, z: ++topZ.current });
      setActive(id);
      if (id !== 'app') setHash(id);
    });
  }, [focusWin]);

  const closeWin = useCallback((id: WinId) => {
    const current = winsRef.current;
    if (!current[id].open) return;
    const from = winEls.current[id]?.getBoundingClientRect() ?? null;
    const icon = iconEls.current[id];
    patch(id, { open: false, max: false });
    zoomRects(from, icon?.getBoundingClientRect() ?? null, () => {});
    // Hand focus to the window that is now on top.
    const next = WIN_IDS.filter((w) => w !== id && current[w].open).sort((a, b) => current[b].z - current[a].z)[0];
    setActive(next ?? null);
    icon?.focus({ preventScroll: true });
    setHash(null);
  }, []);

  const closeAll = () => WIN_IDS.forEach(closeWin);

  const openAll = () => ICON_IDS.forEach((id, i) => setTimeout(() => openWin(id), i * 90));

  const openApp = (project: Project, from?: Element | null) => {
    setAppProject(project);
    openWin('app', from);
  };

  const restart = () => {
    setWins(initialWins());
    setActive(null);
    topZ.current = 11;
    setSession((s) => s + 1);
    setBooting(true);
  };

  const finishBoot = () => {
    document.documentElement.removeAttribute('data-boot');
    setBooting(false);
    if (!winsRef.current.about.open) openWin('about');
    else setActive('about');
  };

  // First visit: the inline script in <head> already shows the boot screen; take it over.
  useEffect(() => {
    setMounted(true);
    if (document.documentElement.hasAttribute('data-boot')) setBooting(true);

    const fromHash = location.hash.slice(1);
    if (isWinId(fromHash) && fromHash !== 'about' && fromHash !== 'app') openWin(fromHash);

    const onHash = () => {
      const id = location.hash.slice(1);
      if (isWinId(id) && id !== 'app') openWin(id);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && active && winsRef.current[active].open) closeWin(active);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [active, closeWin]);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { weekday: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Almaty' });
    const tick = () => setClock(`Astana ${fmt.format(new Date())}`);
    tick();
    const timer = setInterval(tick, 30_000);
    return () => clearInterval(timer);
  }, []);

  const shakeContact = () => {
    const el = winEls.current.contact;
    if (!el) return;
    el.classList.remove('shake');
    void el.offsetWidth; // restart the CSS animation
    el.classList.add('shake');
  };

  const openCount = WIN_IDS.filter((id) => wins[id].open).length;
  const terminalPlays = mounted && wins.about.open && !booting;

  const content: Record<WinId, preact.JSX.Element> = {
    about: <About key={session} play={terminalPlays} onOpen={openWin} />,
    projects: <Projects onOpenApp={openApp} />,
    experience: <Experience />,
    stack: <Stack />,
    hackathons: <Hackathons />,
    background: <Background />,
    contact: <Contact onShake={shakeContact} />,
    trash: <Trash />,
    app: <AppView project={appProject} open={wins.app.open} />,
  };

  return (
    <>
      <Boot active={booting} onDone={finishBoot} />

      <header class="menubar">
        <span class="logo" aria-hidden="true">M</span>
        <span class="brand">macintsh.tech</span>
        <button class="mbtn" type="button" onClick={openAll}>Open all</button>
        <button class="mbtn" type="button" onClick={closeAll}>Clean up</button>
        <button class="mbtn hide-sm" type="button" onClick={restart}>Restart</button>
        <div class="menu-right">
          <span aria-live="polite">{openCount} {openCount === 1 ? 'window' : 'windows'}</span>
          <span class="clock" aria-hidden="true">{clock}</span>
        </div>
      </header>

      <main class="desktop">
        <h1 class="sr-only">Mirzhan Myssyrgaliyev, software engineer — portfolio</h1>

        <nav class="icons" aria-label="Desktop icons">
          {ICON_IDS.filter((id) => id !== 'trash').map((id) => (
            <DesktopIcon key={id} id={id} open={wins[id].open} onOpen={openWin} iconEls={iconEls.current} />
          ))}
          <a class="icon" href={CV_URL}>
            {ICONS.cv()}
            <span class="lbl">CV.pdf</span>
          </a>
          <DesktopIcon id="trash" open={wins.trash.open} onOpen={openWin} iconEls={iconEls.current} />
        </nav>

        <p class="hint">Click an icon. Drag windows by the title bar. Esc closes.</p>

        {WIN_IDS.map((id) => (
          <Window
            key={id}
            id={id}
            state={wins[id]}
            active={active === id}
            alert={id === 'contact'}
            title={id === 'app' && appProject?.embed ? `${appProject.embed.name}.app` : undefined}
            register={(wid, el) => (winEls.current[wid] = el)}
            onFocus={focusWin}
            onClose={closeWin}
            onToggleMax={(wid) => patch(wid, { max: !winsRef.current[wid].max })}
            onMove={(wid, x, y) => patch(wid, { x, y })}
          >
            {content[id]}
          </Window>
        ))}
      </main>
    </>
  );
}

function DesktopIcon({
  id,
  open,
  onOpen,
  iconEls,
}: {
  id: IconId;
  open: boolean;
  onOpen: (id: WinId, from?: Element | null) => void;
  iconEls: Partial<Record<WinId, HTMLElement | null>>;
}) {
  const label = id === 'about' ? WINDOWS.about.title : id[0].toUpperCase() + id.slice(1);
  return (
    <button
      class={open ? 'icon is-open' : 'icon'}
      type="button"
      ref={(el) => { iconEls[id] = el; }}
      onClick={(e) => onOpen(id, e.currentTarget)}
    >
      {ICONS[id]()}
      <span class="lbl">{label}</span>
    </button>
  );
}
