import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { useLightMode } from './LightModeContext';
import useMediaQuery from '../hooks/useMediaQuery';

const MotionContext = createContext({ scrollTo: () => {}, lenis: null });

/**
 * Smooth scroll with Lenis on desktop pointers, native scroll on touch
 * devices and in light mode. Lenis is driven by GSAP's ticker so
 * ScrollTrigger pinning and scrubbing stay perfectly in sync.
 */
export function MotionProvider({ children }) {
  const { light } = useLightMode();
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const lenisRef = useRef(null);

  useEffect(() => {
    if (light || !finePointer) return undefined;

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [light, finePointer]);

  const scrollTo = useCallback(
    (target, { immediate = false, offset = 0 } = {}) => {
      const el = typeof target === 'string' ? document.getElementById(target) : target;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el ?? target, { immediate: immediate || light, offset });
        return;
      }
      if (el && el.scrollIntoView) {
        el.scrollIntoView({ behavior: immediate || light ? 'auto' : 'smooth' });
      } else if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: immediate || light ? 'auto' : 'smooth' });
      }
    },
    [light]
  );

  const value = useMemo(() => ({ scrollTo, lenis: lenisRef }), [scrollTo]);
  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}

export function useMotion() {
  return useContext(MotionContext);
}
