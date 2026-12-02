// Configuración de cada sección del panel: qué campos tiene el formulario.
// Los nombres con punto (ej. "title.es") son campos anidados en la base de datos.

const ICONS = ['web', 'store', 'system', 'gym', 'support'];

export const resources = {
  services: {
    label: 'Servicios',
    endpoint: '/services',
    listTitle: (item) => item.title?.es,
    empty: { title: { es: '', en: '' }, description: { es: '', en: '' }, icon: 'web', order: 0, published: true },
    fields: [
      { name: 'title.es', label: 'Título (español)', required: true },
      { name: 'title.en', label: 'Título (inglés)' },
      { name: 'description.es', label: 'Descripción (español)', type: 'textarea', required: true },
      { name: 'description.en', label: 'Descripción (inglés)', type: 'textarea' },
      { name: 'icon', label: 'Ícono', type: 'select', options: ICONS },
      { name: 'order', label: 'Orden', type: 'number' },
      { name: 'published', label: 'Publicado', type: 'checkbox' },
    ],
  },

  projects: {
    label: 'Proyectos',
    endpoint: '/projects',
    listTitle: (item) => item.title,
    empty: {
      title: '',
      category: { es: '', en: '' },
      description: { es: '', en: '' },
      image: '',
      url: '',
      demo: false,
      tags: [],
      order: 0,
      published: true,
    },
    fields: [
      { name: 'title', label: 'Nombre del proyecto', required: true },
      { name: 'category.es', label: 'Categoría (español)', required: true },
      { name: 'category.en', label: 'Categoría (inglés)' },
      { name: 'description.es', label: 'Descripción (español)', type: 'textarea', required: true },
      { name: 'description.en', label: 'Descripción (inglés)', type: 'textarea' },
      { name: 'image', label: 'URL de la captura' },
      { name: 'url', label: 'Link al proyecto' },
      { name: 'demo', label: 'Es una demo (no es un cliente real)', type: 'checkbox' },
      { name: 'tags', label: 'Etiquetas (separadas por coma)', type: 'tags' },
      { name: 'order', label: 'Orden', type: 'number' },
      { name: 'published', label: 'Publicado', type: 'checkbox' },
    ],
  },

  posts: {
    label: 'Blog',
    endpoint: '/posts',
    listTitle: (item) => item.title?.es,
    empty: {
      slug: '',
      title: { es: '', en: '' },
      excerpt: { es: '', en: '' },
      content: { es: '', en: '' },
      cover: '',
      author: '',
      published: false,
    },
    fields: [
      { name: 'slug', label: 'Slug (la URL, ej: por-que-tener-web)', required: true },
      { name: 'title.es', label: 'Título (español)', required: true },
      { name: 'title.en', label: 'Título (inglés)' },
      { name: 'excerpt.es', label: 'Resumen (español)', type: 'textarea' },
      { name: 'excerpt.en', label: 'Resumen (inglés)', type: 'textarea' },
      { name: 'content.es', label: 'Contenido (español) — dejá una línea en blanco entre párrafos', type: 'textarea', rows: 10, required: true },
      { name: 'content.en', label: 'Contenido (inglés)', type: 'textarea', rows: 10 },
      { name: 'cover', label: 'URL de la imagen de portada' },
      { name: 'author', label: 'Autor' },
      { name: 'published', label: 'Publicado', type: 'checkbox' },
    ],
  },
};

// Lee un campo anidado: getPath({ a: { b: 1 } }, 'a.b') → 1
export const getPath = (obj, path) => path.split('.').reduce((o, k) => o?.[k], obj);

// Devuelve una copia con el campo anidado cambiado
export function setPath(obj, path, value) {
  const [key, ...rest] = path.split('.');
  if (rest.length === 0) return { ...obj, [key]: value };
  return { ...obj, [key]: setPath(obj?.[key] || {}, rest.join('.'), value) };
}
