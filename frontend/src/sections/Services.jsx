import { Link } from 'react-router-dom';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Icon from '../components/ui/Icon.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useContent } from '../hooks/useContent.js';
import { services as defaultServices } from '../data/defaultContent.js';

// limit: cuántos mostrar (en el inicio se muestra un adelanto)
// showMore: muestra el link "Ver todos los servicios"
export default function Services({ limit, showMore = false, alt = false }) {
  const { t, l } = useLanguage();
  const { data } = useContent('/services', defaultServices);
  const services = limit ? data.slice(0, limit) : data;

  return (
    <section className={`section ${alt ? 'section--alt' : ''}`}>
      <div className="container">
        <SectionHeader kicker={t('services.kicker')} title={t('services.title')} subtitle={t('services.subtitle')} />

        <div className={`services-grid ${limit ? 'services-grid--preview' : ''}`}>
          {services.map((service, i) => (
            <Reveal key={service._id || i} delay={i * 0.05}>
              <div className="card card--hover service-card">
                <div className="service-card__icon">
                  <Icon name={service.icon} size={26} />
                </div>
                <h3>{l(service.title)}</h3>
                <p>{l(service.description)}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {showMore && (
          <div className="section-more">
            <Link to="/servicios" className="btn btn--ghost">
              {t('home.servicesMore')} <Icon name="arrow" size={18} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
