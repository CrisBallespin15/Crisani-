import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

import Robot from '../components/ui/Robot.jsx';
import Icon from '../components/ui/Icon.jsx';
import Tricolor from '../components/ui/Tricolor.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useContent } from '../hooks/useContent.js';
import { services as defaultServices } from '../data/defaultContent.js';
import { SITE } from '../data/site.js';

const EASE = [0.22, 1, 0.36, 1];

// La única animación "de entrada" de la web: el título aparece línea por línea
// y después entran el texto, los botones y el robot.
export default function Hero() {
  const { t, l } = useLanguage();
  const reduce = useReducedMotion();
  const { data: services } = useContent('/services', defaultServices);
  const lines = t('hero.lines');

  const after = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: EASE },
        };

  return (
    <section className="hero">
      <div className="container hero__grid">
        <div className="hero__text">
          <Tricolor className="hero__tricolor" />

          <h1 className="hero__title">
            {lines.map((line, i) => (
              <span className="hero__mask" key={line}>
                <motion.span
                  className="hero__line"
                  initial={reduce ? false : { y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease: EASE }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p className="hero__subtitle" {...after(0.55)}>
            {t('hero.subtitle')}
          </motion.p>

          <motion.div className="hero__ctas" {...after(0.65)}>
            <a className="btn btn--white" href={SITE.dmUrl} target="_blank" rel="noreferrer">
              <Icon name="instagram" size={20} />
              {t('hero.ctaPrimary')}
            </a>
            <Link className="btn btn--on-blue" to="/proyectos">
              {t('hero.ctaSecondary')}
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="hero__robot"
          initial={reduce ? false : { opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: EASE }}
        >
          <Robot size={330} message={t('hero.robotHello')} />
        </motion.div>
      </div>

      <motion.nav className="hero__strip" aria-label={t('nav.services')} {...after(0.85)}>
        <div className="container hero__strip-inner">
          {services.map((service, i) => (
            <Link key={service._id || i} to="/servicios" className="hero__strip-link">
              {l(service.title)}
            </Link>
          ))}
        </div>
      </motion.nav>
    </section>
  );
}
