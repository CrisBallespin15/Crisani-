import User from '../models/User.js';
import Service from '../models/Service.js';
import Project from '../models/Project.js';
import { admins, services, projects } from './seedData.js';

// Carga los datos iniciales si faltan:
//   - crea los admins que no existan (con las contraseñas de ADMIN_PASSWORD_*)
//   - carga servicios y proyectos si las colecciones están vacías
// Se llama sola al arrancar la API, así no hace falta correr nada a mano.
export async function ensureSeed({ log = () => {} } = {}) {
  for (const admin of admins) {
    if (await User.exists({ username: admin.username })) continue;
    const password = process.env[admin.envKey];
    if (!password) {
      log(`⚠️  Falta ${admin.envKey}: no se crea el admin "${admin.username}"`);
      continue;
    }
    await User.create({ name: admin.name, username: admin.username, password });
    log(`✅ Admin "${admin.username}" creado`);
  }

  if ((await Service.countDocuments()) === 0) {
    await Service.insertMany(services);
    log(`✅ ${services.length} servicios cargados`);
  }

  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany(projects);
    log(`✅ ${projects.length} proyectos cargados`);
  }
}
