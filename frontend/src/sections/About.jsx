import { motion, useReducedMotion } from 'framer-motion';
import Robot from '../components/ui/Robot.jsx';
import ScrollText from '../components/fx/ScrollText.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { SITE } from '../data/site.js';

// Nosotros: el texto se enciende al scrollear y cada socio tiene su propio robot,
// que mira el mouse y saluda cuando le pasás por encima.
export default function About() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();

  return (
    <>
      <div className="container">
        <ScrollText
          text={t('about.story')}
          highlights={['Cristian', 'Said', 'Nico', 'Crisani']}
          className="about__story"
        />
      </div>

      <div className="crew container">
        {SITE.team.map((member, i) => (
          <motion.article
            key={member.name}
            className="crew__card"
            style={{ '--member-color': member.color }}
            initial={reduce ? false : { opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="crew__stage">
              <span className="crew__letters" aria-hidden="true">
                {member.letters}
              </span>
              <Robot size={190} />
            </div>
            <div className="crew__info">
              <h3 className="crew__name">{member.name}</h3>
              <p className="crew__role">{t('about.role')}</p>
              <a href={`https://github.com/${member.github}`} target="_blank" rel="noreferrer" className="crew__gh">
                <span>@{member.github}</span>
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </>
  );
}
