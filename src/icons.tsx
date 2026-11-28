import type { JSX } from 'preact';
import type { IconId } from './data';

const INK = '#111';

/** Pixel-style desktop icons, kept inline so they paint with the HTML. */
export const ICONS: Record<IconId | 'cv', () => JSX.Element> = {
  about: () => (
    <svg width="48" height="56" viewBox="0 0 24 28" aria-hidden="true" shape-rendering="crispEdges">
      <path d="M2 1h14l6 6v20H2z" fill="#fff" stroke={INK} stroke-width="2" />
      <path d="M16 1v6h6" fill="none" stroke={INK} stroke-width="2" />
      <path d="M6 12h12M6 16h12M6 20h8" stroke={INK} stroke-width="2" />
    </svg>
  ),
  projects: () => <Folder fill="#B9A4F7" />,
  experience: () => <Folder fill="#E4F27A" />,
  stack: () => (
    <svg width="56" height="44" viewBox="0 0 28 22" aria-hidden="true" shape-rendering="crispEdges">
      <path d="M1 1h26v20H1z" fill="#F4F1E8" stroke={INK} stroke-width="2" />
      <path d="M4 5h4v4H4zM10 5h4v4h-4zM16 5h4v4h-4zM22 5h2v4h-2zM4 12h4v4H4zM10 12h8v4h-8zM20 12h4v4h-4z" fill={INK} />
    </svg>
  ),
  hackathons: () => (
    <svg width="48" height="52" viewBox="0 0 24 26" aria-hidden="true" shape-rendering="crispEdges">
      <path d="M5 1h14v8a7 7 0 0 1-14 0z" fill="#E4F27A" stroke={INK} stroke-width="2" />
      <path d="M10 16h4v4h-4zM6 20h12v5H6z" fill="#fff" stroke={INK} stroke-width="2" />
    </svg>
  ),
  background: () => (
    <svg width="52" height="48" viewBox="0 0 26 24" aria-hidden="true" shape-rendering="crispEdges">
      <path d="M1 3h11v19H1zM14 3h11v19H14z" fill="#fff" stroke={INK} stroke-width="2" />
      <path d="M4 8h5M4 12h5M17 8h5M17 12h5" stroke={INK} stroke-width="2" />
    </svg>
  ),
  contact: () => (
    <svg width="56" height="44" viewBox="0 0 28 22" aria-hidden="true" shape-rendering="crispEdges">
      <path d="M1 1h26v20H1z" fill="#B9A4F7" stroke={INK} stroke-width="2" />
      <path d="M1 2l13 10L27 2" fill="none" stroke={INK} stroke-width="2" />
    </svg>
  ),
  cv: () => (
    <svg width="48" height="56" viewBox="0 0 24 28" aria-hidden="true" shape-rendering="crispEdges">
      <path d="M2 1h14l6 6v20H2z" fill="#fff" stroke={INK} stroke-width="2" />
      <path d="M16 1v6h6" fill="none" stroke={INK} stroke-width="2" />
      <path d="M5 14h14v7H5z" fill={INK} />
    </svg>
  ),
  trash: () => (
    <svg width="44" height="52" viewBox="0 0 22 26" aria-hidden="true" shape-rendering="crispEdges">
      <path d="M1 4h20M8 1h6v3" fill="none" stroke={INK} stroke-width="2" />
      <path d="M3 6h16l-2 19H5z" fill="#fff" stroke={INK} stroke-width="2" />
      <path d="M8 10v11M11 10v11M14 10v11" stroke={INK} stroke-width="2" />
    </svg>
  ),
};

function Folder({ fill }: { fill: string }) {
  return (
    <svg width="56" height="48" viewBox="0 0 28 24" aria-hidden="true" shape-rendering="crispEdges">
      <path d="M1 3h10l2 3h14v17H1z" fill={fill} stroke={INK} stroke-width="2" />
      <path d="M1 9h26" stroke={INK} stroke-width="2" />
    </svg>
  );
}
