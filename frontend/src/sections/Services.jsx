import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useContent } from '../hooks/useContent.js';
import { services as defaultServices } from '../data/defaultContent.js';
import Icon from '../components/ui/Icon.jsx';

// Lista de servicios. Al pasar el mouse, la fila se llena de azul de abajo hacia arriba.
// Guarda dónde está el mouse dentro de la tarjeta para dibujar la luz que lo sigue
function spot(e) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--sx', `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty('--sy', `${e.clientY - box.top}px`);
}

export default function Services() {
  const { l } = useLanguage();
  const { data: services } = useContent('/services', defaultServices);

  return (
    <ul className="svc-list">
      {services.map((service, i) => (
        <motion.li
          key={service._id || i}
          className="svc"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          onPointerMove={spot}
        >
          <span className="svc__spot" aria-hidden="true" />
          <span className="svc__icon">
            <Icon name={service.icon} size={24} />
          </span>
          <h3 className="svc__title">{l(service.title)}</h3>
          <p className="svc__desc">{l(service.description)}</p>
        </motion.li>
      ))}
    </ul>
  );
}
