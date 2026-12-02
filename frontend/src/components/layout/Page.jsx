import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.76, 0, 0.24, 1];

// Cada página entra con una "cortina" azul que se levanta,
// y al salir la cortina vuelve a bajar.
export default function Page({ children, className = '' }) {
  const reduce = useReducedMotion();

  // Al entrar a una página nueva, empieza desde arriba
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (reduce) return <div className={`page ${className}`}>{children}</div>;

  return (
    <>
      <motion.div
        className="curtain curtain--in"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        aria-hidden="true"
      />
      <motion.div
        className="curtain curtain--out"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
        aria-hidden="true"
      />
      <motion.div
        className={`page ${className}`}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
