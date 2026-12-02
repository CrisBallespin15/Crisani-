import { Link } from 'react-router-dom';
import Logo from '../ui/Logo.jsx';
import Icon from '../ui/Icon.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { SITE } from '../../data/site.js';
import { NAV_LINKS } from './Navbar.jsx';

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
          {NAV_LINKS.map((link) => (
            <Link key={link.id} to={link.to}>
              {t(`nav.${link.id}`)}
            </Link>
          ))}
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
