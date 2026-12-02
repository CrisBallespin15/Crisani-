import { useRef } from 'react';

// Tarjeta que se inclina en 3D siguiendo al mouse y tiene un brillo que lo acompaña
export default function TiltCard({ children, className = '', max = 10, ...rest }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    const box = el.getBoundingClientRect();
    const px = (e.clientX - box.left) / box.width; // 0 a 1
    const py = (e.clientY - box.top) / box.height;
    el.style.setProperty('--rx', `${(0.5 - py) * max}deg`);
    el.style.setProperty('--ry', `${(px - 0.5) * max}deg`);
    el.style.setProperty('--gx', `${px * 100}%`);
    el.style.setProperty('--gy', `${py * 100}%`);
  };

  const onLeave = () => {
    const el = ref.current;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <div ref={ref} className={`tilt ${className}`} onPointerMove={onMove} onPointerLeave={onLeave} {...rest}>
      {children}
    </div>
  );
}
