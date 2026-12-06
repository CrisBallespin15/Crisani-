import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import Icon from '../components/ui/Icon.jsx';
import Magnetic from '../components/fx/Magnetic.jsx';
import Tilt from '../components/fx/Tilt.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useContent } from '../hooks/useContent.js';
import { useMediaQuery } from '../hooks/useMediaQuery.js';
import { projects as defaultProjects } from '../data/defaultContent.js';

// Colores de fondo de cada tarjeta (se repiten en ciclo)
const THEMES = ['lavanda', 'noche', 'amarillo', 'violeta'];

function hostOf(url) {
  try {
    const u = new URL(url);
    return (u.host + u.pathname).replace(/\/$/, '');
  } catch {
    return '';
  }
}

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
        <div className="shot__img">
          <img src={project.image} alt={project.title} loading="lazy" />
        </div>
      ) : (
        <div className="shot__empty">
          <span>{project.title}</span>
          <small>{soon}</small>
        </div>
      )}
    </div>
  );
}

// Una tarjeta: queda "pegada" arriba, y se achica y oscurece cuando la siguiente se le apila encima
function StackCard({ project, index, total, progress, still }) {
  const { t, l } = useLanguage();
  const reduce = useReducedMotion() || still;
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const scale = useTransform(progress, [index / total, 1], [1, reduce ? 1 : targetScale]);
  // La última nunca queda tapada, así que no se oscurece
  const isLast = index === total - 1;
  const steps = Math.max(total - 1, 1);
  const shade = useTransform(progress, [index / steps, (index + 1) / steps], [0, isLast ? 0 : 0.35]);

  return (
    <motion.div
      className="stack__slot"
      style={still ? undefined : { top: `calc(90px + ${index * 22}px)` }}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.article className={`stack__card stack__card--${THEMES[index % THEMES.length]}`} style={{ scale }}>
        <div className="stack__info">
          <p className="stack__type">{l(project.category)}</p>
          <h3 className="stack__name">{project.title}</h3>
          <p className="stack__desc">{l(project.description)}</p>
          {project.tags?.length > 0 && (
            <ul className="stack__tags">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}
          {project.url && (
            <Magnetic>
              <a className="btn btn--white btn--fill" href={project.url} target="_blank" rel="noreferrer">
                <span>{project.demo ? t('projects.visit') : t('projects.visitSite')}</span>
                <Icon name="external" size={16} />
              </a>
            </Magnetic>
          )}
        </div>
        <div className="stack__media">
          <Tilt>
            <Shot project={project} soon={t('projects.soon')} />
          </Tilt>
        </div>
        {!reduce && <motion.div className="stack__shade" style={{ opacity: shade }} aria-hidden="true" />}
      </motion.article>
    </motion.div>
  );
}

// onlyWithImage: en el inicio mostramos solo los que tienen captura
export default function Projects({ limit, onlyWithImage = false }) {
  const { data } = useContent('/projects', defaultProjects);
  // En celu las tarjetas van una debajo de otra, sin apilarse (es más cómodo de leer)
  const mobile = useMediaQuery('(max-width: 1020px)');
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  let projects = onlyWithImage ? data.filter((p) => p.image) : data;
  if (limit) projects = projects.slice(0, limit);

  return (
    <div className="stack container" ref={ref}>
      {projects.map((project, i) => (
        <StackCard
          key={project._id || i}
          project={project}
          index={i}
          total={projects.length}
          progress={scrollYProgress}
          still={mobile}
        />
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
