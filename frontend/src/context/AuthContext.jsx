import { createContext, useContext, useState } from 'react';
import { api } from '../services/api.js';

const AuthContext = createContext(null);

function readSession() {
  try {
    return JSON.parse(localStorage.getItem('crisani-session')) || null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession);

  const login = async (username, password) => {
    const data = await api.post('/auth/login', { username, password });
    setSession(data);
    try {
      localStorage.setItem('crisani-session', JSON.stringify(data));
    } catch {
      /* nada */
    }
    return data;
  };

  const logout = () => {
    setSession(null);
    try {
      localStorage.removeItem('crisani-session');
    } catch {
      /* nada */
    }
  };

  return (
    <AuthContext.Provider value={{ user: session?.user, token: session?.token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
