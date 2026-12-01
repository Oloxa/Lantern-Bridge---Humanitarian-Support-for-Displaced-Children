import type { AccessibilityPreferences, Lang } from '../types/ngo';

const LANG_KEY = 'lantern_bridge_lang';
const A11Y_KEY = 'lantern_bridge_a11y';

export const DEFAULT_A11Y_PREFS: AccessibilityPreferences = {
  textSize: 'normal',
  highContrast: false,
  readableFont: false,
  reduceMotion: false,
};

export function loadSavedLang(): Lang {
  try {
    const raw = window.localStorage.getItem(LANG_KEY);
    if (raw === 'en' || raw === 'cs' || raw === 'he') {
      return raw;
    }
  } catch {
    // Storage unavailable (sandboxed iframe or privacy mode)
  }
  return 'en';
}

export function saveLang(lang: Lang): void {
  try {
    window.localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Ignore storage failures safely
  }
}

export function loadA11yPrefs(): AccessibilityPreferences {
  try {
    const raw = window.localStorage.getItem(A11Y_KEY);
    if (!raw) return DEFAULT_A11Y_PREFS;
    const parsed = JSON.parse(raw) as Partial<AccessibilityPreferences>;
    return {
      textSize:
        parsed.textSize === 'large' || parsed.textSize === 'xlarge' ? parsed.textSize : 'normal',
      highContrast: Boolean(parsed.highContrast),
      readableFont: Boolean(parsed.readableFont),
      reduceMotion: Boolean(parsed.reduceMotion),
    };
  } catch {
    return DEFAULT_A11Y_PREFS;
  }
}

export function saveA11yPrefs(prefs: AccessibilityPreferences): void {
  try {
    window.localStorage.setItem(A11Y_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage failures safely
  }
}
