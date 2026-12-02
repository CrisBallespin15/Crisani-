import { useLanguage } from '../context/LanguageContext.jsx';
import { useContent } from '../hooks/useContent.js';
import { services as defaultServices } from '../data/defaultContent.js';
import Icon from '../components/ui/Icon.jsx';

// Lista de servicios: título grande a la izquierda, descripción a la derecha
export default function Services({ compact = false }) {
  const { l } = useLanguage();
  const { data: services } = useContent('/services', defaultServices);

  return (
    <ul className={`svc-list ${compact ? 'svc-list--compact' : ''}`}>
      {services.map((service, i) => (
        <li key={service._id || i} className="svc">
          <span className="svc__icon">
            <Icon name={service.icon} size={22} />
          </span>
          <h3 className="svc__title">{l(service.title)}</h3>
          <p className="svc__desc">{l(service.description)}</p>
        </li>
      ))}
    </ul>
  );
}
