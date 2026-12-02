import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { getPath, setPath } from './resources.js';

// Lista + formulario para crear, editar y borrar items de una sección (servicios, proyectos, blog)
export default function ResourceManager({ config }) {
  const { token, logout } = useAuth();
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null); // null = cerrado, {} = item que se edita
  const [error, setError] = useState('');

  const handleError = useCallback(
    (err) => {
      if (err.status === 401) logout();
      setError(err.message);
    },
    [logout]
  );

  const load = useCallback(() => {
    api
      .get(`${config.endpoint}/admin/all`, token)
      .then(setItems)
      .catch(handleError);
  }, [config.endpoint, token, handleError]);

  useEffect(() => {
    setEditing(null);
    setError('');
    load();
  }, [load]);

  const save = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editing._id) await api.put(`${config.endpoint}/${editing._id}`, editing, token);
      else await api.post(config.endpoint, editing, token);
      setEditing(null);
      load();
    } catch (err) {
      handleError(err);
    }
  };

  const remove = async (item) => {
    if (!window.confirm(`¿Borrar "${config.listTitle(item)}"? No se puede deshacer.`)) return;
    try {
      await api.del(`${config.endpoint}/${item._id}`, token);
      load();
    } catch (err) {
      handleError(err);
    }
  };

  const renderField = (field) => {
    const value = getPath(editing, field.name);
    const update = (v) => setEditing((prev) => setPath(prev, field.name, v));

    switch (field.type) {
      case 'textarea':
        return <textarea rows={field.rows || 3} value={value || ''} onChange={(e) => update(e.target.value)} required={field.required} />;
      case 'number':
        return <input type="number" value={value ?? 0} onChange={(e) => update(Number(e.target.value))} />;
      case 'checkbox':
        return <input type="checkbox" checked={!!value} onChange={(e) => update(e.target.checked)} />;
      case 'select':
        return (
          <select value={value || ''} onChange={(e) => update(e.target.value)}>
            {field.options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        );
      case 'tags':
        return (
          <input
            value={(value || []).join(', ')}
            onChange={(e) =>
              update(
                e.target.value
                  .split(',')
                  .map((s) => s.trim())
                  .filter(Boolean)
              )
            }
          />
        );
      default:
        return <input value={value || ''} onChange={(e) => update(e.target.value)} required={field.required} />;
    }
  };

  return (
    <div>
      <div className="admin-toolbar">
        <h2>{config.label}</h2>
        {!editing && (
          <button className="btn btn--primary btn--sm" onClick={() => setEditing(structuredClone(config.empty))}>
            + Nuevo
          </button>
        )}
      </div>

      {error && <p className="form-status form-status--error">{error}</p>}

      {editing ? (
        <form className="card admin-form" onSubmit={save}>
          {config.fields.map((field) => (
            <label key={field.name} className={field.type === 'checkbox' ? 'admin-form__check' : ''}>
              <span>{field.label}</span>
              {renderField(field)}
            </label>
          ))}
          <div className="admin-form__actions">
            <button className="btn btn--primary" type="submit">
              Guardar
            </button>
            <button className="btn btn--ghost" type="button" onClick={() => setEditing(null)}>
              Cancelar
            </button>
          </div>
        </form>
      ) : (
        <ul className="admin-list">
          {items.length === 0 && <li className="empty">Todavía no hay nada cargado.</li>}
          {items.map((item) => (
            <li key={item._id} className="card admin-list__item">
              <div>
                <strong>{config.listTitle(item)}</strong>
                {!item.published && <span className="tag tag--muted">Borrador</span>}
              </div>
              <div className="admin-list__actions">
                <button className="btn btn--ghost btn--sm" onClick={() => setEditing(structuredClone(item))}>
                  Editar
                </button>
                <button className="btn btn--danger btn--sm" onClick={() => remove(item)}>
                  Borrar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
