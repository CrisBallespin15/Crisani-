import mongoose from 'mongoose';
import { ensureSeed } from '../scripts/ensureSeed.js';

// Guardamos la conexión para reusarla. En Vercel cada request puede
// "despertar" la función, y así no abrimos una conexión nueva cada vez.
let connection = null;

export function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    return Promise.reject(new Error('Falta MONGODB_URI en las variables de entorno'));
  }
  if (!connection) {
    connection = mongoose
      .connect(uri)
      .then(async (m) => {
        console.log('✅ Conectado a MongoDB');
        // La primera vez crea los admins y carga el contenido inicial
        await ensureSeed({ log: console.log }).catch((err) =>
          console.error('⚠️  No se pudieron cargar los datos iniciales:', err.message)
        );
        return m;
      })
      .catch((err) => {
        connection = null; // permite reintentar en el próximo request
        throw err;
      });
  }
  return connection;
}
