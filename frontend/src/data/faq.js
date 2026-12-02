// Preguntas frecuentes del robot.
//
// Cómo agregar una pregunta nueva:
//   1. Copiá un bloque y cambiale el `id`.
//   2. `question`: el texto del botón que se puede tocar.
//   3. `keywords`: palabras que, si aparecen en lo que escribe la persona, llevan a esta respuesta
//      (en minúscula y sin tildes; pueden ser el comienzo de una palabra, ej: "precio" encuentra "precios").
//      Si empieza con "~" es una palabra genérica que suma poco (ej: '~web').
//   4. `answer`: la respuesta. Hablamos de vos ("contanos", "tenés").
//   5. `action` (opcional): un botón debajo de la respuesta. `to` = página de la web, `href` = link externo.
//
// Regla: no inventar precios, plazos ni datos que no sean ciertos.

const DM = 'https://ig.me/m/crisani.software';

export const faq = {
  es: [
    {
      id: 'servicios',
      question: '¿Qué hacen?',
      keywords: ['que hacen', 'a que se dedican', 'servicio', 'ofrecen', '~pagina', '~web', '~sitio'],
      answer:
        'Hacemos páginas web, tiendas online, sistemas a medida (stock, turnos, gestión), control de socios y cuotas, y te damos soporte y mantenimiento.',
      action: { label: 'Ver servicios', to: '/servicios' },
    },
    {
      id: 'precio',
      question: '¿Cuánto cuesta una página web?',
      keywords: ['cuanto', 'cuesta', 'precio', 'sale', 'cobran', 'presupuesto', 'valor', 'costo', 'plata'],
      answer:
        'Depende de lo que necesites: no es lo mismo una página de presentación que una tienda online o un sistema. Contanos tu idea por mensaje directo y te pasamos un presupuesto a medida.',
      action: { label: 'Pedir presupuesto por DM', href: DM },
    },
    {
      id: 'tiempo',
      question: '¿Cuánto tardan?',
      keywords: ['tarda', 'tardan', 'tiempo', 'demora', 'cuando esta', 'plazo', 'semanas', 'rapido', 'urgente'],
      answer:
        'Depende del tamaño del proyecto. Cuando te pasamos el presupuesto te decimos cuánto vamos a tardar, y durante el desarrollo te mostramos avances.',
    },
    {
      id: 'zona',
      question: '¿Trabajan fuera de Tucumán?',
      keywords: ['tucuman', 'fuera', 'otra provincia', 'provincia', 'interior', 'pais', 'argentina', 'remoto', 'a distancia', 'donde estan', 'ubicacion', 'zona', 'trabajan en', 'salta', 'jujuy', 'catamarca', 'santiago', 'cordoba', 'rosario', 'santa fe', 'buenos aires', 'caba', 'mendoza', 'neuquen', 'chaco', 'corrientes', 'misiones', 'la rioja', 'san juan', 'tucu'],
      answer:
        'Sí. Somos de San Miguel de Tucumán, pero trabajamos con negocios de todo el país. Todo se puede coordinar por mensaje.',
    },
    {
      id: 'gym',
      question: '¿Hacen sistemas de socios y cuotas?',
      keywords: ['socio', 'cuota', 'gym', 'gimnasio', 'gymcontrol', 'club', 'academia', 'instituto', 'alumno', 'membresia', 'abono', 'mensualidad', 'escuela de', 'vencimiento'],
      answer:
        'Sí. Sirve para cualquier negocio con socios o alumnos que pagan una cuota: clubes, gimnasios, academias, institutos. Sabés quién está al día, qué vence y quién entra, todo en un solo lugar.',
      action: { label: 'Consultar por el sistema', href: DM },
    },
    {
      id: 'contacto',
      question: '¿Cómo los contacto?',
      keywords: ['contacto', 'contactar', 'hablar con', 'comunic', 'instagram', 'telefono', 'numero', 'whatsapp', 'mail', 'email', 'llamar'],
      answer:
        'La forma más rápida es un mensaje directo a @crisani.software en Instagram. También podés dejarnos tu consulta en la página de contacto.',
      action: { label: 'Escribir por mensaje directo', href: DM },
    },
    {
      id: 'soporte',
      question: '¿Dan soporte después?',
      keywords: ['soporte', 'mantenimiento', 'despues de', 'actualizar', 'cambios', 'arregl', 'falla', 'error', 'se rompe'],
      answer:
        'Sí. Después de publicar seguimos disponibles: mantenemos tu web o sistema al día y te ayudamos cuando lo necesitás.',
    },
    {
      id: 'trabajos',
      question: '¿Puedo ver trabajos que hicieron?',
      keywords: ['trabajos', 'proyectos', 'ejemplos', 'portfolio', 'portafolio', 'hicieron', 'clientes', 'escape1', 'infinit'],
      answer:
        'Claro. Hicimos la web del taller Escape1, la tienda online de Infinit Indumentaria y un sistema de control de stock, entre otros.',
      action: { label: 'Ver proyectos', to: '/proyectos' },
    },
    {
      id: 'tienda',
      question: '¿Hacen tiendas online?',
      keywords: ['tienda', 'vender', 'venta', 'ecommerce', 'e-commerce', 'catalogo', 'carrito', 'productos'],
      answer:
        'Sí. Armamos catálogos y tiendas para que vendas tus productos las 24 horas, por ejemplo con pedidos que llegan armados por WhatsApp.',
    },
    {
      id: 'sistemas',
      question: '¿Hacen sistemas de stock o turnos?',
      keywords: ['sistema', 'stock', 'inventario', 'turno', 'agenda', 'gestion', 'planilla', 'excel', 'reservas'],
      answer:
        'Sí. Hacemos sistemas a medida para dejar las planillas: control de stock, turnos, gestión. Primero entendemos cómo trabajás y después programamos.',
    },
    {
      id: 'nosotros',
      question: '¿Quiénes son?',
      keywords: ['quienes son', 'quien es', 'equipo', 'nombres', 'por que crisani', 'que es crisani', 'que significa', 'utn', 'estudian', 'socios de crisani'],
      answer:
        'Somos Cristian, Said y Nico (por eso Crisani: CRI + SA + NI). Estudiamos programación en la UTN de Tucumán y hacemos todo nosotros, sin intermediarios.',
      action: { label: 'Conocernos', to: '/nosotros' },
    },
  ],

  en: [
    {
      id: 'servicios',
      question: 'What do you do?',
      keywords: ['what do you do', 'service', 'offer', '~website', '~web'],
      answer:
        'We build websites, online stores, custom systems (stock, bookings, management), members & fees management, and we provide support and maintenance.',
      action: { label: 'See services', to: '/servicios' },
    },
    {
      id: 'precio',
      question: 'How much does a website cost?',
      keywords: ['how much', 'cost', 'price', 'pricing', 'quote', 'budget', 'charge'],
      answer:
        "It depends on what you need: a simple website isn't the same as an online store or a system. Tell us your idea by direct message and we'll send you a tailored quote.",
      action: { label: 'Ask for a quote by DM', href: DM },
    },
    {
      id: 'tiempo',
      question: 'How long does it take?',
      keywords: ['how long', 'deadline', 'weeks', 'urgent', 'how fast'],
      answer:
        "It depends on the size of the project. When we send you the quote we tell you how long it'll take, and we share progress along the way.",
    },
    {
      id: 'zona',
      question: 'Do you work outside Tucumán?',
      keywords: ['tucuman', 'outside', 'country', 'argentina', 'remote', 'where are you', 'location', 'province', 'buenos aires', 'cordoba', 'abroad'],
      answer: "Yes. We're based in San Miguel de Tucumán, but we work with businesses all over the country.",
    },
    {
      id: 'gym',
      question: 'Do you build members & fees systems?',
      keywords: ['member', 'fee', 'gym', 'gymcontrol', 'club', 'academy', 'students', 'membership', 'subscription'],
      answer: 'Yes. It works for any business with members or students who pay a fee: clubs, gyms, academies, institutes. See who is up to date, what is due and who comes in, all in one place.',
      action: { label: 'Ask about the system', href: DM },
    },
    {
      id: 'contacto',
      question: 'How do I contact you?',
      keywords: ['contact', 'talk', 'write', 'instagram', 'message', 'phone', 'whatsapp', 'email', 'call'],
      answer:
        'The quickest way is a direct message to @crisani.software on Instagram. You can also leave your inquiry on the contact page.',
      action: { label: 'Send a direct message', href: DM },
    },
    {
      id: 'soporte',
      question: 'Do you offer support afterwards?',
      keywords: ['support', 'maintenance', 'after launch', 'update', 'changes', 'fix', 'bug'],
      answer: 'Yes. After launch we stay available: we keep your site or system up to date and help whenever you need it.',
    },
    {
      id: 'trabajos',
      question: 'Can I see your work?',
      keywords: ['your work', 'projects', 'examples', 'portfolio', 'clients', 'escape1', 'infinit'],
      answer:
        'Sure. We built the website for the Escape1 workshop, the Infinit Indumentaria online store and a stock control system, among others.',
      action: { label: 'See projects', to: '/proyectos' },
    },
    {
      id: 'tienda',
      question: 'Do you build online stores?',
      keywords: ['store', 'shop', 'sell', 'ecommerce', 'e-commerce', 'catalog', 'cart', 'products'],
      answer: 'Yes. We build catalogs and stores so you can sell 24/7, for example with orders that arrive ready-made on WhatsApp.',
    },
    {
      id: 'sistemas',
      question: 'Do you build stock or booking systems?',
      keywords: ['system', 'stock', 'inventory', 'booking', 'appointment', 'management', 'spreadsheet', 'excel'],
      answer:
        'Yes. We build custom systems so you can ditch the spreadsheets: stock control, bookings, management. First we learn how you work, then we code.',
    },
    {
      id: 'nosotros',
      question: 'Who are you?',
      keywords: ['who are you', 'team', 'names', 'what does crisani', 'utn', 'students'],
      answer:
        "We're Cristian, Said and Nico (hence Crisani: CRI + SA + NI). We study programming at UTN Tucumán and do everything ourselves, no middlemen.",
      action: { label: 'Meet us', to: '/nosotros' },
    },
  ],
};

// Preguntas que se muestran apenas se abre el chat
export const starters = ['precio', 'servicios', 'zona', 'gym'];
