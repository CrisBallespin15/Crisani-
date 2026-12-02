export function notFound(req, res) {
  res.status(404).json({ error: `Ruta no encontrada: ${req.method} ${req.originalUrl}` });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: 'Datos inválidos', details: err.errors });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'ID inválido' });
  }
  if (err.code === 11000) {
    return res.status(409).json({ error: 'Ya existe un registro con ese valor', fields: err.keyValue });
  }
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
}
