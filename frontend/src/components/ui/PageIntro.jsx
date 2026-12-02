import SplitHeading from '../fx/SplitHeading.jsx';

// Encabezado de cada página: título grande que entra palabra por palabra + bajada
export default function PageIntro({ title, intro }) {
  return (
    <header className="page-intro container">
      <SplitHeading as="h1" text={title} className="page-intro__title" />
      {intro && <p className="page-intro__text">{intro}</p>}
    </header>
  );
}
