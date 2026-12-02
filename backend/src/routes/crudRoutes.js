import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';

// Arma las rutas públicas y de admin a partir de un crudController
//   GET    /            → público (solo publicados)
//   GET    /admin/all   → admin (todos)
//   GET    /:id         → público
//   POST   /            → admin
//   PUT    /:id         → admin
//   DELETE /:id         → admin
export function crudRoutes(controller) {
  const router = Router();
  router.get('/', controller.listPublic);
  router.get('/admin/all', requireAuth, controller.listAll);
  router.get('/:id', controller.getOne);
  router.post('/', requireAuth, controller.create);
  router.put('/:id', requireAuth, controller.update);
  router.delete('/:id', requireAuth, controller.remove);
  return router;
}
