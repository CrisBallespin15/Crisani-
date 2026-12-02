// Encabezado de cada página: título grande + bajada
export default function PageIntro({ title, intro }) {
  return (
    <header className="page-intro container">
      <h1 className="page-intro__title">{title}</h1>
      {intro && <p className="page-intro__text">{intro}</p>}
    </header>
  );
}
