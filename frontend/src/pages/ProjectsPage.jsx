import Page from '../components/layout/Page.jsx';
import PageIntro from '../components/ui/PageIntro.jsx';
import Projects from '../sections/Projects.jsx';
import CtaBand from '../sections/CtaBand.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function ProjectsPage() {
  const { t } = useLanguage();
  return (
    <Page>
      <PageIntro title={t('projects.title')} intro={t('projects.intro')} />
      <section className="block block--flush">
        <Projects />
      </section>
      <CtaBand />
    </Page>
  );
}
