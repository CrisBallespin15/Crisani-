import SectionHeader from '../components/ui/SectionHeader.jsx';
import TiltCard from '../components/ui/TiltCard.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Icon from '../components/ui/Icon.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useContent } from '../hooks/useContent.js';
import { services as defaultServices } from '../data/defaultContent.js';

export default function Services() {
  const { t, l } = useLanguage();
  const { data: services } = useContent('/services', defaultServices);

  return (
    <section className="section" id="servicios">
      <div className="container">
        <SectionHeader kicker={t('services.kicker')} title={t('services.title')} subtitle={t('services.subtitle')} />

        <div className="services-grid">
          {services.map((service, i) => (
            <Reveal key={service._id || i} delay={i * 0.08}>
              <TiltCard className="card service-card">
                <div className="service-card__icon">
                  <Icon name={service.icon} size={28} />
                </div>
                <h3>{l(service.title)}</h3>
                <p>{l(service.description)}</p>
                <span className="service-card__num">{String(i + 1).padStart(2, '0')}</span>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
