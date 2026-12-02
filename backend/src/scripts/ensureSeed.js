import User from '../models/User.js';
import Service from '../models/Service.js';
import Project from '../models/Project.js';
import { admins, services, projects } from './seedData.js';

// Carga los datos iniciales si faltan:
//   - crea los admins que no existan (con las contraseñas de ADMIN_PASSWORD_*)
//   - si ADMIN_RESET_PASSWORDS=true, les vuelve a poner esas contraseñas a los que ya existen
//   - carga servicios y proyectos si las colecciones están vacías
// Se llama sola al arrancar la API, así no hace falta correr nada a mano.
export async function ensureSeed({ log = () => {} } = {}) {
  // Con ADMIN_RESET_PASSWORDS=true, las contraseñas de los admins se pisan con las de ADMIN_PASSWORD_*.
  // Sirve si alguien se olvidó la suya. Después hay que borrar esa variable.
  // Acepta "true", "True", " true " (desde el celu es fácil que se cuele una mayúscula o un espacio)
  const reset = /^(true|1|si|sí|yes)$/i.test((process.env.ADMIN_RESET_PASSWORDS || '').trim());
  log(`Admins: reseteo de contraseñas ${reset ? 'ACTIVADO' : 'desactivado'}`);

  for (const admin of admins) {
    const key = admin.envKeys.find((k) => (process.env[k] || '').trim());
    const password = key ? process.env[key].trim() : '';
    const existing = await User.findOne({ username: admin.username }).select('+password');
    if (existing) {
      if (reset && password) {
        existing.password = password;
        await existing.save();
        log(`🔑 Contraseña de "${admin.username}" reseteada`);
      }
      continue;
    }
    if (!password) {
      log(`⚠️  Falta ${admin.envKeys[0]}: no se crea el admin "${admin.username}"`);
      continue;
    }
    await User.create({ name: admin.name, username: admin.username, password });
    log(`✅ Admin "${admin.username}" creado`);
  }

  // Cambio de nombre: "GymControl" pasó a ser "Control de socios y cuotas", para cualquier
  // negocio con socios (no solo gimnasios). Actualiza las versiones viejas que haya en la base.
  const renamed = services.find((sv) => sv.icon === 'gym');
  const oldVersions = await Service.find({
    $or: [{ 'title.es': 'GymControl' }, { 'description.es': /^Para gimnasios:/ }],
  });
  for (const old of oldVersions) {
    old.title = renamed.title;
    old.description = renamed.description;
    await old.save();
    log('✏️  Servicio de socios y cuotas actualizado');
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
