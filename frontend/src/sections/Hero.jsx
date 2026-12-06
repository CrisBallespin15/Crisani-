import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

import Robot from '../components/ui/Robot.jsx';
import Icon from '../components/ui/Icon.jsx';
import Tricolor from '../components/ui/Tricolor.jsx';
import Magnetic from '../components/fx/Magnetic.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useChat } from '../context/ChatContext.jsx';
import { SITE } from '../data/site.js';
import { useMediaQuery } from '../hooks/useMediaQuery.js';

const EASE = [0.22, 1, 0.36, 1];

// Inicio: el título entra línea por línea. Al scrollear, el bloque azul se achica
// hasta quedar como una tarjeta redondeada, y el robot sube más rápido que el texto.
export default function Hero() {
  const { t } = useLanguage();
  const { openChat } = useChat();
  const reduce = useReducedMotion();
  const mobile = useMediaQuery('(max-width: 1020px)');
  const ref = useRef(null);
  const lines = t('hero.lines');

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : mobile ? 0.95 : 0.88]);
  const radius = useTransform(scrollYProgress, [0, 0.4], [0, reduce ? 0 : mobile ? 24 : 40]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce || mobile ? 0 : 120]);
  const robotY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : mobile ? -60 : -180]);
  const robotRotate = useTransform(scrollYProgress, [0, 1], [0, reduce || mobile ? 0 : -12]);

  const after = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  return (
    <section className="hero" ref={ref}>
      <motion.div className="hero__card" style={{ scale, borderRadius: radius }}>
        <div className="container hero__grid">
          <motion.div className="hero__text" style={{ y: textY }}>
            <motion.div {...after(0)}>
              <span className="hero__badge">
                <Tricolor className="hero__tricolor" />
                <span className="hero__badge-text">{t('hero.badge')}</span>
              </span>
            </motion.div>

            <h1 className="hero__title">
              {lines.map((line, i) => (
                <span className="hero__mask" key={line}>
                  <motion.span
                    className="hero__line"
                    initial={reduce ? false : { y: '110%', rotate: 3 }}
                    animate={{ y: 0, rotate: 0 }}
                    transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: EASE }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p className="hero__subtitle" {...after(0.6)}>
              {t('hero.subtitle')}
            </motion.p>

            <motion.div className="hero__ctas" {...after(0.7)}>
              <Magnetic>
                <a className="btn btn--white btn--fill" href={SITE.dmUrl} target="_blank" rel="noreferrer">
                  <Icon name="instagram" size={20} />
                  <span>{t('hero.ctaPrimary')}</span>
                </a>
              </Magnetic>
              <Magnetic>
                <Link className="btn btn--on-blue btn--fill" to="/proyectos">
                  <span>{t('hero.ctaSecondary')}</span>
                </Link>
              </Magnetic>
            </motion.div>
          </motion.div>

          <motion.div className="hero__robot" style={{ y: robotY, rotate: robotRotate }}>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 80, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
            >
              {/* Tocar el robot abre el chat */}
              <div
                className="hero__robot-btn"
                role="button"
                tabIndex={0}
                aria-label={t('chat.open')}
                onClick={openChat}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), openChat())}
              >
                <Robot size={mobile ? 170 : 340} message={t('hero.robotHello')} />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
