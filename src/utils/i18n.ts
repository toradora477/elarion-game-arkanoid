// console.group('Console_log_DP0');

// console.log('isFleetIds', process.env.NODE_ENV, process.env);

// console.groupEnd();

// // Проверка ключей (только в dev)
// if (process.env.NODE_ENV !== 'production') {
//   const allKeys = new Set<string>();
//   Object.values(dictionaries).forEach((dict) => {
//     Object.keys(dict).forEach((k) => allKeys.add(k));
//   });

//   for (const [locale, dict] of Object.entries(dictionaries)) {
//     const missing = [...allKeys].filter((k) => !(k in dict));
//     if (missing.length) {
//       throw new Error(`В языке "${locale}" отсутствуют ключи: ${missing.join(', ')}`);
// console.error(`В языке "${locale}" отсутствуют ключи: ${missing.join(', ')}`);
//     }
//   }
// }

import { en, ru, uk } from '../locales';

export type Locale = 'en' | 'ru' | 'uk';
type Dictionary = Record<string, any>; // меняем на any, чтобы допускать вложенность

const dictionaries: Record<Locale, Dictionary> = { en, ru, uk };

let currentLang: Locale = (localStorage.getItem('lang') as Locale) || 'en';

const allKeys = new Set<string>();
Object.values(dictionaries).forEach((dict) => {
  Object.keys(dict).forEach((k) => allKeys.add(k));
});

for (const [locale, dict] of Object.entries(dictionaries)) {
  const missing = [...allKeys].filter((k) => !(k in dict));
  if (missing.length) {
    // throw new Error(`В языке "${locale}" отсутствуют ключи: ${missing.join(', ')}`);
    console.error(`В языке "${locale}" отсутствуют ключи: ${missing.join(', ')}`);
  }
}

const t = (key: string): string => {
  const parts = key.split('.');
  let value: any = dictionaries[currentLang];

  for (const part of parts) {
    if (value && typeof value === 'object' && part in value) {
      value = value[part];
    } else {
      return key; // ключ не найден — возвращаем как есть
    }
  }

  return typeof value === 'string' ? value : key;
};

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
