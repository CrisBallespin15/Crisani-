import { Link } from 'react-router-dom';
import Reveal from '../components/ui/Reveal.jsx';
import Icon from '../components/ui/Icon.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { SITE } from '../data/site.js';

// Bloque de cierre: invita a escribir por DM o ir a la página de contacto
export default function CtaBand() {
  const { t } = useLanguage();

  return (
    <section className="section">
      <div className="container">
        <Reveal className="cta-band">
          <div>
            <h2>{t('home.ctaTitle')}</h2>
            <p>{t('home.ctaText')}</p>
          </div>
          <div className="cta-band__actions">
            <a className="btn btn--light btn--lg" href={SITE.dmUrl} target="_blank" rel="noreferrer">
              <Icon name="instagram" size={20} /> {t('contact.dm')}
            </a>
            <Link className="btn btn--outline-light btn--lg" to="/contacto">
              {t('home.ctaContact')}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
