import { en, ru, uk } from '../locales';

export type Locale = 'en' | 'ru' | 'uk';
type Dictionary = Record<string, string>;

const dictionaries: Record<Locale, Dictionary> = { en, ru, uk };

let currentLang: Locale = (localStorage.getItem('lang') as Locale) || 'en';

export function setLanguage(lang: Locale) {
  if (dictionaries[lang]) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
  }
}

export function getLanguage(): Locale {
  return currentLang;
}

export function t(key: string): string {
  return dictionaries[currentLang][key] || key;
}
