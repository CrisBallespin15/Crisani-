import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import Logo from '../ui/Logo.jsx';
import Icon from '../ui/Icon.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { SITE } from '../../data/site.js';
import { NAV_LINKS } from './Navbar.jsx';

// Footer: una invitación gigante a escribir que sube con el scroll, y abajo los links
export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const y = useTransform(scrollYProgress, [0, 1], [120, 0]);
  const letterSpacing = useTransform(scrollYProgress, [0, 1], ['0.05em', '-0.02em']);

  return (
    <footer className="footer" ref={ref}>
      <div className="container">
        <a className="footer__big" href={SITE.dmUrl} target="_blank" rel="noreferrer">
          <motion.span className="footer__big-text" style={{ y, letterSpacing }}>
            {t('footer.bigCta')}
          </motion.span>
          <span className="footer__big-sub">
            <Icon name="instagram" size={22} />
            {t('footer.bigCtaSub')}
          </span>
        </a>

        <div className="footer__inner">
          <div>
            <Logo size={28} />
            <p className="footer__tagline">{t('footer.tagline')}</p>
          </div>
          <nav className="footer__links" aria-label="Footer">
            {NAV_LINKS.map((link) => (
              <Link key={link.id} to={link.to}>
                {t(`nav.${link.id}`)}
              </Link>
            ))}
          </nav>
          <a className="footer__ig" href={SITE.instagramUrl} target="_blank" rel="noreferrer">
            <Icon name="instagram" size={20} /> @{SITE.instagram}
          </a>
        </div>
        <div className="footer__bottom">
          © {year} {SITE.name}. {t('footer.rights')}
        </div>
      </div>
    </footer>
  );
}
