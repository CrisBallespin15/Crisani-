import { useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

let lenis = null;

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Vuelve al principio de la página. Hay que pasar por acá para no pelear con el scroll suave.
export function scrollToTop({ immediate = false } = {}) {
  if (lenis) lenis.scrollTo(0, { immediate, force: true });
  else window.scrollTo({ top: 0, behavior: immediate || prefersReduced() ? 'auto' : 'smooth' });
}

// Suaviza los saltos de la rueda del mouse. En celular el deslizamiento táctil sigue siendo el nativo.
export default function SmoothScroll() {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return undefined;
    // lerp: más bajo = más suave (y más lento en frenar); más alto = más directo
    lenis = new Lenis({ autoRaf: true, lerp: 0.1 });
    return () => {
      lenis.destroy();
      lenis = null;
    };
  }, [reduce]);

  return null;
}
