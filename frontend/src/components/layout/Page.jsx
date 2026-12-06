import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { scrollToTop } from '../fx/SmoothScroll.jsx';

// Transición suave entre páginas: la nueva aparece con un fundido y sube apenas
export default function Page({ children, className = '' }) {
  // Al entrar a una página nueva, empieza desde arriba
  useEffect(() => {
    scrollToTop({ immediate: true });
  }, []);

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
