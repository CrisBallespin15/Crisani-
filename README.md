# Crisani Software — Página web

Página web oficial de **Crisani Software**, empresa de desarrollo de Tucumán, Argentina, fundada por **Cristian, Said y Nico** (CRI + SA + NI).

- Instagram: [@crisani.software](https://instagram.com/crisani.software)
- Contacto: por mensaje directo (DM) en Instagram

## Tecnologías
| Parte | Tecnología |
|---|---|
| Frontend | React 18 + Vite, React Router, Framer Motion |
| Backend | Node.js + Express |
| Base de datos | MongoDB (Mongoose) |
| Hosting | Vercel (frontend y backend en dos proyectos separados) |

## Estructura
```
Crisani-/
├── frontend/                 ← la web (React + Vite)
│   ├── public/               ← favicon y capturas de proyectos (img/proyectos/)
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/       ← Navbar, Footer, ProtectedRoute
│   │   │   └── ui/           ← Logo, Robot, íconos, PageIntro, Tricolor
│   │   │   └── fx/           ← efectos: Magnetic, SplitHeading, ScrollText
│   │   │   └── chat/         ← chat con el robot (RobotChat, RobotHead)
│   │   ├── context/          ← tema claro/oscuro, idioma ES/EN, sesión admin, chat
│   │   ├── data/             ← datos de la empresa, contenido por defecto y faq.js (respuestas del robot)
│   │   ├── hooks/            ← useContent (trae datos de la API)
│   │   ├── i18n/             ← textos en español (es.js) e inglés (en.js)
│   │   ├── pages/            ← una página por ruta (Inicio, Servicios, Proyectos…)
│   │   │   └── admin/        ← login y panel de administración
│   │   ├── sections/         ← bloques que usan las páginas (Hero, Servicios…)
│   │   ├── services/         ← api.js (cliente para el backend)
│   │   └── styles/           ← global.css (colores de la marca)
│   └── vercel.json
│
└── backend/                  ← la API (Express + MongoDB)
    ├── api/index.js          ← entrada para Vercel
    ├── src/
    │   ├── config/           ← conexión a MongoDB
    │   ├── controllers/      ← lógica de cada ruta
    │   ├── middleware/       ← auth (JWT) y manejo de errores
    │   ├── models/           ← User, Service, Project, Post, Message
    │   ├── routes/           ← definición de rutas /api/...
    │   ├── scripts/          ← seed (datos iniciales y admins)
    │   ├── app.js            ← arma la app de Express
    │   └── index.js          ← arranca el servidor en local
    └── vercel.json
```

## Correrlo en tu compu

**Requisitos:** Node.js 18 o más nuevo, y una base MongoDB. Puede ser local o gratis en [MongoDB Atlas](https://www.mongodb.com/atlas).

```bash
# 1. Instalar dependencias de las dos partes
npm run install:all

# 2. Configurar el backend
cp backend/.env.example backend/.env    # y completá MONGODB_URI, JWT_SECRET y las contraseñas

# 3. Cargar datos iniciales (servicios, proyectos y los 3 admins)
npm run seed

# 4. Levantar todo (en dos terminales)
npm run dev:back     # API en http://localhost:4000/api
npm run dev:front    # Web en http://localhost:5173
```

> La web funciona aunque el backend esté apagado: muestra el contenido por defecto (`frontend/src/data/defaultContent.js`). El formulario, el blog y el panel sí necesitan el backend.

**Panel de administración:** http://localhost:5173/admin. Los usuarios son `cristian`, `said` y `nico`, con las contraseñas que pusieron en el `.env`.

## Publicar en Vercel
Se crean **dos proyectos** en Vercel desde este mismo repo:

### 1. Backend
1. En [vercel.com](https://vercel.com) entrá con GitHub, hacé clic en **Add New → Project** e importá `Crisani-`.
2. En **Root Directory** elegí `backend`. En **Framework Preset**, **Other** (aunque Vercel sugiera Express).
3. En **Environment Variables** cargá `MONGODB_URI`, `JWT_SECRET` y `ADMIN_PASSWORD_CRISTIAN`, `ADMIN_PASSWORD_SAID`, `ADMIN_PASSWORD_NICO`. La primera vez que arranca crea los 3 admins y carga los servicios y proyectos.
4. **Deploy**. Te da una URL, por ejemplo `https://crisani-api.vercel.app`.
5. En MongoDB Atlas → **Network Access**, permití `0.0.0.0/0`, porque Vercel no tiene una IP fija.

### 2. Frontend
1. **Add New → Project** de nuevo, con el mismo repo.
2. En **Root Directory** elegí `frontend`. El Framework Preset se detecta solo: **Vite**.
3. **Deploy**. No hace falta ninguna variable: `frontend/vercel.json` redirige todo lo que empieza con `/api` al backend (`https://crisani-api.vercel.app`). Si el backend cambia de dirección, actualizala en ese archivo.

Desde ahí, cada push a `main` publica la web automáticamente, y cada Pull Request tiene su propia URL de vista previa.

## Me olvidé la contraseña del panel
1. En Vercel → proyecto **crisani-api** → **Settings → Environment Variables**, cambiá `ADMIN_PASSWORD_<NOMBRE>` por una contraseña nueva.
2. Agregá la variable `ADMIN_RESET_PASSWORDS` con el valor `true`.
3. **Deployments** → los tres puntitos del último → **Redeploy**.
4. Entrá al panel con la contraseña nueva.
5. Borrá `ADMIN_RESET_PASSWORDS` (si no, cada vez que arranca vuelve a pisar las contraseñas).

## Aviso por email cuando llega una consulta
Usa Resend (gratis, 100 emails por día).
1. Creá una cuenta en https://resend.com con el email donde querés recibir los avisos.
2. **API Keys → Create API Key** (permiso "Sending access") y copiala.
3. En Vercel → **crisani-api** → Environment Variables: `RESEND_API_KEY` = la key, `NOTIFY_EMAIL` = ese mismo email. **Redeploy**.
Sin dominio propio, Resend solo manda al email de la cuenta. Con dominio verificado se pueden poner varios.

## Aviso por WhatsApp cuando llega una consulta
Usa CallMeBot (gratis, uso personal). Cada uno activa su número:
1. Agendá el número del bot que figura en https://www.callmebot.com/blog/free-api-whatsapp-messages/
2. Mandale por WhatsApp: `I allow callmebot to send me messages`
3. Te responde con tu **apikey**.
4. En Vercel → **crisani-api** → Environment Variables, en `WHATSAPP_NOTIFY` poné `+549381XXXXXXX:APIKEY` (varios separados por coma) y hacé **Redeploy**.

## Chat del robot
El robot responde con las preguntas de `frontend/src/data/faq.js` (en español y en inglés).
No usa inteligencia artificial: busca palabras clave en lo que escribe la persona.
Para que sepa responder algo nuevo, agregá una pregunta en ese archivo; las instrucciones están arriba de todo.
Regla: no inventar precios, plazos ni datos que no sean ciertos.

## Cómo colaborar
Leé [`CONTRIBUTING.md`](CONTRIBUTING.md). Resumen: ramas → Pull Request → revisión de otro socio → `main`.

## Equipo
| Socio | GitHub |
|---|---|
| Cristian | [@CrisBallespin15](https://github.com/CrisBallespin15) |
| Said | [@SaidJG22](https://github.com/SaidJG22) |
| Nico | [@nico-git7](https://github.com/nico-git7) |
