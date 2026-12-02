// Arranca la API en tu compu. En Vercel no se usa este archivo (usa api/index.js).
import app from './app.js';

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`🚀 API de Crisani en http://localhost:${PORT}/api`);
});
