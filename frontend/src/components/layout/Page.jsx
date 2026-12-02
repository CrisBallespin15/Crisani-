import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Transición suave entre páginas: la nueva aparece con un fundido y sube apenas
export default function Page({ children, className = '' }) {
  const reduce = useReducedMotion();

  // Al entrar a una página nueva, empieza desde arriba
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (reduce) return <div className={`page ${className}`}>{children}</div>;

  return (
    <motion.div
      className={`page ${className}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
      exit={{ opacity: 0, transition: { duration: 0.18, ease: 'easeOut' } }}
    >
      {children}
    </motion.div>
  );
}
