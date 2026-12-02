import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function Process() {
  const { t } = useLanguage();
  const steps = t('process.steps');
  const ref = useRef(null);

  // La línea se va "llenando" a medida que scrolleás
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section className="section" id="proceso">
      <div className="container">
        <SectionHeader kicker={t('process.kicker')} title={t('process.title')} subtitle={t('process.subtitle')} />

        <div className="timeline" ref={ref}>
          <div className="timeline__track">
            <motion.div className="timeline__fill" style={{ height }} />
          </div>
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={0.05} className={`timeline__item ${i % 2 ? 'timeline__item--right' : ''}`}>
              <div className="timeline__dot">{i + 1}</div>
              <div className="card timeline__card">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
