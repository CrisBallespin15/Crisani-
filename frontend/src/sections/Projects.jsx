import SectionHeader from '../components/ui/SectionHeader.jsx';
import TiltCard from '../components/ui/TiltCard.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Icon from '../components/ui/Icon.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useContent } from '../hooks/useContent.js';
import { projects as defaultProjects } from '../data/defaultContent.js';

const GRADIENTS = [
  'linear-gradient(135deg, #13B7D4, #2D67E6)',
  'linear-gradient(135deg, #2D67E6, #5248E0)',
  'linear-gradient(135deg, #5248E0, #13B7D4)',
  'linear-gradient(135deg, #6A95FF, #13B7D4)',
];

export default function Projects() {
  const { t, l } = useLanguage();
  const { data: projects } = useContent('/projects', defaultProjects);

  return (
    <section className="section section--alt" id="proyectos">
      <div className="container">
        <SectionHeader kicker={t('projects.kicker')} title={t('projects.title')} subtitle={t('projects.subtitle')} />

        <div className="projects-grid">
          {projects.map((project, i) => (
            <Reveal key={project._id || i} delay={i * 0.1}>
              <TiltCard className="card project-card" max={6}>
                <div className="project-card__media" style={{ background: GRADIENTS[i % GRADIENTS.length] }}>
                  {project.image ? (
                    <img src={project.image} alt={project.title} loading="lazy" />
                  ) : (
                    <div className="project-card__placeholder">
                      <span className="project-card__initial">{project.title.charAt(0)}</span>
                      <small>{t('projects.soon')}</small>
                    </div>
                  )}
                </div>
                <div className="project-card__body">
                  <span className="project-card__cat">{l(project.category)}</span>
                  <h3>{project.title}</h3>
                  <p>{l(project.description)}</p>
                  <div className="tags">
                    {(project.tags || []).map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  {project.url && (
                    <a className="link-arrow" href={project.url} target="_blank" rel="noreferrer">
                      {t('projects.visit')} <Icon name="external" size={16} />
                    </a>
                  )}
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
