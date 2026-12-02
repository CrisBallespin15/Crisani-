// Carga los datos iniciales: los 3 admins, los servicios y los proyectos.
// Uso: npm run seed
// Es seguro correrlo más de una vez: no duplica admins y solo carga
// servicios/proyectos si la colección está vacía.

import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import User from '../models/User.js';
import Service from '../models/Service.js';
import Project from '../models/Project.js';
import { admins, services, projects } from './seedData.js';

async function seed() {
  await connectDB();

  for (const admin of admins) {
    const exists = await User.findOne({ username: admin.username });
    if (exists) {
      console.log(`• Admin "${admin.username}" ya existe, lo salteo`);
      continue;
    }
    const password = process.env[admin.envKey];
    if (!password) {
      console.warn(`⚠️  Falta ${admin.envKey} en .env, no creo a "${admin.username}"`);
      continue;
    }
    await User.create({ name: admin.name, username: admin.username, password });
    console.log(`✅ Admin "${admin.username}" creado`);
  }

  if ((await Service.countDocuments()) === 0) {
    await Service.insertMany(services);
    console.log(`✅ ${services.length} servicios cargados`);
  }

  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany(projects);
    console.log(`✅ ${projects.length} proyectos cargados`);
  }

  await mongoose.disconnect();
  console.log('Listo 🎉');
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
