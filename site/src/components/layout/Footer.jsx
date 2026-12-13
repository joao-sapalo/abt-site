import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { WHATSAPP_DISPLAY, whatsappLink } from '../../lib/whatsapp';
import Logo from '../ui/Logo';
import './Footer.css';

const SOCIAL = [
  { label: 'Instagram', href: 'https://www.instagram.com/africabuildstech/' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@africa.builds.tech' },
  { label: 'YouTube', href: 'https://youtube.com/@Africa.buildstech' },
];

export default function Footer() {
  const { t, path } = useI18n();
  return (
    <footer className="footer in">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <Logo file="africa-builds-tech_dark.svg" alt="Africa Builds Tech" height={44} />
            <p className="footer__sig">{t('footer.signature')}</p>
          </div>
          <div>
            <h2 className="footer__heading">{t('footer.studio')}</h2>
            <ul>
              <li><Link to={path('studio')}>{t('footer.studioLinks.offers')}</Link></li>
              <li><Link to={path('studio/portfolio')}>{t('footer.studioLinks.portfolio')}</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="footer__heading">{t('footer.foundation')}</h2>
            <ul>
              <li><Link to={path('foundation/academy')}>Academy</Link></li>
              <li><Link to={path('foundation/accelerator')}>Accelerator</Link></li>
              <li><Link to={path('foundation/desafios')}>Desafios</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="footer__heading">{t('footer.contact')}</h2>
            <ul>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  WhatsApp {WHATSAPP_DISPLAY}
                </a>
              </li>
              {SOCIAL.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer__legal">
          <span>{t('footer.copyright')}</span>
          <span className="footer__legal-links">
            <Link to={path('privacidade')}>{t('footer.privacy')}</Link>
            <Link to={path('termos')}>{t('footer.terms')}</Link>
            <Link to={path('aviso-legal')}>{t('footer.legal')}</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
