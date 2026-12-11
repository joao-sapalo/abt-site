import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { useLightMode } from './LightModeContext';
import { UNIVERSE_COLORS } from '../routes';
import '../components/layout/Curtain.css';

const CurtainContext = createContext({ play: (u, l, cb) => cb && cb() });

/**
 * Transition curtain: a panel in the universe colour covers the screen
 * for ~0.5s while we jump (scroll or route). Disabled in light mode.
 */
export function CurtainProvider({ children }) {
  const { light } = useLightMode();
  const [state, setState] = useState({ phase: 'idle', color: UNIVERSE_COLORS.home, label: '' });
  const timers = useRef([]);

  const play = useCallback(
    (universe, label, midpoint) => {
      if (light) {
        if (midpoint) midpoint();
        return;
      }
      timers.current.forEach(clearTimeout);
      setState({ phase: 'in', color: UNIVERSE_COLORS[universe] || UNIVERSE_COLORS.home, label });
      timers.current = [
        setTimeout(() => {
          if (midpoint) midpoint();
          setState((s) => ({ ...s, phase: 'out' }));
        }, 520),
        setTimeout(() => setState((s) => ({ ...s, phase: 'idle' })), 1100),
      ];
    },
    [light]
  );

  const value = useMemo(() => ({ play }), [play]);

  return (
    <CurtainContext.Provider value={value}>
      {children}
      <div className={`curtain curtain--${state.phase}`} style={{ background: state.color }} aria-hidden="true">
        <span>{state.label}</span>
      </div>
    </CurtainContext.Provider>
  );
}

export function useCurtain() {
  return useContext(CurtainContext);
}
