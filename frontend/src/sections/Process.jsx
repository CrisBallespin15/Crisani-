import { useLanguage } from '../context/LanguageContext.jsx';

// Los pasos sí son una secuencia, por eso llevan número
export default function Process() {
  const { t } = useLanguage();
  const steps = t('process.steps');

  return (
    <ol className="steps container">
      {steps.map((step, i) => (
        <li key={step.title} className="step">
          <span className="step__num">{i + 1}</span>
          <h3 className="step__title">{step.title}</h3>
          <p className="step__text">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
