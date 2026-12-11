import { useI18n } from '../i18n/I18nContext';
import useSeo from '../hooks/useSeo';
import Button from '../components/ui/Button';
import SonaGrid from '../components/ui/SonaGrid';
import './NotFound.css';

const COPY = {
  pt: { title: 'Esta página não existe.', text: 'O endereço pode ter mudado. Volte ao início e escolha um universo.', cta: 'Voltar ao início' },
  en: { title: 'This page does not exist.', text: 'The address may have changed. Go back home and choose a universe.', cta: 'Back to home' },
  fr: { title: 'Cette page n’existe pas.', text: 'L’adresse a peut-être changé. Revenez à l’accueil et choisissez un univers.', cta: 'Retour à l’accueil' },
};

export default function NotFound() {
  const { lang, path } = useI18n();
  const c = COPY[lang] || COPY.pt;
  useSeo({ title: '404' });
  return (
    <section className="notfound in">
      <SonaGrid className="sona--clear-center" />
      <div className="wrap notfound__inner">
        <span className="notfound__code">404</span>
        <h1>{c.title}</h1>
        <p className="lead">{c.text}</p>
        <Button to={path('')} arrow>
          {c.cta}
        </Button>
      </div>
    </section>
  );
}
