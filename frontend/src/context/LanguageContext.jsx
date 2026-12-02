import { createContext, useContext, useEffect, useState } from 'react';
import es from '../i18n/es.js';
import en from '../i18n/en.js';

const dictionaries = { es, en };
const LanguageContext = createContext(null);

function getInitialLang() {
  try {
    const saved = localStorage.getItem('crisani-lang');
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    /* nada */
  }
  return 'es';
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('crisani-lang', lang);
    } catch {
      /* nada */
    }
  }, [lang]);

  // t('hero.title') → busca el texto en el diccionario del idioma actual
  const t = (key) => {
    const value = key.split('.').reduce((obj, part) => obj?.[part], dictionaries[lang]);
    return value ?? key;
  };

  // l({ es: 'Hola', en: 'Hi' }) → elige el texto del idioma actual (para datos de la API)
  const l = (field) => {
    if (!field || typeof field === 'string') return field || '';
    return field[lang] || field.es || '';
  };

  const toggleLang = () => setLang((x) => (x === 'es' ? 'en' : 'es'));

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t, l }}>{children}</LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
