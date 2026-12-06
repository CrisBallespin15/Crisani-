import { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';

// Inclina el contenido en 3D siguiendo al mouse y mueve un reflejo de luz encima.
// En pantallas táctiles no hace nada.
export default function Tilt({ children, max = 7, className = '' }) {
  const ref = useRef(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const lit = useMotionValue(0);
  const spring = { stiffness: 170, damping: 20, mass: 0.4 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);
  const glow = useSpring(lit, { stiffness: 120, damping: 20 });

  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const gx = useTransform(sx, (v) => `${v * 100}%`);
  const gy = useTransform(sy, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.3), transparent 55%)`;

  const onMove = (e) => {
    if (e.pointerType === 'touch') return;
    const box = ref.current?.getBoundingClientRect();
    if (!box) return;
    px.set((e.clientX - box.left) / box.width);
    py.set((e.clientY - box.top) / box.height);
    lit.set(1);
  };

  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
    lit.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`tilt ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
      <motion.span className="tilt__glare" style={{ background: glare, opacity: glow }} aria-hidden="true" />
    </motion.div>
  );
}
