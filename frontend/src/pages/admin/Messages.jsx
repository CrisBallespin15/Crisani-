import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';

// Consultas que llegan desde el formulario de contacto
export default function Messages() {
  const { token, logout } = useAuth();
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState('');

  const load = useCallback(() => {
    api
      .get('/messages', token)
      .then(setMessages)
      .catch((err) => {
        if (err.status === 401) logout();
        setError(err.message);
      });
  }, [token, logout]);

  useEffect(load, [load]);

  const toggleRead = async (id) => {
    await api.patch(`/messages/${id}/read`, {}, token);
    load();
  };

  const remove = async (id) => {
    if (!window.confirm('¿Borrar esta consulta? No se puede deshacer.')) return;
    await api.del(`/messages/${id}`, token);
    load();
  };

  return (
    <div>
      <div className="admin-toolbar">
        <h2>Consultas</h2>
        <span className="tag">{messages.filter((m) => !m.read).length} sin leer</span>
      </div>
      {error && <p className="form-status form-status--error">{error}</p>}
      <ul className="admin-list">
        {messages.length === 0 && <li className="empty">No hay consultas todavía.</li>}
        {messages.map((m) => (
          <li key={m._id} className={`card admin-message ${m.read ? '' : 'admin-message--unread'}`}>
            <div className="admin-message__head">
              <strong>{m.name}</strong>
              <span>{m.contact}</span>
              {m.business && <span className="tag">{m.business}</span>}
              <time>{new Date(m.createdAt).toLocaleString('es-AR')}</time>
            </div>
            <p>{m.message}</p>
            <div className="admin-list__actions">
              <button className="btn btn--ghost btn--sm" onClick={() => toggleRead(m._id)}>
                {m.read ? 'Marcar no leída' : 'Marcar leída'}
              </button>
              <button className="btn btn--danger btn--sm" onClick={() => remove(m._id)}>
                Borrar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
