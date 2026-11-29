export type ThemeId = 'blue' | 'orange' | 'cyan' | 'pink';

export interface Theme {
  id: ThemeId;
  name: string;
  season: string;
  emoji: string;
  // Sidebar
  sidebarFrom: string;
  sidebarTo: string;
  // Accents
  primary: string;
  primaryLight: string;
  // Logo circle colors (top, left, bottom, right) — exact from your HTML files
  c1: string; c2: string; c3: string; c4: string;
  // Page backgrounds
  pageBg: string;
  cardBg: string;
  cardBorder: string;
  // Nav
  navActive: string;
  // Header gradient for cards
  headerFrom: string;
  headerTo: string;
  // Text
  textPrimary: string;
  textSecondary: string;
}

export const THEMES: Record<ThemeId, Theme> = {
  // Классическая — оригинальные цвета логотипа JOMI
  blue: {
    id: 'blue', name: 'Классический', season: 'Лето', emoji: '☀️',
    sidebarFrom: '#0A0A2E', sidebarTo: '#0F2FA8',
    primary: '#1E4FD8', primaryLight: '#6B84E8',
    c1: '#4F6FFF', c2: '#004BAD', c3: '#1A00A8', c4: '#38B6FF',
    pageBg: '#f0f4ff', cardBg: '#ffffff', cardBorder: '#e0e7ff',
    navActive: 'rgba(255,255,255,0.18)',
    headerFrom: '#1A1A7E', headerTo: '#1E4FD8',
    textPrimary: '#1a1a3e', textSecondary: '#64748b',
  },
  // Осенняя — точно из JOMI___Оранжевый.html
  orange: {
    id: 'orange', name: 'Осенняя', season: 'Осень', emoji: '🍂',
    sidebarFrom: '#2a0a00', sidebarTo: '#8a2500',
    primary: '#FF5A5A', primaryLight: '#FFA51F',
    c1: '#FFA51F', c2: '#FF5A5A', c3: '#FF3131', c4: '#FF8F4C',
    pageBg: '#fff8f0', cardBg: '#fffaf5', cardBorder: '#ffe0c0',
    navActive: 'rgba(255,165,31,0.25)',
    headerFrom: '#8a2500', headerTo: '#FF5A5A',
    textPrimary: '#2a0a00', textSecondary: '#7a4020',
  },
  // Зимняя — точно из JOMI___Синий.html (голубые)
  cyan: {
    id: 'cyan', name: 'Зимняя', season: 'Зима', emoji: '❄️',
    sidebarFrom: '#001a3e', sidebarTo: '#003a8e',
    primary: '#2080FF', primaryLight: '#38BDF8',
    c1: '#38BDF8', c2: '#2080FF', c3: '#2050FF', c4: '#60A5FA',
    pageBg: '#f0faff', cardBg: '#f8fdff', cardBorder: '#bae6fd',
    navActive: 'rgba(56,189,248,0.22)',
    headerFrom: '#001a3e', headerTo: '#2080FF',
    textPrimary: '#001a3e', textSecondary: '#1e5080',
  },
  // Весенняя — точно из JOMI___Розово-зелёный.html
  pink: {
    id: 'pink', name: 'Весенняя', season: 'Весна', emoji: '🌸',
    sidebarFrom: '#0a1a00', sidebarTo: '#2d5a00',
    primary: '#4CA726', primaryLight: '#98E27A',
    c1: '#FFC4EA', c2: '#FFADAD', c3: '#4CA726', c4: '#98E27A',
    pageBg: '#f5fff0', cardBg: '#f9fff5', cardBorder: '#c8f0c0',
    navActive: 'rgba(76,167,38,0.25)',
    headerFrom: '#1a3a00', headerTo: '#4CA726',
    textPrimary: '#0a1a00', textSecondary: '#2d5a00',
  },
};

const KEY = 'jomi_theme';
export const getTheme = (): Theme => {
  const id = (localStorage.getItem(KEY) as ThemeId) || 'blue';
  return THEMES[id] || THEMES.blue;
};
export const setTheme = (id: ThemeId) => {
  localStorage.setItem(KEY, id);
  // Dispatch event so all components update
  window.dispatchEvent(new CustomEvent('jomi-theme-change', { detail: THEMES[id] }));
};
