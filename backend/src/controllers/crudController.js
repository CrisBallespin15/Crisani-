// Crea los handlers típicos (listar, ver, crear, editar, borrar) para cualquier modelo.
// Así no repetimos el mismo código en proyectos, servicios y posts.

export function crudController(Model, { publicFilter = { published: true }, sort = { order: 1, createdAt: -1 } } = {}) {
  return {
    // GET público: solo lo publicado
    listPublic: async (req, res, next) => {
      try {
        const items = await Model.find(publicFilter).sort(sort);
        res.json(items);
      } catch (err) {
        next(err);
      }
    },

    // GET admin: todo, publicado o no
    listAll: async (req, res, next) => {
      try {
        const items = await Model.find().sort(sort);
        res.json(items);
      } catch (err) {
        next(err);
      }
    },

    getOne: async (req, res, next) => {
      try {
        const item = await Model.findById(req.params.id);
        if (!item) return res.status(404).json({ error: 'No encontrado' });
        res.json(item);
      } catch (err) {
        next(err);
      }
    },

    create: async (req, res, next) => {
      try {
        const item = await Model.create(req.body);
        res.status(201).json(item);
      } catch (err) {
        next(err);
      }
    },

    update: async (req, res, next) => {
      try {
        const item = await Model.findByIdAndUpdate(req.params.id, req.body, {
          new: true,
          runValidators: true,
        });
        if (!item) return res.status(404).json({ error: 'No encontrado' });
        res.json(item);
      } catch (err) {
        next(err);
      }
    },

    remove: async (req, res, next) => {
      try {
        const item = await Model.findByIdAndDelete(req.params.id);
        if (!item) return res.status(404).json({ error: 'No encontrado' });
        res.status(204).end();
      } catch (err) {
        next(err);
      }
    },
  };
}
