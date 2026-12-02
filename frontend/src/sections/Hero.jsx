import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

import Robot from '../components/ui/Robot.jsx';
import Icon from '../components/ui/Icon.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { SITE } from '../data/site.js';

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: 'easeOut' },
});

export default function Hero() {
  const { t } = useLanguage();
  const words = t('hero.words');
  const [index, setIndex] = useState(0);

  // Cambia la palabra destacada cada 3 segundos
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 3000);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <section className="hero">
      <div className="hero__glow" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__text">
          <motion.span className="badge" {...fadeUp(0)}>
            <span className="badge__dot" /> {t('hero.badge')}
          </motion.span>

          <motion.h1 className="hero__title" {...fadeUp(0.1)}>
            <span className="hero__line">{t('hero.title1')}</span>
            <span className="hero__line gradient-text">{t('hero.title2')}</span>
          </motion.h1>

          <motion.div className="hero__rotator" aria-live="polite" {...fadeUp(0.2)}>
            <span className="hero__rotator-arrow">›</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={words[index]}
                className="hero__rotator-word"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                {words[index]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.p className="hero__subtitle" {...fadeUp(0.3)}>
            {t('hero.subtitle')}
          </motion.p>

          <motion.div className="hero__ctas" {...fadeUp(0.4)}>
            <a className="btn btn--primary btn--lg" href={SITE.dmUrl} target="_blank" rel="noreferrer">
              <Icon name="instagram" size={20} /> {t('hero.ctaPrimary')}
            </a>
            <Link className="btn btn--ghost btn--lg" to="/proyectos">
              {t('hero.ctaSecondary')} <Icon name="arrow" size={18} />
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="hero__robot"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
        >
          <Robot size={320} message={t('hero.robotHello')} />
        </motion.div>
      </div>
    </section>
  );
}
