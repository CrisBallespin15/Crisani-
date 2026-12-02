import { Link } from 'react-router-dom';
import Logo from '../ui/Logo.jsx';
import Icon from '../ui/Icon.jsx';
import Magnetic from '../fx/Magnetic.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { SITE } from '../../data/site.js';
import { NAV_LINKS } from './Navbar.jsx';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  // Vuelve al principio de la página (sin animación si el usuario pidió menos movimiento)
  const backToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        {/* Invitación a escribir */}
        <div className="footer__cta">
          <div>
            <p className="footer__cta-title">{t('footer.bigCta')}</p>
            <p className="footer__cta-text">{t('footer.bigCtaSub')}</p>
          </div>
          <Magnetic>
            <a className="btn btn--primary btn--fill" href={SITE.dmUrl} target="_blank" rel="noreferrer">
              <Icon name="instagram" size={20} />
              <span>{t('contact.dm')}</span>
            </a>
          </Magnetic>
        </div>

        {/* Columnas */}
        <div className="footer__grid">
          <div>
            <Logo size={28} />
            <p className="footer__tagline">{t('footer.tagline')}</p>
          </div>

          <nav aria-label={t('footer.pages')}>
            <p className="footer__heading">{t('footer.pages')}</p>
            <ul className="footer__list">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <Link to={link.to}>{t(`nav.${link.id}`)}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="footer__heading">{t('footer.follow')}</p>
            <ul className="footer__list">
              <li>
                <a href={SITE.instagramUrl} target="_blank" rel="noreferrer">
                  <Icon name="instagram" size={18} /> @{SITE.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {year} {SITE.name}. {t('footer.rights')}
          </span>
          <span className="footer__meta">
            Tucumán, Argentina
            <Link to="/privacidad" className="footer__team">
              {t('footer.privacy')}
            </Link>
            <Link to="/terminos" className="footer__team">
              {t('footer.terms')}
            </Link>
            <Link to="/admin" className="footer__team">
              {t('footer.team')}
            </Link>
          </span>
          <button type="button" className="footer__top" onClick={backToTop}>
            {t('footer.backToTop')}
            <Icon name="arrowUp" size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
