import { Link } from 'react-router-dom';
import Reveal from '../components/ui/Reveal.jsx';
import Icon from '../components/ui/Icon.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useContent } from '../hooks/useContent.js';
import { projects as defaultProjects } from '../data/defaultContent.js';

// Muestra la URL limpia en la barra del "navegador"
function hostOf(url) {
  try {
    const u = new URL(url);
    return (u.host + u.pathname).replace(/\/$/, '');
  } catch {
    return '';
  }
}

// Captura del proyecto dentro de una ventana de navegador
function Shot({ project, soon }) {
  return (
    <div className="shot">
      <div className="shot__bar">
        <span className="shot__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="shot__url">{hostOf(project.url) || project.title.toLowerCase()}</span>
      </div>
      {project.image ? (
        <Reveal className="shot__img">
          <img src={project.image} alt={project.title} loading="lazy" />
        </Reveal>
      ) : (
        <div className="shot__empty">
          <span>{project.title}</span>
          <small>{soon}</small>
        </div>
      )}
    </div>
  );
}

// onlyWithImage: en el inicio mostramos solo los que tienen captura
export default function Projects({ limit, onlyWithImage = false }) {
  const { t, l } = useLanguage();
  const { data } = useContent('/projects', defaultProjects);

  let projects = onlyWithImage ? data.filter((p) => p.image) : data;
  if (limit) projects = projects.slice(0, limit);

  return (
    <div className="works container">
      {projects.map((project, i) => (
        <article key={project._id || i} className="work">
          <Shot project={project} soon={t('projects.soon')} />
          <div className="work__info">
            <p className="work__type">{l(project.category)}</p>
            <h3 className="work__name">{project.title}</h3>
            <p className="work__desc">{l(project.description)}</p>
            {project.tags?.length > 0 && (
              <ul className="work__tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            )}
            {project.url && (
              <a className="text-link" href={project.url} target="_blank" rel="noreferrer">
                {t('projects.visit')}
                <Icon name="external" size={16} />
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

export function ProjectsMoreLink() {
  const { t } = useLanguage();
  return (
    <Link to="/proyectos" className="text-link">
      {t('home.workMore')}
    </Link>
  );
}
