import { Fragment } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Título cuyas palabras suben desde abajo, una tras otra, cuando entra en pantalla
export default function SplitHeading({ text, as = 'h2', className = '' }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const words = text.split(' ');

  return (
    <Tag
      className={`split-heading ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      transition={{ staggerChildren: 0.06 }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="split-heading__mask" aria-hidden="true">
            <motion.span
              className="split-heading__word"
              variants={{
                hidden: reduce ? { y: 0 } : { y: '110%' },
                show: { y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
              }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 && ' '}
        </Fragment>
      ))}
    </Tag>
  );
}
