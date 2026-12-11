import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'abt-leve';

function systemPrefersLight() {
  if (typeof window === 'undefined') return false;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = !!(navigator.connection && navigator.connection.saveData);
  return reduce || saveData;
}

function readStored() {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    if (v === '1') return true;
    if (v === '0') return false;
  } catch (e) {
    /* storage unavailable: private mode, blocked cookies */
  }
  return null;
}

/**
 * "Modo dados leves": no video, no smooth scroll, no animation, full text.
 * Turned on automatically with Save-Data or prefers-reduced-motion,
 * and manually from the hero / menu checkbox (persisted in localStorage).
 */
const LightModeContext = createContext({ light: false, forced: false, setLight: () => {} });

export function LightModeProvider({ children }) {
  const forced = systemPrefersLight();
  const [userChoice, setUserChoice] = useState(() => readStored());
  const light = forced || userChoice === true;

  useEffect(() => {
    document.documentElement.classList.toggle('leve', light);
  }, [light]);

  const setLight = useCallback((value) => {
    setUserChoice(value);
    try {
      window.localStorage.setItem(STORAGE_KEY, value ? '1' : '0');
    } catch (e) {
      /* ignore */
    }
  }, []);

  const value = useMemo(() => ({ light, forced, setLight }), [light, forced, setLight]);
  return <LightModeContext.Provider value={value}>{children}</LightModeContext.Provider>;
}

export function useLightMode() {
  return useContext(LightModeContext);
}
