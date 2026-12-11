import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import SkipLink from './SkipLink';
import ScrollProgress from './ScrollProgress';
import CookieBanner from './CookieBanner';
import { useMotion } from '../../context/MotionContext';
import { trackPage } from '../../lib/analytics';
import { ScrollTrigger } from '../../lib/gsap';

export default function Layout() {
  const { pathname, hash } = useLocation();
  const { scrollTo } = useMotion();

  useEffect(() => {
    trackPage(pathname);
    if (hash) {
      // Wait for the lazy page to render before jumping to the anchor.
      const id = decodeURIComponent(hash.slice(1));
      const timer = setTimeout(() => scrollTo(id, { immediate: true }), 80);
      return () => clearTimeout(timer);
    }
    scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
    const timer = setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => clearTimeout(timer);
  }, [pathname, hash, scrollTo]);

  return (
    <>
      <SkipLink />
      <ScrollProgress />
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <CookieBanner />
    </>
  );
}
