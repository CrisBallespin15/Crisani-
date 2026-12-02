// Carga los datos iniciales a mano: npm run seed
// (No es obligatorio: la API ya lo hace sola al arrancar.)

import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { ensureSeed } from './ensureSeed.js';

async function seed() {
  await connectDB();
  await ensureSeed({ log: console.log });
  await mongoose.disconnect();
  console.log('Listo 🎉');
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
