import Page from '../components/layout/Page.jsx';
import Hero from '../sections/Hero.jsx';
import Services from '../sections/Services.jsx';
import Projects from '../sections/Projects.jsx';
import CtaBand from '../sections/CtaBand.jsx';

// Inicio: presentación + adelanto de servicios y proyectos + invitación a escribir
export default function Home() {
  return (
    <Page className="page--home">
      <Hero />
      <Services limit={3} showMore alt />
      <Projects limit={3} showMore />
      <CtaBand />
    </Page>
  );
}
