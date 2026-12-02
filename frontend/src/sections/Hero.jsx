import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

import ParticlesBackground from '../components/ui/ParticlesBackground.jsx';
import Robot from '../components/ui/Robot.jsx';
import Icon from '../components/ui/Icon.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { SITE } from '../data/site.js';

export default function Hero() {
  const { t } = useLanguage();
  const words = t('hero.words');
  const [index, setIndex] = useState(0);

  // Cambia la palabra destacada cada 2,2 segundos
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2200);
    return () => clearInterval(id);
  }, [words.length]);

  const title2 = t('hero.title2').split(' ');

  return (
    <section className="hero" id="inicio">
      <ParticlesBackground />
      <div className="hero__blob hero__blob--1" />
      <div className="hero__blob hero__blob--2" />

      <div className="container hero__inner">
        <div className="hero__text">
          <motion.span
            className="badge"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="badge__dot" /> {t('hero.badge')}
          </motion.span>

          <h1 className="hero__title">
            <motion.span
              className="hero__line"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {t('hero.title1')}
            </motion.span>
            <span className="hero__line gradient-text">
              {title2.map((word, i) => (
                <motion.span
                  key={`${word}-${i}`}
                  className="hero__word"
                  initial={{ opacity: 0, y: 60, rotateX: -80 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.12, type: 'spring', stiffness: 120 }}
                >
                  {word}&nbsp;
                </motion.span>
              ))}
            </span>
          </h1>

          <div className="hero__rotator" aria-live="polite">
            <span className="hero__rotator-arrow">›</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={words[index]}
                className="hero__rotator-word"
                initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
                transition={{ duration: 0.35 }}
              >
                {words[index]}
              </motion.span>
            </AnimatePresence>
          </div>

          <motion.p
            className="hero__subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            className="hero__ctas"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <a className="btn btn--primary btn--lg btn--glow" href={SITE.dmUrl} target="_blank" rel="noreferrer">
              <Icon name="instagram" size={20} /> {t('hero.ctaPrimary')}
            </a>
            <Link className="btn btn--ghost btn--lg" to="/#proyectos">
              {t('hero.ctaSecondary')} <Icon name="arrow" size={18} />
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="hero__robot"
          initial={{ opacity: 0, scale: 0.6, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 80, damping: 12, delay: 0.4 }}
        >
          <div className="hero__orbit hero__orbit--1" />
          <div className="hero__orbit hero__orbit--2" />
          <Robot size={340} message={t('hero.robotHello')} />
        </motion.div>
      </div>

      <a className="hero__scroll" href="#servicios" aria-label="Bajar">
        <span />
      </a>
    </section>
  );
}
