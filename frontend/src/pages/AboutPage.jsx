import Page from '../components/layout/Page.jsx';
import PageIntro from '../components/ui/PageIntro.jsx';
import About from '../sections/About.jsx';
import CtaBand from '../sections/CtaBand.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function AboutPage() {
  const { t } = useLanguage();
  return (
    <Page>
      <PageIntro title={t('about.title')} intro={t('about.intro')} />
      <section className="block block--flush">
        <About />
      </section>
      <CtaBand />
    </Page>
  );
}
