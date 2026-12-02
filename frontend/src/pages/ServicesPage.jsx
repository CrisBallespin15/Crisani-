import Page from '../components/layout/Page.jsx';
import PageIntro from '../components/ui/PageIntro.jsx';
import Services from '../sections/Services.jsx';
import CtaBand from '../sections/CtaBand.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function ServicesPage() {
  const { t } = useLanguage();
  return (
    <Page>
      <PageIntro title={t('services.title')} intro={t('services.intro')} />
      <section className="block block--flush">
        <div className="container">
          <Services />
        </div>
      </section>
      <CtaBand />
    </Page>
  );
}
