// Textos de la política de privacidad y de los términos y condiciones.
// Si cambian algo, actualizá también la fecha de `updated`.
// Antes de publicarlos como definitivos conviene que los revise un abogado.
//
// Cada sección: { h: título, p: [párrafos], list: [ítems], note: texto destacado, link: { label, to | href } }

const AAIP_LEGEND =
  'LA AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.';

const WHO_ES =
  'Crisani Software, el equipo formado por Cristian, Said y Nico, de San Miguel de Tucumán, Argentina. Nos podés escribir por mensaje directo en Instagram a @crisani.software.';
const WHO_EN =
  'Crisani Software, the team made up of Cristian, Said and Nico, based in San Miguel de Tucumán, Argentina. You can reach us by direct message on Instagram at @crisani.software.';

export const privacy = {
  es: {
    title: 'Política de privacidad',
    updated: 'Última actualización: 2 de diciembre de 2026',
    intro:
      'Cuidamos los datos que nos dejás. Acá te contamos qué datos juntamos, para qué los usamos y qué derechos tenés, según la Ley 25.326 de Protección de Datos Personales.',
    sections: [
      { h: 'Quién es responsable de tus datos', p: [WHO_ES] },
      {
        h: 'Qué datos juntamos',
        list: [
          'Si usás el formulario de contacto: tu nombre, tu email o usuario de Instagram, el nombre de tu negocio (si lo ponés) y el mensaje que nos escribís.',
          'No pedimos datos sensibles ni datos de pago.',
          'El chat con el robot funciona solo en tu navegador: lo que le escribís no se guarda ni nos llega.',
        ],
      },
      {
        h: 'Para qué los usamos',
        p: [
          'Solo para responder tu consulta y, si hacemos un proyecto juntos, para coordinarlo. No te vamos a mandar publicidad y no vendemos, alquilamos ni compartimos tus datos con nadie.',
        ],
      },
      {
        h: 'Dónde se guardan',
        p: [
          'Las consultas del formulario se guardan en una base de datos de MongoDB Atlas, y la web funciona en servidores de Vercel. Estos servicios pueden tener servidores fuera de Argentina, así que tus datos pueden quedar almacenados en otro país.',
          'Solo los tres integrantes de Crisani pueden ver las consultas, con usuario y contraseña.',
          'Cuando llega una consulta, nos avisamos a nuestro email y/o WhatsApp usando servicios de notificaciones (Resend y CallMeBot). El aviso incluye lo que escribiste en el formulario.',
        ],
      },
      {
        h: 'Cuánto tiempo los guardamos',
        p: [
          'Mientras nos sirvan para responderte o para el proyecto que hagamos juntos. Podés pedirnos que los borremos cuando quieras.',
        ],
      },
      {
        h: 'Tus derechos',
        p: [
          'Podés pedirnos ver tus datos, corregirlos o borrarlos escribiéndonos por mensaje directo.',
          'Tenés derecho a acceder a tus datos en forma gratuita a intervalos no inferiores a seis meses, salvo que acredites un interés legítimo, según el artículo 14, inciso 3 de la Ley 25.326.',
        ],
        note: AAIP_LEGEND,
        link: { label: 'Sitio de la AAIP', href: 'https://www.argentina.gob.ar/aaip' },
      },
      {
        h: 'Cookies y lo que se guarda en tu navegador',
        p: [
          'No usamos cookies de publicidad ni de seguimiento. La web solo guarda en tu navegador si elegiste modo claro u oscuro y el idioma. Si sos parte del equipo, también guarda tu sesión del panel.',
        ],
      },
      {
        h: 'Cambios en esta política',
        p: ['Si la cambiamos, vas a ver la versión nueva en esta misma página, con la fecha actualizada.'],
      },
    ],
  },
  en: {
    title: 'Privacy policy',
    updated: 'Last updated: December 2, 2026',
    intro:
      'We take care of the data you share with us. Here we explain what we collect, why, and what your rights are under Argentina’s Personal Data Protection Law No. 25.326.',
    sections: [
      { h: 'Who is responsible for your data', p: [WHO_EN] },
      {
        h: 'What we collect',
        list: [
          'If you use the contact form: your name, your email or Instagram username, your business name (if you add it) and your message.',
          'We do not ask for sensitive data or payment details.',
          'The robot chat runs only in your browser: what you type is not stored and does not reach us.',
        ],
      },
      {
        h: 'What we use it for',
        p: [
          'Only to answer your inquiry and, if we work together, to coordinate the project. We will not send you advertising and we do not sell, rent or share your data with anyone.',
        ],
      },
      {
        h: 'Where it is stored',
        p: [
          'Contact form inquiries are stored in a MongoDB Atlas database, and the website runs on Vercel servers. These services may have servers outside Argentina, so your data may be stored in another country.',
          'Only the three members of Crisani can see inquiries, with a username and password.',
          'When an inquiry arrives, we notify ourselves by email and/or WhatsApp through notification services (Resend and CallMeBot). The notice includes what you wrote in the form.',
        ],
      },
      {
        h: 'How long we keep it',
        p: ['As long as it helps us answer you or run our project together. You can ask us to delete it at any time.'],
      },
      {
        h: 'Your rights',
        p: [
          'You can ask us to see, correct or delete your data by sending us a direct message.',
          'You may access your data free of charge at intervals of no less than six months, unless you show a legitimate interest, as set out in article 14, section 3 of Law 25.326.',
        ],
        note: AAIP_LEGEND,
        link: { label: 'AAIP website', href: 'https://www.argentina.gob.ar/aaip' },
      },
      {
        h: 'Cookies and browser storage',
        p: [
          'We do not use advertising or tracking cookies. The site only stores your light/dark mode and language choice in your browser. Team members also keep their admin panel session.',
        ],
      },
      {
        h: 'Changes to this policy',
        p: ['If we change it, you will see the new version on this page with the updated date.'],
      },
    ],
  },
};

