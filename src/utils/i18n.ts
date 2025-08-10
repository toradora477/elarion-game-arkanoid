import { en, ru, uk } from '../locales';

export type Locale = 'en' | 'ru' | 'uk';
type Dictionary = Record<string, any>;

const dictionaries: Record<Locale, Dictionary> = { en, ru, uk };

let currentLang: Locale = (localStorage.getItem('lang') as Locale) || 'en';

const allKeys = new Set<string>();

function collectKeys(obj: Record<string, any>, prefix = ''): string[] {
  let keys: string[] = [];

  for (const key in obj) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (obj[key] !== null && typeof obj[key] === 'object') {
      keys = keys.concat(collectKeys(obj[key], path));
    } else {
      keys.push(path);
    }
  }

  return keys;
}

// Собираем все ключи из всех языков
Object.values(dictionaries).forEach((dict) => {
  collectKeys(dict).forEach((k) => allKeys.add(k));
});

// Проверяем для каждого языка, есть ли все ключи
for (const [locale, dict] of Object.entries(dictionaries)) {
  const dictKeys = new Set(collectKeys(dict));
  const missing = [...allKeys].filter((k) => !dictKeys.has(k));

  if (missing.length) {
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
