import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { NAV } from '../../routes';
import Logo from '../ui/Logo';
import Button from '../ui/Button';
import LangSwitcher from './LangSwitcher';
import SoundToggle from './SoundToggle';
import LightModeToggle from './LightModeToggle';
import './Header.css';

export default function Header() {
  const { t, path } = useI18n();
  const location = useLocation();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const isHome = /^\/(pt|en|fr)\/?$/.test(location.pathname);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        // On the home page the header stays transparent over the signature opening.
        const threshold = isHome ? window.innerHeight * 1.2 : 40;
        setSolid(window.scrollY > threshold);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`header in ${solid || open ? 'is-solid' : ''}`}>
      <nav className={`header__nav wrap ${open ? 'is-open' : ''}`} aria-label="Principal">
        <Link to={path('')} className="header__brand" aria-label={`Africa Builds Tech, ${t('common.home')}`}>
          <Logo file="africa-builds-tech_dark.svg" alt="Africa Builds Tech" height={44} />
        </Link>

        <ul className="header__links" id="main-menu">
          {NAV.map((item) => (
            <li key={item.key}>
              <NavLink to={path(item.path)}>{t(`nav.${item.key}`)}</NavLink>
            </li>
          ))}
          <li className="header__mobile-only">
            <LightModeToggle />
          </li>
          <li className="header__mobile-only">
            <LangSwitcher />
          </li>
        </ul>

        <SoundToggle />
        <div className="header__lang">
          <LangSwitcher />
        </div>
        <Button whatsapp="quote" variant="primary" className="btn--small header__cta" track="header_quote">
          {t('common.quote')}
        </Button>
        <button
          type="button"
          className="header__burger"
          aria-label={open ? t('common.closeMenu') : t('common.menu')}
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" />
        </button>
      </nav>
    </header>
  );
}
