# Cómo trabajamos en este repo

## La primera vez
```bash
git clone https://github.com/CrisBallespin15/Crisani-.git
cd Crisani-
```

## Cada vez que arrancás algo nuevo
```bash
git checkout main          # te parás en la rama principal
git pull                   # bajás lo último que subieron los demás
git checkout -b nombre-de-tu-rama   # creás tu rama
```

### Nombres de ramas
- `feature/...` → algo nuevo (ej: `feature/seccion-proyectos`)
- `fix/...` → arreglar un error (ej: `fix/menu-celular`)
- `estilo/...` → cambios de diseño (ej: `estilo/colores-header`)

## Guardar y subir tus cambios
```bash
git add .
git commit -m "Agrega sección de proyectos"
git push -u origin nombre-de-tu-rama
```
Después entrás a GitHub y te aparece el botón **"Compare & pull request"**. Abrís el Pull Request y le pedís a otro socio que lo revise.

## Reglas
- **No hacer push directo a `main`.** Todo entra por Pull Request.
- Un Pull Request = una sola cosa (no mezclar 5 cambios distintos).
- Mensajes de commit claros, en español, que digan qué hace el cambio.
- Antes de abrir el PR, probá que la página ande en la compu y en el celu.
- Si hay conflicto con `main`, hacé `git pull origin main` en tu rama y resolvelo antes de pedir revisión.

## Dónde va cada cosa
- **Una página nueva** → componente en `frontend/src/pages/`, ruta en `App.jsx` y link en `NAV_LINKS` (`components/layout/Navbar.jsx`).
- **Textos** → siempre en `frontend/src/i18n/es.js` **y** en `en.js`. No escribas textos sueltos en los componentes.
- **Colores** → variables de `frontend/src/styles/global.css` (`--turq`, `--blue`, `--violet`…).
- **Una ruta nueva de la API** → modelo en `backend/src/models/`, lógica en `controllers/` y ruta en `routes/index.js`.
- **Claves y contraseñas** → solo en `.env`, que nunca se sube. Si agregás una variable nueva, sumala también a `.env.example`.

## Para coordinar
Usamos la pestaña **Issues** de GitHub para anotar tareas. Si vas a hacer una, asignátela así nadie la hace dos veces.
