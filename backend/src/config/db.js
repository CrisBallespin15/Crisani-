import mongoose from 'mongoose';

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
      .then((m) => {
        console.log('✅ Conectado a MongoDB');
        return m;
      })
      .catch((err) => {
        connection = null; // permite reintentar en el próximo request
        throw err;
      });
  }
  return connection;
}
