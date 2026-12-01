import type { Lang } from '../types/ngo';
import type { TranslationBundle } from './types';
import { en } from './en';
import { cs } from './cs';
import { he } from './he';

export const TRANSLATIONS: Record<Lang, TranslationBundle> = {
  en,
  cs,
  he,
};

export function getTranslations(lang: Lang): TranslationBundle {
  return TRANSLATIONS[lang];
}
