import { en, ru, uk } from '../locales';

export type Locale = 'en' | 'ru' | 'uk';
type Dictionary = Record<string, string>;

const dictionaries: Record<Locale, Dictionary> = { en, ru, uk };

console.group('Console_log_DP0');

console.log('isFleetIds', process.env.NODE_ENV, process.env);

console.groupEnd();

// Проверка ключей (только в dev)
if (process.env.NODE_ENV !== 'production') {
  const allKeys = new Set<string>();
  Object.values(dictionaries).forEach((dict) => {
    Object.keys(dict).forEach((k) => allKeys.add(k));
  });

  for (const [locale, dict] of Object.entries(dictionaries)) {
    const missing = [...allKeys].filter((k) => !(k in dict));
    if (missing.length) {
      throw new Error(`В языке "${locale}" отсутствуют ключи: ${missing.join(', ')}`);
    }
  }
}

// Определяем стартовый язык
let currentLang: Locale = (localStorage.getItem('lang') as Locale) || 'en';

// Основная функция перевода
function t(key: string): string {
  return dictionaries[currentLang][key] || key;
}

// Методы
t.setLanguage = (lang: Locale) => {
  if (dictionaries[lang]) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    t.currentLocale = lang;
  }
};

t.getLanguage = (): Locale => currentLang;

// Свойства
t.currentLocale = currentLang;
t.availableLocales = Object.keys(dictionaries) as Locale[];

export default t;
