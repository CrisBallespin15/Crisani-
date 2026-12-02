// Las tres piezas del logo como barra: turquesa, azul y violeta
export default function Tricolor({ className = '' }) {
  return (
    <span className={`tricolor ${className}`} aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}
