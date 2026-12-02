import jwt from 'jsonwebtoken';
import User from '../models/User.js';

function signToken(user) {
  return jwt.sign({ id: user._id, name: user.name }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

// POST /api/auth/login
export async function login(req, res, next) {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Usuario y contraseña son obligatorios' });
    }
    const user = await User.findOne({ username: username.trim().toLowerCase() }).select('+password');
    // Probamos también sin espacios al principio/final (el teclado del celu a veces agrega uno)
    const ok = user && ((await user.checkPassword(password)) || (await user.checkPassword(password.trim())));
    if (!ok) {
      return res.status(401).json({ error: 'Usuario o contraseña incorrectos' });
    }
    res.json({ token: signToken(user), user: { id: user._id, name: user.name, username: user.username } });
  } catch (err) {
    next(err);
  }
}

// GET /api/auth/me
export function me(req, res) {
  res.json({ user: req.user });
}

// PUT /api/auth/password
export async function changePassword(req, res, next) {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({ error: 'La nueva contraseña debe tener al menos 6 caracteres' });
    }
    const user = await User.findById(req.user.id).select('+password');
    if (!user || !(await user.checkPassword(currentPassword || ''))) {
      return res.status(401).json({ error: 'La contraseña actual no es correcta' });
    }
    user.password = newPassword;
    await user.save();
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}
