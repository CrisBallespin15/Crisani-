import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from 'framer-motion';
import Magnetic from '../fx/Magnetic.jsx';

import Logo from '../ui/Logo.jsx';
import Icon from '../ui/Icon.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { SITE } from '../../data/site.js';

export const NAV_LINKS = [
  { id: 'services', to: '/servicios' },
  { id: 'projects', to: '/proyectos' },
  { id: 'process', to: '/como-trabajamos' },
  { id: 'about', to: '/nosotros' },
  { id: 'contact', to: '/contacto' },
];

const linkClass = ({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`;

export default function Navbar() {
  const { t, lang, toggleLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { token } = useAuth(); // si hay sesión iniciada, mostramos el acceso al panel
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { scrollY } = useScroll();

  // Se esconde al bajar y vuelve a aparecer al subir
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 10);
    setHidden(y > prev && y > 200);
  });

  // Cierra el menú del celu al cambiar de página
  useEffect(() => setOpen(false), [pathname]);

  return (
    <motion.header
      className={`navbar ${scrolled || open ? 'navbar--scrolled' : ''}`}
      animate={{ y: hidden && !open ? '-100%' : '0%' }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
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
          {token && (
            <Link to="/admin" className="panel-pill" aria-label="Ir al panel de administración">
              <Icon name="lock" size={16} />
              <span>Panel</span>
            </Link>
          )}
          <button className="icon-btn" onClick={toggleLang} aria-label="Cambiar idioma">
            <span className="lang-pill">{lang === 'es' ? 'EN' : 'ES'}</span>
          </button>
          <button
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t('theme.toLight') : t('theme.toDark')}
          >
            <span key={theme} className="theme-icon">
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={20} />
            </span>
          </button>
          <Magnetic className="navbar__cta">
            <a className="btn btn--primary btn--sm btn--fill" href={SITE.dmUrl} target="_blank" rel="noreferrer">
              <span>{t('nav.cta')}</span>
            </a>
          </Magnetic>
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
            {token && (
              <Link to="/admin" className="navbar__link">
                Panel de administración
              </Link>
            )}
            <a className="btn btn--primary" href={SITE.dmUrl} target="_blank" rel="noreferrer">
              {t('nav.cta')}
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
