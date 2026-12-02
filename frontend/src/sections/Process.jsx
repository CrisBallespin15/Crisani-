import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useMediaQuery } from '../hooks/useMediaQuery.js';

function StepItems({ steps }) {
  return steps.map((step, i) => (
    <li key={step.title} className="step">
      <span className="step__num">{i + 1}</span>
      <h3 className="step__title">{step.title}</h3>
      <p className="step__text">{step.text}</p>
    </li>
  ));
}

// La sección queda fija y los pasos se deslizan de costado mientras bajás
function HorizontalSteps({ steps }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (track) setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [steps.length]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const rawX = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const x = useSpring(rawX, { stiffness: 120, damping: 30, mass: 0.4 });
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section className="hscroll" ref={sectionRef} style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="hscroll__sticky">
        <motion.ol className="steps steps--track" ref={trackRef} style={{ x }}>
          <StepItems steps={steps} />
        </motion.ol>
        <div className="hscroll__bar container">
          <motion.span style={{ width: bar }} />
        </div>
      </div>
    </section>
  );
}

// En compu: pasos horizontales con el scroll. En celu o con movimiento reducido: lista vertical.
export default function Process() {
  const { t } = useLanguage();
  const steps = t('process.steps');
  const wide = useMediaQuery('(min-width: 900px)');
  const reduce = useMediaQuery('(prefers-reduced-motion: reduce)');

  if (wide && !reduce) return <HorizontalSteps steps={steps} />;

  return (
    <ol className="steps steps--vertical container">
      <StepItems steps={steps} />
    </ol>
  );
}
