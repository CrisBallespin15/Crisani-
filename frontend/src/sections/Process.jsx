import SectionHeader from '../components/ui/SectionHeader.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function Process() {
  const { t } = useLanguage();
  const steps = t('process.steps');

  return (
    <section className="section">
      <div className="container">
        <SectionHeader kicker={t('process.kicker')} title={t('process.title')} subtitle={t('process.subtitle')} />

        <ol className="steps">
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.08}>
              <li className="card step">
                <span className="step__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
