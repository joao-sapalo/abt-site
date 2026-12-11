import { Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import { I18nProvider } from './i18n/I18nContext';
import { DEFAULT_LANG, LANGS, isLang } from './i18n/config';
import { LightModeProvider } from './context/LightModeContext';
import { MotionProvider } from './context/MotionContext';
import { CurtainProvider } from './context/CurtainContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { ROUTES } from './routes';
import { PAGES } from './pages';

/** Detect the visitor's preferred language for the bare "/" entry. */
function preferredLang() {
  const nav = (navigator.languages || [navigator.language || DEFAULT_LANG]).map((l) => String(l).slice(0, 2));
  return nav.find((l) => LANGS.includes(l)) || DEFAULT_LANG;
}

function LangRoot() {
  const { lang } = useParams();
  if (!isLang(lang)) return <Navigate to={`/${DEFAULT_LANG}`} replace />;
  return (
    <I18nProvider lang={lang}>
      <Layout />
    </I18nProvider>
  );
}

function Fallback() {
  return <div className="page-loading" aria-busy="true" />;
}

export default function App() {
  return (
    <LightModeProvider>
      <MotionProvider>
        <CurtainProvider>
          <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <Suspense fallback={<Fallback />}>
              <Routes>
                <Route path="/" element={<Navigate to={`/${preferredLang()}`} replace />} />
                <Route path=":lang" element={<LangRoot />}>
                  <Route index element={<Home />} />
                  {ROUTES.filter((r) => r.path && PAGES[r.page]).map((r) => {
                    const Page = PAGES[r.page];
                    return <Route key={r.path} path={r.path} element={<Page />} />;
                  })}
                  <Route path="concurso" element={<Navigate to="../evento/2026#jovens-talentos" replace />} />
                  <Route path="formacao" element={<Navigate to="../foundation/academy" replace />} />
                  <Route path="imprensa" element={<Navigate to="../sobre/imprensa" replace />} />
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
            </Suspense>
          </BrowserRouter>
        </CurtainProvider>
      </MotionProvider>
    </LightModeProvider>
  );
}

