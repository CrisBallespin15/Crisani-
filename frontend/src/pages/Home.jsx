import { Link } from 'react-router-dom';
import Page from '../components/layout/Page.jsx';
import Hero from '../sections/Hero.jsx';
import Projects, { ProjectsMoreLink } from '../sections/Projects.jsx';
import Services from '../sections/Services.jsx';
import VelocityMarquee from '../components/fx/VelocityMarquee.jsx';
import SplitHeading from '../components/fx/SplitHeading.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useContent } from '../hooks/useContent.js';
import { services as defaultServices } from '../data/defaultContent.js';

export default function Home() {
  const { t, l } = useLanguage();
  const { data: services } = useContent('/services', defaultServices);

  return (
    <Page>
      <Hero />

      <VelocityMarquee items={services.map((s) => l(s.title))} />

      <section className="block">
        <div className="container block__head">
          <SplitHeading text={t('home.workTitle')} className="block__title" />
          <ProjectsMoreLink />
        </div>
        <Projects limit={2} onlyWithImage />
      </section>

      <section className="block block--tint">
        <div className="container split">
          <div className="split__side">
            <SplitHeading text={t('home.servicesTitle')} className="block__title" />
            <p className="block__text">{t('home.servicesText')}</p>
            <Link to="/servicios" className="text-link">
              {t('home.servicesMore')}
            </Link>
          </div>
          <Services />
        </div>
      </section>
    </Page>
  );
}
