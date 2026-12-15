import { getMediaFlags } from './useMediaFlags';

export type ScrollTarget = string | number | HTMLElement;

export type ScrollToOptions = {
  offset?: number;
  immediate?: boolean;
  lead?: number;
};

const HEADER_FALLBACK = 72;
const CONTENT_GAP = 40;

function headerOffset(): number {
  const h = document.querySelector('header')?.getBoundingClientRect().height ?? 0;
  return -(h > 0 ? h : HEADER_FALLBACK);
}

function elementOffset(el: HTMLElement): number {
  const cs = getComputedStyle(el);
  const pad = parseFloat(cs.paddingTop) || 0;
  const gap = parseFloat(cs.getPropertyValue('--anchor-gap'));
  return headerOffset() + pad - (Number.isFinite(gap) ? gap : CONTENT_GAP);
}

function resolveElement(target: string | HTMLElement): HTMLElement | null {
  if (typeof target !== 'string') return target;
  try {
    return document.querySelector<HTMLElement>(target);
  } catch {
    return null;
  }
}

export function resolveTarget(target: ScrollTarget, offset?: number): { to: HTMLElement | number; offset: number } | null {
  if (typeof target === 'number') return { to: target, offset: offset ?? 0 };
  if (target === '#' || target === '#top') return { to: 0, offset: offset ?? 0 };
  const el = resolveElement(target);
  return el ? { to: el, offset: offset ?? elementOffset(el) } : null;
}

const GLIDE_MIN = 800;
const GLIDE_MAX = 1300;
const GLIDE_BASE = 700;
const GLIDE_PER_PX = 0.1;
const GLIDE_EASE = 'cubic-bezier(0.4, 0, 0.2, 1)';
let glides: Animation[] = [];

function glideIn(dist: number, lead: number) {
  glides.forEach((a) => a.cancel());
  const from = Math.sign(dist) * Math.min(Math.abs(dist), lead);
  const duration = Math.min(GLIDE_MAX, Math.max(GLIDE_MIN, GLIDE_BASE + Math.abs(from) * GLIDE_PER_PX));
  glides = Array.from(document.querySelectorAll<HTMLElement>('[data-glide]')).map((el) => {
    const k = Number(el.dataset.glide) || 1;
    return el.animate(
      [{ transform: `translate3d(0, ${(from * k).toFixed(1)}px, 0)` }, { transform: 'translate3d(0, 0, 0)' }],
      { duration, easing: GLIDE_EASE },
    );
  });
}

export function nativeScrollTo(target: ScrollTarget, opts: ScrollToOptions = {}) {
  const r = resolveTarget(target, opts.offset);
  if (!r) return;
  const base = typeof r.to === 'number' ? r.to : r.to.getBoundingClientRect().top + window.scrollY;
  const top = Math.max(0, Math.min(base + r.offset, document.documentElement.scrollHeight - window.innerHeight));
  if (opts.immediate || getMediaFlags().reducedMotion) {
    window.scrollTo({ top, behavior: 'auto' });
    return;
  }
  const dist = top - window.scrollY;
  if (opts.lead !== undefined) {
    window.scrollTo({ top, behavior: 'auto' });
    if (Math.abs(dist) >= 1) glideIn(dist, opts.lead);
    return;
  }
  window.scrollTo({ top, behavior: 'smooth' });
}
