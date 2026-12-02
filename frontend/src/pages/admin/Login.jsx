import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { LogoRing } from '../../components/ui/Logo.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

export default function Login() {
  const { token, login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (token) return <Navigate to="/admin" replace />;

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(username, password);
      navigate('/admin');
    } catch (err) {
      setError(err.message || 'No se pudo iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login">
      <form className="card admin-login__card" onSubmit={onSubmit}>
        <LogoRing size={64} spin />
        <h1>Panel Crisani</h1>
        <input
          placeholder="Usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          autoFocus
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="username"
        />
        <input
          type="password"
          placeholder="Contraseña"
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <p className="form-status form-status--error">{error}</p>}
        <button className="btn btn--primary" disabled={loading}>
          {loading ? 'Entrando…' : 'Entrar'}
        </button>
      </form>
    </div>
  );
}
