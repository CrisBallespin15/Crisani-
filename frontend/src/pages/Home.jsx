import { Link } from 'react-router-dom';
import Page from '../components/layout/Page.jsx';
import Hero from '../sections/Hero.jsx';
import Projects, { ProjectsMoreLink } from '../sections/Projects.jsx';
import Services from '../sections/Services.jsx';
import CtaBand from '../sections/CtaBand.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function Home() {
  const { t } = useLanguage();

  return (
    <Page>
      <Hero />

      <section className="block">
        <div className="container block__head">
          <h2 className="block__title">{t('home.workTitle')}</h2>
          <ProjectsMoreLink />
        </div>
        <Projects limit={2} onlyWithImage />
      </section>

      <section className="block block--tint">
        <div className="container split">
          <div className="split__side">
            <h2 className="block__title">{t('home.servicesTitle')}</h2>
            <p className="block__text">{t('home.servicesText')}</p>
            <Link to="/servicios" className="text-link">
              {t('home.servicesMore')}
            </Link>
          </div>
          <Services compact />
        </div>
      </section>

      <CtaBand />
    </Page>
  );
}
