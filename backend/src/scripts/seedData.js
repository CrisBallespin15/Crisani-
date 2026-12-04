// Contenido inicial de la web. Se carga en MongoDB con `npm run seed`.
// Después se edita desde el panel de administración.

// envKeys: nombres de variable de entorno donde se busca la contraseña, en orden.
// El primero es el oficial; los demás son los que quedaron cargados en Vercel.
export const admins = [
  { name: 'Cristian', username: 'cristian', envKeys: ['ADMIN_PASSWORD_CRISTIAN', 'PASSWORD_CRISTIAN'] },
  { name: 'Said', username: 'said', envKeys: ['ADMIN_PASSWORD_SAID', 'PASSWORD_SAID'] },
  { name: 'Nico', username: 'nico', envKeys: ['ADMIN_PASSWORD_NICO', 'PASSWORD_NICO', 'PASWORD_NICO'] },
];

export const services = [
  {
    icon: 'web',
    order: 1,
    title: { es: 'Páginas web', en: 'Websites' },
    description: {
      es: 'Sitios rápidos, modernos y adaptados al celu para que tu negocio aparezca en internet.',
      en: 'Fast, modern, mobile-friendly websites so your business shows up online.',
    },
  },
  {
    icon: 'store',
    order: 2,
    title: { es: 'Tiendas online', en: 'Online stores' },
    description: {
      es: 'Catálogos y tiendas para que vendas tus productos las 24 horas.',
      en: 'Catalogs and stores so you can sell your products 24/7.',
    },
  },
  {
    icon: 'system',
    order: 3,
    title: { es: 'Sistemas a medida', en: 'Custom systems' },
    description: {
      es: 'Control de stock, turnos y gestión, pensados para cómo trabaja tu negocio.',
      en: 'Stock control, bookings and management, built around how your business works.',
    },
  },
  {
    icon: 'gym',
    order: 4,
    title: { es: 'Control de socios y cuotas', en: 'Members & fees management' },
    description: {
      es: 'Para clubes, gimnasios, academias o cualquier negocio con socios que pagan una cuota: sabés quién está al día, qué vence y quién entra, todo en un solo lugar.',
      en: 'For clubs, gyms, academies or any business with members who pay a fee: see who is up to date, what is due and who comes in, all in one place.',
    },
  },
  {
    icon: 'support',
    order: 5,
    title: { es: 'Soporte y mantenimiento', en: 'Support & maintenance' },
    description: {
      es: 'Mantenemos tu web o sistema al día y te ayudamos cuando lo necesitás.',
      en: 'We keep your site or system up to date and help you whenever you need it.',
    },
  },
];

export const projects = [
  {
    title: 'Escape1',
    order: 0,
    category: { es: 'Página web', en: 'Website' },
    description: {
      es: 'Web para un taller de escapes de Tucumán: catálogo con fichas de producto, galería de trabajos y pedidos de presupuesto y turnos que llegan armados por WhatsApp. Preparada para aparecer en Google.',
      en: 'Website for an exhaust shop in Tucumán: product catalog, gallery of past work, and quote and booking requests that arrive ready-made on WhatsApp. Built to show up on Google.',
    },
    image: '/img/proyectos/escape1.jpg',
    url: 'https://tallerescape1.com/',
    tags: ['Catálogo de productos', 'Turnos por WhatsApp', 'Aparece en Google'],
  },
  {
    title: 'Infinit Indumentaria',
    order: 1,
    category: { es: 'Tienda online', en: 'Online store' },
    description: {
      es: 'Tienda de ropa de hombre con catálogo, buscador, filtros por categoría, favoritos y carrito. El pedido sale armado por WhatsApp.',
      en: "Men's clothing store with a catalog, search, category filters, favorites and a cart. Orders are sent ready-made through WhatsApp.",
    },
    image: '/img/proyectos/infinit.jpg',
    url: 'https://infinit-indumentaria.netlify.app/',
    tags: ['Catálogo con filtros', 'Carrito', 'Pedidos por WhatsApp'],
  },
  {
    title: 'Control de stock',
    order: 2,
    category: { es: 'Sistema a medida', en: 'Custom system' },
    description: {
      es: 'Stock y caja para una tienda de ropa: vendés desde un carrito con talles y colores, ves cuánto vendiste en el día y le pedís al proveedor por WhatsApp lo que falta.',
      en: "Stock and checkout for a clothing store: sell from a cart with sizes and colors, see the day's sales at a glance and order what's missing from suppliers via WhatsApp.",
    },
    image: '/img/proyectos/control-stock.jpg',
    url: 'https://crisballespin15.github.io/control-stock/',
    demo: true,
    tags: ['Caja con carrito', 'Talles y colores', 'Ventas del día'],
  },
];
