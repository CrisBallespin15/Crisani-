import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../../components/ui/Logo.jsx';
import Icon from '../../components/ui/Icon.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';
import ResourceManager from './ResourceManager.jsx';
import Messages from './Messages.jsx';
import { resources } from './resources.js';

const TABS = [
  { id: 'messages', label: 'Consultas' },
  { id: 'projects', label: 'Proyectos' },
  { id: 'services', label: 'Servicios' },
  { id: 'posts', label: 'Blog' },
];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [tab, setTab] = useState('messages');

  useEffect(() => {
    document.title = 'Panel · Crisani Software';
  }, []);

  return (
    <div className="admin">
      <aside className="admin__sidebar">
        <Link to="/" className="admin__brand" aria-label="Ver web">
          <Logo size={26} />
        </Link>
        <nav className="admin__nav">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={`admin__tab ${tab === t.id ? 'admin__tab--active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </nav>
        <div className="admin__user">
          <span className="admin__hello">Hola, {user?.name} 👋</span>
          <button className="icon-btn" onClick={toggleTheme} aria-label="Cambiar tema">
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
          </button>
          <Link to="/" className="btn btn--ghost btn--sm">
            Ver web
          </Link>
          <button className="btn btn--danger btn--sm" onClick={logout}>
            Salir
          </button>
        </div>
      </aside>

      <section className="admin__content">
        {tab === 'messages' ? <Messages /> : <ResourceManager key={tab} config={resources[tab]} />}
      </section>
    </div>
  );
}
