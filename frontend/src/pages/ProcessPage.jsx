import Page from '../components/layout/Page.jsx';
import PageIntro from '../components/ui/PageIntro.jsx';
import Process from '../sections/Process.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function ProcessPage() {
  const { t } = useLanguage();
  return (
    <Page>
      <PageIntro title={t('process.title')} intro={t('process.intro')} />
      <Process />
    </Page>
  );
}
