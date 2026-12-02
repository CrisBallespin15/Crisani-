// Logo de Crisani: la "C" es un anillo partido en 3 piezas con la abertura a la derecha.
// Ángulos en grados, en sentido horario desde las 3 en punto. Radio interior = 60 % del exterior.

const SEGMENTS = [
  { color: '#13B7D4', from: 38, to: 127 },
  { color: '#2D67E6', from: 134, to: 222 },
  { color: '#5248E0', from: 229, to: 318 },
];

function point(r, deg) {
  const rad = (deg * Math.PI) / 180;
  return `${(50 + r * Math.cos(rad)).toFixed(2)} ${(50 + r * Math.sin(rad)).toFixed(2)}`;
}

function segmentPath(from, to, R = 48, r = 48 * 0.6) {
  return `M${point(R, from)} A${R} ${R} 0 0 1 ${point(R, to)} L${point(r, to)} A${r} ${r} 0 0 0 ${point(r, from)} Z`;
}

export function LogoRing({ size = 40, spin = false, className = '' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={`logo-ring ${spin ? 'logo-ring--spin' : ''} ${className}`}
      aria-hidden="true"
    >
      {SEGMENTS.map((s) => (
        <path key={s.color} d={segmentPath(s.from, s.to)} fill={s.color} />
      ))}
    </svg>
  );
}

// Logo completo: anillo + "risani" (+ "Software" opcional)
export default function Logo({ size = 34, withSoftware = true }) {
  return (
    <span className="logo" style={{ fontSize: size * 0.82 }}>
      <LogoRing size={size} />
      <span className="logo__word">risani</span>
      {withSoftware && <span className="logo__soft">Software</span>}
    </span>
  );
}
