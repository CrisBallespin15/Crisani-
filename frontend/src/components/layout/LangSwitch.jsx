import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Flag from '../ui/Flag.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';

const LANGS = [
  { code: 'es', name: 'Español' },
  { code: 'en', name: 'English' },
];

// Botón de idioma: muestra la bandera y el idioma actual, y al tocarlo despliega las opciones
export default function LangSwitch() {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = LANGS.find((x) => x.code === lang) || LANGS[0];

  // Cierra el menú si se toca afuera o se aprieta Escape
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const choose = (code) => {
    setLang(code);
    setOpen(false);
  };

  return (
    <div className="lang" ref={ref}>
      <button
        type="button"
        className="lang__btn"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Idioma: ${current.name}`}
      >
        <Flag code={current.code} />
        <span className="lang__name">{current.name}</span>
        <svg className={`lang__chev ${open ? 'is-open' : ''}`} width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 9l6 6l6-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            className="lang__menu"
            role="listbox"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            {LANGS.map((x) => (
              <li key={x.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={x.code === lang}
                  className={`lang__opt ${x.code === lang ? 'is-active' : ''}`}
                  onClick={() => choose(x.code)}
                >
                  <Flag code={x.code} />
                  <span>{x.name}</span>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
