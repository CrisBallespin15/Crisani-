import { Link } from 'react-router-dom';
import Robot from '../components/ui/Robot.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <section className="section notfound">
      <Robot size={220} />
      <h1 className="page-intro__title">404 · {t('notFound.title')}</h1>
      <Link to="/" className="btn btn--blue">
        {t('notFound.back')}
      </Link>
    </section>
  );
}
