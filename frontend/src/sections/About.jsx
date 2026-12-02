import { motion } from 'framer-motion';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import TiltCard from '../components/ui/TiltCard.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Icon from '../components/ui/Icon.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { SITE } from '../data/site.js';

// Avatar ilustrado: círculo con el color del socio y sus letras del nombre "Crisani"
function Avatar({ member }) {
  return (
    <div className="avatar" style={{ '--avatar-color': member.color }}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="58" fill={member.color} opacity="0.18" />
        <circle cx="60" cy="48" r="20" fill={member.color} />
        <path d="M24 104c4-22 20-32 36-32s32 10 36 32" fill={member.color} />
      </svg>
      <span className="avatar__letters">{member.letters}</span>
    </div>
  );
}

export default function About() {
  const { t } = useLanguage();

  return (
    <section className="section section--alt" id="nosotros">
      <div className="container">
        <SectionHeader kicker={t('about.kicker')} title={t('about.title')} subtitle={t('about.subtitle')} />

        <div className="team-grid">
          {SITE.team.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.12}>
              <TiltCard className="card team-card">
                <Avatar member={member} />
                <h3>{member.name}</h3>
                <p>{t('about.role')}</p>
                <a href={`https://github.com/${member.github}`} target="_blank" rel="noreferrer" className="team-card__gh">
                  @{member.github}
                </a>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="utn-banner">
          <Icon name="school" size={26} />
          <span>{t('about.utn')}</span>
          <motion.span
            className="utn-banner__equation"
            animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
            transition={{ duration: 6, repeat: Infinity }}
          >
            CRI + SA + NI
          </motion.span>
        </Reveal>
      </div>
    </section>
  );
}
