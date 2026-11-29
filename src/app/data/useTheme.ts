import { useState, useEffect } from 'react';
import { getTheme, type Theme } from './theme';

export function useTheme(): Theme {
  const [theme, setThemeState] = useState<Theme>(getTheme);

  useEffect(() => {
    const handler = () => setThemeState(getTheme());
    window.addEventListener('jomi-theme-change', handler);
    return () => window.removeEventListener('jomi-theme-change', handler);
  }, []);

  return theme;
}
