// Logo de Crisani: la "C" es un anillo partido en 3 piezas con la abertura a la derecha.
// Ángulos en grados, en sentido horario desde las 3 en punto. Radio interior = 60 % del exterior.

// Colores de la guía de marca: celeste, azul y violeta
const SEGMENTS = [
  { color: '#52B2D1', from: 38, to: 127 },
  { color: '#3661E0', from: 134, to: 222 },
  { color: '#5741D7', from: 229, to: 318 },
];

function point(r, deg) {
  const rad = (deg * Math.PI) / 180;
  return `${(50 + r * Math.cos(rad)).toFixed(2)} ${(50 + r * Math.sin(rad)).toFixed(2)}`;
}

function segmentPath(from, to, R = 48, r = 48 * 0.6) {
  return `M${point(R, from)} A${R} ${R} 0 0 1 ${point(R, to)} L${point(r, to)} A${r} ${r} 0 0 0 ${point(r, from)} Z`;
}

// mono: la C va de un solo color (como pide la guía para las piezas):
// violeta sobre fondo claro, amarilla sobre fondo oscuro.
export function LogoRing({ size = 40, spin = false, mono = false, className = '' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={`logo-ring ${spin ? 'logo-ring--spin' : ''} ${mono ? 'logo-ring--mono' : ''} ${className}`}
      aria-hidden="true"
    >
      {SEGMENTS.map((s) => (
        <path key={s.color} d={segmentPath(s.from, s.to)} fill={mono ? 'currentColor' : s.color} />
      ))}
    </svg>
  );
}

// Logo completo: anillo + "risani" (+ "Software" opcional)
export default function Logo({ size = 34, withSoftware = true, mono = true }) {
  return (
    <span className="logo" style={{ fontSize: size * 0.82 }}>
      <LogoRing size={size} mono={mono} />
      <span className="logo__word">risani</span>
      {withSoftware && <span className="logo__soft">Software</span>}
    </span>
  );
}
