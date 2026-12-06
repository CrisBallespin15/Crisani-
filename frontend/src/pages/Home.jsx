import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Page from '../components/layout/Page.jsx';
import Hero from '../sections/Hero.jsx';
import Projects, { ProjectsMoreLink } from '../sections/Projects.jsx';
import Services from '../sections/Services.jsx';
import SplitHeading from '../components/fx/SplitHeading.jsx';
import Reveal from '../components/fx/Reveal.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function Home() {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = 'Crisani Software · Software hecho en Tucumán';
  }, []);

  return (
    <Page>
      <Hero />

      <section className="block">
        <div className="container block__head">
          <SplitHeading text={t('home.workTitle')} className="block__title" />
          <ProjectsMoreLink />
        </div>
        <Projects limit={3} onlyWithImage />
      </section>

      <section className="block block--tint">
        <div className="container split">
          <div className="split__side">
            <SplitHeading text={t('home.servicesTitle')} className="block__title" />
            <Reveal as="p" delay={0.1} className="block__text">
              {t('home.servicesText')}
            </Reveal>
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
