import jwt from 'jsonwebtoken';

// Protege rutas de admin: exige el header "Authorization: Bearer <token>"
export function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Tenés que iniciar sesión' });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Sesión vencida o inválida' });
  }
}
