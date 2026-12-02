import Reveal from './Reveal.jsx';

export default function SectionHeader({ kicker, title, subtitle }) {
  return (
    <Reveal className="section-header">
      <span className="kicker">{kicker}</span>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </Reveal>
  );
}
