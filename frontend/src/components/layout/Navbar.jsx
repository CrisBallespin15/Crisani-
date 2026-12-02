import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';

import Logo from '../ui/Logo.jsx';
import Icon from '../ui/Icon.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';
import { SITE } from '../../data/site.js';

const LINKS = [
  { id: 'services', to: '/#servicios' },
  { id: 'projects', to: '/#proyectos' },
  { id: 'process', to: '/#proceso' },
  { id: 'about', to: '/#nosotros' },
  { id: 'blog', to: '/blog' },
  { id: 'contact', to: '/#contacto' },
];

export default function Navbar() {
  const { t, lang, toggleLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  // Barra de progreso de scroll arriba de todo
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll suave hasta la sección del #ancla
  useEffect(() => {
    setOpen(false);
    if (hash) {
      const el = document.querySelector(hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 50);
    }
  }, [pathname, hash]);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <motion.div className="navbar__progress" style={{ scaleX: progress }} />
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" aria-label="Crisani Software">
          <Logo size={30} />
        </Link>

        <nav className="navbar__links" aria-label="Principal">
          {LINKS.map((link) => (
            <Link key={link.id} to={link.to} className="navbar__link">
              {t(`nav.${link.id}`)}
            </Link>
          ))}
        </nav>

        <div className="navbar__actions">
          <button className="icon-btn" onClick={toggleLang} aria-label="Cambiar idioma">
            <span className="lang-pill">{lang === 'es' ? 'EN' : 'ES'}</span>
          </button>
          <button
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t('theme.toLight') : t('theme.toDark')}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={20} />
          </button>
          <a className="btn btn--primary btn--sm navbar__cta" href={SITE.dmUrl} target="_blank" rel="noreferrer">
            {t('nav.cta')}
          </a>
          <button className="icon-btn navbar__burger" onClick={() => setOpen((o) => !o)} aria-label="Menú">
            <Icon name={open ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {LINKS.map((link, i) => (
              <motion.div
                key={link.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link to={link.to} className="mobile-menu__link" onClick={() => setOpen(false)}>
                  {t(`nav.${link.id}`)}
                </Link>
              </motion.div>
            ))}
            <a className="btn btn--primary" href={SITE.dmUrl} target="_blank" rel="noreferrer">
              {t('nav.cta')}
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
