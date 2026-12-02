import Page from '../components/layout/Page.jsx';
import PageIntro from '../components/ui/PageIntro.jsx';
import Contact from '../sections/Contact.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function ContactPage() {
  const { t } = useLanguage();
  return (
    <Page>
      <PageIntro title={t('contact.title')} intro={t('contact.intro')} />
      <section className="block block--flush">
        <Contact />
      </section>
    </Page>
  );
}
