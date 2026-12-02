import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

import Logo from '../ui/Logo.jsx';
import Icon from '../ui/Icon.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';
import { SITE } from '../../data/site.js';

export const NAV_LINKS = [
  { id: 'services', to: '/servicios' },
  { id: 'projects', to: '/proyectos' },
  { id: 'process', to: '/como-trabajamos' },
  { id: 'about', to: '/nosotros' },
  { id: 'blog', to: '/blog' },
  { id: 'contact', to: '/contacto' },
];

const linkClass = ({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`;

export default function Navbar() {
  const { t, lang, toggleLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Cierra el menú del celu al cambiar de página
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`navbar ${scrolled || open ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" aria-label="Crisani Software">
          <Logo size={30} />
        </Link>

        <nav className="navbar__links" aria-label="Principal">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.id} to={link.to} className={linkClass}>
              {t(`nav.${link.id}`)}
            </NavLink>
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {NAV_LINKS.map((link) => (
              <NavLink key={link.id} to={link.to} className={linkClass}>
                {t(`nav.${link.id}`)}
              </NavLink>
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
