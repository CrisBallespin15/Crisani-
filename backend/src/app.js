import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

import { connectDB } from './config/db.js';
import routes from './routes/index.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

// La app de Express se arma acá y se usa en dos lugares:
//   - src/index.js  → para correrla en tu compu (npm run dev)
//   - api/index.js  → para Vercel

const app = express();

// Vercel está detrás de un proxy: esto hace que el límite anti-spam vea la IP real
app.set('trust proxy', 1);

// CLIENT_URL puede tener varias URLs separadas por coma
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((url) => url.trim());

app.use(helmet());
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: '1mb' }));

// Se asegura de que haya conexión a MongoDB antes de cada request
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error('❌ MongoDB:', err.message);
    res.status(503).json({ error: 'No se pudo conectar a la base de datos' });
  }
});

app.use('/api', routes);
app.use(notFound);
app.use(errorHandler);

export default app;
