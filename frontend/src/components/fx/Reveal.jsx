import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

// Entrada por scroll: el bloque aparece subiendo un poco la primera vez que se ve.
// Se anima siempre (movimiento corto y suave).
export default function Reveal({ as = 'div', delay = 0, y = 28, className, children, ...rest }) {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
