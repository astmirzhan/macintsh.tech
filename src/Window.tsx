import type { ComponentChildren } from 'preact';
import { useRef } from 'preact/hooks';
import { WINDOWS, type WinId } from './data';
import { isPhone } from './motion';

export interface WinState {
  open: boolean;
  z: number;
  max: boolean;
  /** Set once the visitor drags the window; until then CSS places it. */
  x?: number;
  y?: number;
}

interface Props {
  id: WinId;
  state: WinState;
  active: boolean;
  alert?: boolean;
  /** Overrides the configured title (the app window shows the project name). */
  title?: string;
  children: ComponentChildren;
  register: (id: WinId, el: HTMLElement | null) => void;
  onFocus: (id: WinId) => void;
  onClose: (id: WinId) => void;
  onToggleMax: (id: WinId) => void;
  onMove: (id: WinId, x: number, y: number) => void;
}

/** Keeps at least part of the title bar on the desktop. */
const KEEP_VISIBLE = 60;

export function Window({ id, state, active, alert, title, children, register, onFocus, onClose, onToggleMax, onMove }: Props) {
  const cfg = { ...WINDOWS[id], title: title ?? WINDOWS[id].title };
  const drag = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null);
  const el = useRef<HTMLElement | null>(null);

  // Before any drag the position is pure CSS, so the prerendered HTML already lands in the right spot.
  const width = `min(${cfg.width}px, 100% - 160px)`;
  const style = {
    width,
    left: state.x != null ? `${state.x}px` : `max(12px, calc(${cfg.x} * (100% - 140px - ${width}) + 16px))`,
    top: state.y != null ? `${state.y}px` : `max(12px, calc(${cfg.y} * (100% - 300px) + 12px))`,
    zIndex: state.z,
  };

  const onPointerDown = (e: PointerEvent) => {
    const w = el.current;
    if (!w || e.button !== 0 || (e.target as Element).closest('button') || isPhone() || state.max) return;
    drag.current = { sx: e.clientX, sy: e.clientY, ox: w.offsetLeft, oy: w.offsetTop };
    w.classList.add('is-dragging');
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent) => {
    const d = drag.current;
    const w = el.current;
    if (!d || !w?.offsetParent) return;
    const desk = w.offsetParent as HTMLElement;
    const x = Math.min(Math.max(d.ox + e.clientX - d.sx, KEEP_VISIBLE - w.offsetWidth), desk.clientWidth - KEEP_VISIBLE);
    const y = Math.min(Math.max(d.oy + e.clientY - d.sy, 0), desk.clientHeight - 40);
    // Move the element directly while dragging; commit to state once on release.
    w.style.left = `${x}px`;
    w.style.top = `${y}px`;
  };

  const stopDrag = () => {
    const w = el.current;
    if (!drag.current || !w) return;
    drag.current = null;
    w.classList.remove('is-dragging');
    onMove(id, w.offsetLeft, w.offsetTop);
  };

  const classes = ['win', alert && 'alert', active && 'is-active', state.max && 'is-max'].filter(Boolean).join(' ');

  return (
    <section
      class={classes}
      id={`w-${id}`}
      aria-labelledby={`t-${id}`}
      hidden={!state.open}
      style={style}
      ref={(node) => {
        el.current = node;
        register(id, node);
      }}
      onPointerDown={() => onFocus(id)}
    >
      <div
        class="bar"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        onDblClick={(e) => cfg.zoomable && !(e.target as Element).closest('button') && onToggleMax(id)}
      >
        <button class="wbtn close" type="button" aria-label={`Close ${cfg.title}`} onClick={() => onClose(id)} />
        <h2 id={alert ? undefined : `t-${id}`}>{cfg.title}</h2>
        {cfg.zoomable && (
          <button
            class="wbtn zoom"
            type="button"
            aria-label={`${state.max ? 'Restore' : 'Maximize'} ${cfg.title}`}
            onClick={() => onToggleMax(id)}
          />
        )}
      </div>
      {children}
    </section>
  );
}
