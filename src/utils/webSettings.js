const SETTINGS_KEY = 'algoquest_web_settings_v1';

export const DEFAULT_WEB_SETTINGS = {
  themeMode: 'dark', // 'dark' | 'light' | 'system'
  syntaxScheme: 'Neon Synth', // 'Neon Synth' | 'Dracula Dusk' | 'Cyber Solarized'
  editorFont: 'JetBrains Mono', // 'JetBrains Mono' | 'Fira Code' | 'Roboto Mono'
  defaultLanguage: 'Kotlin', // 'Kotlin' | 'Python' | 'Java'
  defaultSpeedIdx: 1, // 0: 0.5x, 1: 1x, 2: 1.5x, 3: 2x
  achievementToasts: true,
  quizToasts: true,
  reduceAnimations: false,
  highContrast: false,
};

export function getWebSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_WEB_SETTINGS };
    return { ...DEFAULT_WEB_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_WEB_SETTINGS };
  }
}

export function saveWebSettings(partial) {
  const next = { ...getWebSettings(), ...partial };
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
  applyWebSettings(next);
  return next;
}

export function applyWebSettings(settings = getWebSettings()) {
  const root = document.documentElement;
  let effectiveTheme = settings.themeMode || localStorage.getItem('algoquest_theme_mode') || 'dark';
  if (effectiveTheme === 'system' && typeof window !== 'undefined' && window.matchMedia) {
    effectiveTheme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  root.setAttribute('data-theme', effectiveTheme);
  localStorage.setItem('algoquest_theme_mode', effectiveTheme);

  if (settings.reduceAnimations) {
    root.setAttribute('data-reduce-motion', 'true');
  } else {
    root.removeAttribute('data-reduce-motion');
  }

  if (settings.highContrast) {
    root.setAttribute('data-high-contrast', 'true');
  } else {
    root.removeAttribute('data-high-contrast');
  }
}
