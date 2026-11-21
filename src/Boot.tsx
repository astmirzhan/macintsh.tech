import { useEffect, useState } from 'preact/hooks';

const STEP = 5; // percent per tick
const TICK_MS = 50; // about one second to 100%

const label = (p: number) => (p < 40 ? 'Loading system…' : p < 85 ? 'Mounting projects…' : 'Welcome.');

/**
 * Boot screen. On a first visit it is made visible by CSS (html[data-boot]) before JS loads,
 * then this component runs the progress bar and fades it out.
 */
export function Boot({ active, onDone }: { active: boolean; onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!active) return;
    setProgress(0);
    setLeaving(false);
    let p = 0;
    let doneTimer: ReturnType<typeof setTimeout> | undefined;
    const timer = setInterval(() => {
      p = Math.min(100, p + STEP);
      setProgress(p);
      if (p >= 100) {
        clearInterval(timer);
        doneTimer = setTimeout(() => setLeaving(true), 200);
      }
    }, TICK_MS);
    return () => {
      clearInterval(timer);
      clearTimeout(doneTimer);
    };
  }, [active]);

  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(onDone, 300); // matches the CSS fade
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leaving]);

  return (
    <div class={`boot${active ? ' is-on' : ''}${leaving ? ' is-leaving' : ''}`} role="status" aria-live="polite">
      <div class="boot-panel">
        <div class="mini-mac" aria-hidden="true">
          <i class="b1" />
          <i class="b2">M</i>
          <i class="b3" />
          <i class="b4" />
        </div>
        <div class="boot-title">macintsh.tech</div>
        <div class="boot-track">
          <div class="boot-fill" style={{ width: `${progress}%` }} />
        </div>
        <div class="boot-meta">
          <span>{label(progress)}</span>
          <span>{progress}%</span>
        </div>
        <button class="boot-skip" type="button" onClick={() => setLeaving(true)}>
          Skip ▸
        </button>
      </div>
    </div>
  );
}
