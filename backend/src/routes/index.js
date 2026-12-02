import { Router } from 'express';
import rateLimit from 'express-rate-limit';

import Service from '../models/Service.js';
import Project from '../models/Project.js';
import Post from '../models/Post.js';
import { crudController } from '../controllers/crudController.js';
import { crudRoutes } from './crudRoutes.js';
import { login, me, changePassword } from '../controllers/authController.js';
import { createMessage, listMessages, toggleRead, deleteMessage } from '../controllers/messageController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// Límite anti-spam para login y formulario de contacto
const strictLimit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 });

// --- Salud ---
router.get('/health', (req, res) => res.json({ ok: true }));

// --- Auth ---
router.post('/auth/login', strictLimit, login);
router.get('/auth/me', requireAuth, me);
router.put('/auth/password', requireAuth, changePassword);

// --- Contenido ---
router.use('/services', crudRoutes(crudController(Service)));
router.use('/projects', crudRoutes(crudController(Project)));

// Posts: el detalle público se busca por slug
const postCtrl = crudController(Post, { sort: { createdAt: -1 } });
router.get('/posts/slug/:slug', async (req, res, next) => {
  try {
    const post = await Post.findOne({ slug: req.params.slug, published: true });
    if (!post) return res.status(404).json({ error: 'Post no encontrado' });
    res.json(post);
  } catch (err) {
    next(err);
  }
});
router.use('/posts', crudRoutes(postCtrl));

// --- Mensajes del formulario ---
router.post('/messages', strictLimit, createMessage);
router.get('/messages', requireAuth, listMessages);
router.patch('/messages/:id/read', requireAuth, toggleRead);
router.delete('/messages/:id', requireAuth, deleteMessage);

export default router;
