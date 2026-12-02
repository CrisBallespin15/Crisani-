import { Link } from 'react-router-dom';
import Icon from '../components/ui/Icon.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { SITE } from '../data/site.js';

// Bloque de cierre de cada página: invita a escribir
export default function CtaBand() {
  const { t } = useLanguage();

  return (
    <section className="cta">
      <div className="container cta__inner">
        <div>
          <h2 className="cta__title">{t('cta.title')}</h2>
          <p className="cta__text">{t('cta.text')}</p>
        </div>
        <div className="cta__actions">
          <a className="btn btn--blue" href={SITE.dmUrl} target="_blank" rel="noreferrer">
            <Icon name="instagram" size={20} />
            {t('contact.dm')}
          </a>
          <Link className="btn btn--ghost" to="/contacto">
            {t('cta.contact')}
          </Link>
        </div>
      </div>
    </section>
  );
}
