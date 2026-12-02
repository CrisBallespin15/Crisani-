import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

// Robot mascota de Crisani: blanco, flotante, con propulsor, cara de pantalla oscura,
// ojos celestes que siguen al mouse, antena que cambia entre los 3 colores del logo
// y la C de Crisani en el pecho. Al pasar el mouse se pone contento y saluda.

export default function Robot({ size = 360, message }) {
  const ref = useRef(null);
  const [eye, setEye] = useState({ x: 0, y: 0 });
  const [happy, setHappy] = useState(false);
  const [waving, setWaving] = useState(true);

  // Los ojos miran hacia el mouse
  useEffect(() => {
    const onMove = (e) => {
      const box = ref.current?.getBoundingClientRect();
      if (!box) return;
      const cx = box.left + box.width / 2;
      const cy = box.top + box.height * 0.32;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const max = 6;
      setEye({ x: (dx / dist) * Math.min(max, dist / 40), y: (dy / dist) * Math.min(max, dist / 40) });
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // Saluda al aparecer y después cada tanto
  useEffect(() => {
    const first = setTimeout(() => setWaving(false), 2600);
    const loop = setInterval(() => {
      setWaving(true);
      setTimeout(() => setWaving(false), 2400);
    }, 9000);
    return () => {
      clearTimeout(first);
      clearInterval(loop);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="robot"
      style={{ width: size }}
      onMouseEnter={() => {
        setHappy(true);
        setWaving(true);
      }}
      onMouseLeave={() => {
        setHappy(false);
        setWaving(false);
      }}
    >
      {message && (
        <motion.div
          className="robot__bubble"
          initial={{ opacity: 0, scale: 0.6, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 1, type: 'spring', stiffness: 200 }}
        >
          {message}
        </motion.div>
      )}

      <svg viewBox="0 0 300 380" className="robot__svg" role="img" aria-label="Robot de Crisani">
        <defs>
          <linearGradient id="rb-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#d9e2f0" />
          </linearGradient>
          <linearGradient id="rb-flame" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6A95FF" />
            <stop offset="0.5" stopColor="#13B7D4" />
            <stop offset="1" stopColor="#13B7D4" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="rb-glow">
            <stop offset="0" stopColor="#5BE3FF" />
            <stop offset="1" stopColor="#13B7D4" />
          </radialGradient>
        </defs>

        <g className="robot__float">
          {/* Antena */}
          <line x1="150" y1="58" x2="150" y2="22" stroke="#cfd9e8" strokeWidth="6" strokeLinecap="round" />
          <circle cx="150" cy="18" r="11" className="robot__antenna" />

          {/* Cabeza */}
          <rect x="70" y="55" width="160" height="125" rx="48" fill="url(#rb-body)" />
          <rect x="88" y="73" width="124" height="89" rx="34" fill="#0B1626" />

          {/* Ojos */}
          <g transform={`translate(${eye.x} ${eye.y})`}>
            {happy ? (
              <>
                <path d="M110 122 l12 -12 l12 12" className="robot__eye-happy" />
                <path d="M166 122 l12 -12 l12 12" className="robot__eye-happy" />
              </>
            ) : (
              <g className="robot__eyes">
                <ellipse cx="122" cy="113" rx="11" ry="14" fill="url(#rb-glow)" />
                <ellipse cx="178" cy="113" rx="11" ry="14" fill="url(#rb-glow)" />
              </g>
            )}
            {/* Boca: onda de sonido */}
            <path className="robot__mouth" d="M128 142 q5 -6 11 0 t11 0 t11 0 t11 0" />
          </g>

          {/* Brazos (se dibujan antes del cuerpo para que queden "pegados" detrás) */}
          <rect x="72" y="200" width="28" height="72" rx="14" fill="url(#rb-body)" />
          <g className={`robot__arm ${waving ? 'robot__arm--wave' : ''}`}>
            <rect x="200" y="200" width="28" height="72" rx="14" fill="url(#rb-body)" />
          </g>

          {/* Cuerpo */}
          <rect x="95" y="190" width="110" height="105" rx="40" fill="url(#rb-body)" />
          {/* C de Crisani en el pecho */}
          <g transform="translate(125 218) scale(0.5)">
            <path d="M87.82 79.55 A48 48 0 0 1 21.11 88.33 L32.67 73.00 A28.80 28.80 0 0 0 72.69 67.73 Z" fill="#13B7D4" />
            <path d="M16.66 84.53 A48 48 0 0 1 14.33 17.88 L28.60 30.73 A28.80 28.80 0 0 0 29.99 70.72 Z" fill="#2D67E6" />
            <path d="M18.51 13.77 A48 48 0 0 1 85.67 17.88 L71.40 30.73 A28.80 28.80 0 0 0 31.11 28.26 Z" fill="#5248E0" />
          </g>

          {/* Propulsor */}
          <rect x="128" y="292" width="44" height="18" rx="8" fill="#9DB0C8" />
          <path className="robot__flame" d="M134 310 Q150 372 166 310 Z" fill="url(#rb-flame)" />
        </g>

        {/* Sombra */}
        <ellipse className="robot__shadow" cx="150" cy="368" rx="60" ry="8" />
      </svg>
    </div>
  );
}
