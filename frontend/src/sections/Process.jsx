import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useMediaQuery } from '../hooks/useMediaQuery.js';

const EASE = [0.22, 1, 0.36, 1];

// Entrada de cada paso: la tarjeta sube y se endereza; número, título y texto entran en cascada.
// Se anima siempre, también con "reducir movimiento" (movimientos cortos y suaves).
const cardVariants = (i) => ({
  hidden: { opacity: 0, y: 70, scale: 0.94, rotate: i % 2 === 0 ? -2 : 2 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.8, ease: EASE, delay: i * 0.05, staggerChildren: 0.12, delayChildren: 0.2 + i * 0.05 },
  },
});
const numVariants = {
  hidden: { opacity: 0, scale: 0.4, rotate: -12 },
  show: { opacity: 0.9, scale: 1, rotate: 0, transition: { duration: 0.7, ease: EASE } },
};
const textVariants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

function StepContent({ step, i, animated }) {
  const Num = animated ? motion.span : 'span';
  const Title = animated ? motion.h3 : 'h3';
  const Text = animated ? motion.p : 'p';
  return (
    <>
      <Num className="step__num" {...(animated ? { variants: numVariants } : {})}>
        {i + 1}
      </Num>
      <Title className="step__title" {...(animated ? { variants: textVariants } : {})}>
        {step.title}
      </Title>
      <Text className="step__text" {...(animated ? { variants: textVariants } : {})}>
        {step.text}
      </Text>
    </>
  );
}

// Lista vertical: cada paso aparece cuando entra en pantalla
function StepItems({ steps }) {
  return steps.map((step, i) => (
    <motion.li
      key={step.title}
      className="step"
      variants={cardVariants(i)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
    >
      <StepContent step={step} i={i} animated />
    </motion.li>
  ));
}

// Pista horizontal: el paso más cercano al centro se destaca mientras se desliza
function TrackStep({ step, i, total, progress }) {
  const focus = useTransform(progress, (p) => Math.max(0, 1 - Math.abs(p * (total - 1) - i)));
  const scale = useTransform(focus, [0, 1], [0.93, 1]);
  const opacity = useTransform(focus, [0, 1], [0.6, 1]);
  const numScale = useTransform(focus, [0, 1], [0.9, 1.08]);
  return (
    <motion.li className="step" style={{ scale, opacity }}>
      <motion.span className="step__num" style={{ scale: numScale, transformOrigin: 'left center' }}>
        {i + 1}
      </motion.span>
      <h3 className="step__title">{step.title}</h3>
      <p className="step__text">{step.text}</p>
    </motion.li>
  );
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
          {steps.map((step, i) => (
            <TrackStep key={step.title} step={step} i={i} total={steps.length} progress={scrollYProgress} />
          ))}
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
