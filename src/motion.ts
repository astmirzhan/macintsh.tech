export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isPhone = () => matchMedia('(max-width: 760px)').matches;

interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

const STEPS = 6;
const STEP_MS = 22;

/** Classic Mac "zoom rects": dotted outlines grow from one box to another, then `done` runs. */
export function zoomRects(from: Box | null, to: Box | null, done: () => void) {
  if (prefersReducedMotion() || !from || !to) {
    done();
    return;
  }
  const rects: HTMLDivElement[] = [];
  for (let i = 1; i <= STEPS; i++) {
    const t = i / STEPS;
    const r = document.createElement('div');
    r.className = 'zoomrect';
    r.style.cssText = `left:${from.left + (to.left - from.left) * t}px;top:${from.top + (to.top - from.top) * t}px;width:${
      from.width + (to.width - from.width) * t
    }px;height:${from.height + (to.height - from.height) * t}px;opacity:0`;
    document.body.appendChild(r);
    rects.push(r);
    setTimeout(() => (r.style.opacity = '1'), i * STEP_MS);
  }
  setTimeout(() => {
    rects.forEach((r) => r.remove());
    done();
  }, STEPS * STEP_MS + 60);
}

/** Measures where a hidden window will land without showing it. */
export function measureHidden(el: HTMLElement): DOMRect {
  el.style.visibility = 'hidden';
  el.hidden = false;
  const rect = el.getBoundingClientRect();
  el.hidden = true;
  el.style.visibility = '';
  return rect;
}
