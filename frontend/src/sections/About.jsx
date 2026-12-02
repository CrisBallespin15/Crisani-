import { useLanguage } from '../context/LanguageContext.jsx';
import { SITE } from '../data/site.js';

// Cada socio con "su parte" del nombre Crisani, en su color del logo
export default function About() {
  const { t } = useLanguage();

  return (
    <div className="team container">
      {SITE.team.map((member) => (
        <article key={member.name} className="member">
          <div className="member__block" style={{ '--member-color': member.color }}>
            <span className="member__letters">{member.letters}</span>
          </div>
          <h3 className="member__name">{member.name}</h3>
          <p className="member__role">{t('about.role')}</p>
          <a href={`https://github.com/${member.github}`} target="_blank" rel="noreferrer" className="text-link">
            github.com/{member.github}
          </a>
        </article>
      ))}
    </div>
  );
}
