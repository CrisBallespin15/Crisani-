import { motion, useReducedMotion } from 'framer-motion';

// Revela una imagen "destapándola" de arriba hacia abajo cuando entra en pantalla.
// Se usa solo para las capturas de los proyectos.
export default function Reveal({ children, className = '' }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
    >
      {children}
    </motion.div>
  );
}
