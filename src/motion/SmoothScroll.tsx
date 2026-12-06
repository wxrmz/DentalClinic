import { useCallback, useEffect, useMemo, useRef, type ReactNode, type RefObject } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap, ScrollTrigger } from './gsap';
import { getMediaFlags, useMediaFlags } from './useMediaFlags';
import { nativeScrollTo, resolveTarget, type ScrollTarget, type ScrollToOptions } from './scrollTo';
import { SmoothScrollContext } from './useSmoothScroll';

function useLenis(enabled: boolean): RefObject<Lenis | null> {
  const lenisRef = useRef<Lenis | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const lenis = new Lenis({ autoRaf: false });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enabled]);
  return lenisRef;
}

function useIosTopNudge() {
  useEffect(() => {
    if (!CSS.supports('-webkit-touch-callout', 'none')) return;
    let timer = 0;
    const nudge = () => {
      if (window.scrollY <= 0) window.scrollTo(0, 1);
    };
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(nudge, 150);
    };
    nudge();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);
}

function useRefreshWhenLoaded() {
  useEffect(() => {
    let cancelled = false;
    const loaded =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise<void>((resolve) => window.addEventListener('load', () => resolve(), { once: true }));
    const fonts = document.fonts?.ready ?? Promise.resolve();
    Promise.all([fonts, loaded]).then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
    };
  }, []);
}

function useAnchorLinks(scrollTo: (target: ScrollTarget) => void) {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      if (!(a instanceof HTMLAnchorElement)) return;
      const href = a.getAttribute('href') ?? '#';
      if (href === '#' || href === '#top') {
        e.preventDefault();
        scrollTo(href);
        return;
      }
      const el = document.getElementById(decodeURIComponent(href.slice(1)));
      if (!el) return;
      e.preventDefault();
      scrollTo(el);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [scrollTo]);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const { reducedMotion } = useMediaFlags();
  const lenisRef = useLenis(!reducedMotion);
  useIosTopNudge();
  useRefreshWhenLoaded();

  const scrollTo = useCallback(
    (target: ScrollTarget, opts: ScrollToOptions = {}) => {
      const lenis = lenisRef.current;
      if (!lenis || getMediaFlags().coarsePointer) {
        nativeScrollTo(target, opts);
        return;
      }
      const r = resolveTarget(target, opts.offset);
      if (r) lenis.scrollTo(r.to, { offset: r.offset, immediate: opts.immediate });
    },
    [lenisRef],
  );
  useAnchorLinks(scrollTo);

  const api = useMemo(() => ({ scrollTo }), [scrollTo]);
  return <SmoothScrollContext.Provider value={api}>{children}</SmoothScrollContext.Provider>;
}
