import { useEffect } from 'react';
import SplitHeading from '../fx/SplitHeading.jsx';

// Encabezado de cada página: título grande que entra palabra por palabra + bajada
export default function PageIntro({ title, intro }) {
  // Título de la pestaña del navegador: "Servicios · Crisani Software"
  useEffect(() => {
    document.title = `${title} · Crisani Software`;
  }, [title]);

  return (
    <header className="page-intro container">
      <SplitHeading as="h1" text={title} className="page-intro__title" />
      {intro && <p className="page-intro__text">{intro}</p>}
    </header>
  );
}
