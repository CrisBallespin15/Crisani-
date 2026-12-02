import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

function Word({ children, progress, range, highlight }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span className={`scroll-text__word ${highlight ? 'scroll-text__word--hl' : ''}`} style={{ opacity }}>
      {children}{' '}
    </motion.span>
  );
}

// Párrafo que se va "encendiendo" palabra por palabra mientras scrolleás.
// Las palabras en `highlights` se pintan con el color de la marca.
export default function ScrollText({ text, highlights = [], className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = text.split(' ');

  return (
    <p ref={ref} className={`scroll-text ${className}`}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        const clean = word.replace(/[.,:;]/g, '');
        return (
          <Word key={i} progress={scrollYProgress} range={[start, end]} highlight={highlights.includes(clean)}>
            {word}
          </Word>
        );
      })}
    </p>
  );
}
