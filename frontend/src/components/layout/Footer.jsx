import { Link } from 'react-router-dom';
import Logo from '../ui/Logo.jsx';
import Icon from '../ui/Icon.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { SITE } from '../../data/site.js';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <Logo size={28} />
          <p className="footer__tagline">{t('footer.tagline')}</p>
        </div>
        <div className="footer__links">
          <Link to="/#servicios">{t('nav.services')}</Link>
          <Link to="/#proyectos">{t('nav.projects')}</Link>
          <Link to="/#nosotros">{t('nav.about')}</Link>
          <Link to="/blog">{t('nav.blog')}</Link>
        </div>
        <a className="footer__ig" href={SITE.instagramUrl} target="_blank" rel="noreferrer">
          <Icon name="instagram" size={20} /> @{SITE.instagram}
        </a>
      </div>
      <div className="container footer__bottom">
        © {year} {SITE.name}. {t('footer.rights')}
      </div>
    </footer>
  );
}