export const terms = {
  es: {
    title: 'Términos y condiciones',
    updated: 'Última actualización: 2 de diciembre de 2026',
    intro: 'Estos términos explican cómo funciona este sitio. Al usarlo, aceptás estas condiciones.',
    sections: [
      { h: 'Quiénes somos', p: [WHO_ES] },
      {
        h: 'Para qué es este sitio',
        p: [
          'Para mostrar lo que hacemos y que nos puedas contactar. A través de la web no se venden productos ni se contratan servicios: cada proyecto se acuerda directamente con nosotros.',
        ],
      },
      {
        h: 'Precios y plazos',
        p: [
          'La información de la web y las respuestas del robot son orientativas. El precio, los plazos y lo que incluye cada proyecto se definen en el presupuesto que te pasamos y en lo que acordemos por escrito.',
        ],
      },
      {
        h: 'El chat con el robot',
        p: [
          'El robot responde de forma automática con un conjunto de preguntas frecuentes. Sus respuestas no son una oferta ni un compromiso: para cualquier decisión, consultanos directamente.',
        ],
      },
      {
        h: 'Proyectos que mostramos',
        p: [
          'Los proyectos de clientes del portfolio se muestran con su permiso. Las marcas y contenidos de esos proyectos son de sus dueños.',
        ],
      },
      {
        h: 'Propiedad intelectual',
        p: [
          'El nombre Crisani, el logo, el robot, los textos y el diseño de este sitio son de Crisani Software. No los copies ni los uses sin nuestro permiso.',
        ],
      },
      {
        h: 'Links a otros sitios',
        p: [
          'La web tiene links a otras páginas, como Instagram o los sitios de nuestros clientes. No somos responsables de su contenido ni de sus políticas.',
        ],
      },
      {
        h: 'Tus datos',
        p: ['Lo que hacemos con los datos que nos dejás está explicado en la política de privacidad.'],
        link: { label: 'Ver la política de privacidad', to: '/privacidad' },
      },
      {
        h: 'Cambios',
        p: ['Podemos actualizar estos términos. La versión vigente es siempre la que está publicada en esta página.'],
      },
      {
        h: 'Ley aplicable',
        p: [
          'Estos términos se rigen por las leyes de la República Argentina. Ante cualquier conflicto intervienen los tribunales ordinarios de San Miguel de Tucumán, sin perjuicio de los derechos que te correspondan como consumidor.',
        ],
      },
    ],
  },
  en: {
    title: 'Terms and conditions',
    updated: 'Last updated: December 2, 2026',
    intro: 'These terms explain how this site works. By using it, you accept these conditions.',
    sections: [
      { h: 'Who we are', p: [WHO_EN] },
      {
        h: 'What this site is for',
        p: [
          'To show what we do and let you contact us. No products are sold and no services are contracted through the website: every project is agreed directly with us.',
        ],
      },
      {
        h: 'Prices and timelines',
        p: [
          'The information on the site and the robot’s answers are for guidance only. Price, timeline and scope of each project are set in the quote we send you and in what we agree in writing.',
        ],
      },
      {
        h: 'The robot chat',
        p: [
          'The robot answers automatically from a set of frequently asked questions. Its answers are not an offer or a commitment: for any decision, ask us directly.',
        ],
      },
      {
        h: 'Projects we show',
        p: ['Client projects in our portfolio are shown with their permission. Their brands and content belong to their owners.'],
      },
      {
        h: 'Intellectual property',
        p: [
          'The Crisani name, logo, robot, texts and design of this site belong to Crisani Software. Please do not copy or use them without our permission.',
        ],
      },
      {
        h: 'Links to other sites',
        p: ['The site links to other pages, such as Instagram or our clients’ websites. We are not responsible for their content or policies.'],
      },
      {
        h: 'Your data',
        p: ['How we handle the data you share is explained in our privacy policy.'],
        link: { label: 'Read the privacy policy', to: '/privacidad' },
      },
      {
        h: 'Changes',
        p: ['We may update these terms. The version in force is always the one published on this page.'],
      },
      {
        h: 'Governing law',
        p: [
          'These terms are governed by the laws of Argentina. Any dispute will be handled by the ordinary courts of San Miguel de Tucumán, without prejudice to your rights as a consumer.',
        ],
      },
    ],
  },
};
