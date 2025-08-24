import { en, ru, uk } from '../locales';

export type Locale = 'en' | 'ru' | 'uk';
type Dictionary = Record<string, any>;

const dictionaries: Record<Locale, Dictionary> = { en, ru, uk };

class Translator {
  private dictionaries: Record<Locale, Dictionary>;
  private currentLang: Locale;
  private allKeys: Set<string>;

  constructor(dictionaries: Record<Locale, Dictionary>, defaultLang?: Locale) {
    this.dictionaries = dictionaries;
    this.currentLang = (localStorage.getItem('lang') as Locale) || defaultLang || 'en';
    this.allKeys = new Set();

    this.collectAllKeys();
    this.checkMissingKeys();
  }

  private collectKeys(obj: Dictionary, prefix = ''): string[] {
    let keys: string[] = [];

    for (const key in obj) {
      const path = prefix ? `${prefix}.${key}` : key;
      if (obj[key] !== null && typeof obj[key] === 'object') {
        keys = keys.concat(this.collectKeys(obj[key], path));
      } else {
        keys.push(path);
      }
    }

    return keys;
  }

  private collectAllKeys() {
    Object.values(this.dictionaries).forEach((dict) => {
      this.collectKeys(dict).forEach((k) => this.allKeys.add(k));
    });
  }

  private checkMissingKeys() {
    for (const [locale, dict] of Object.entries(this.dictionaries)) {
      const dictKeys = new Set(this.collectKeys(dict));
      const missing = [...this.allKeys].filter((k) => !dictKeys.has(k));
      if (missing.length) {
        console.error(`В языке "${locale}" отсутствуют ключи: ${missing.join(', ')}`);
      }
    }
  }

  public t(key: string): string {
    const parts = key.split('.');
    let value: any = this.dictionaries[this.currentLang];

    for (const part of parts) {
      if (value && typeof value === 'object' && part in value) {
        value = value[part];
      } else {
        console.error(`Отсутствует ключ: ${key}`);
        return key;
      }
    }

    const isValueString = typeof value === 'string';
    if (isValueString) {
      return value;
    }

    console.error(`Отсутствует ключ: ${key}`);
    return key;
  }

  public setLanguage(lang: Locale) {
    if (this.dictionaries[lang]) {
      this.currentLang = lang;
      localStorage.setItem('lang', lang);
    }
  }

  public getLanguage(): Locale {
    return this.currentLang;
  }

  public get availableLocales(): Locale[] {
    return Object.keys(this.dictionaries) as Locale[];
  }
}

const translator = new Translator(dictionaries);

const t = (key: string): string => translator.t(key);

t.setLanguage = (lang: Locale) => translator.setLanguage(lang);
t.getLanguage = () => translator.getLanguage();
t.currentLocale = translator.getLanguage();
t.availableLocales = translator.availableLocales;

export default t;
