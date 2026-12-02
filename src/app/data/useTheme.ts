import { useState, useEffect } from 'react';
import { getTheme, applyThemeCSSVars, type Theme } from './theme';

// Initialize CSS vars on first load
applyThemeCSSVars(getTheme());

export function useTheme(): Theme {
  const [theme, setTheme] = useState<Theme>(getTheme);
  useEffect(() => {
    const handler = () => {
      const t = getTheme();
      applyThemeCSSVars(t);
      setTheme(t);
    };
    window.addEventListener('jomi-theme-change', handler);
    return () => window.removeEventListener('jomi-theme-change', handler);
  }, []);
  return theme;
}
