import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const EASE = [0.76, 0, 0.24, 1];

// Cortina de color que barre la pantalla al cambiar de página (no se muestra en la primera carga)
export default function PageCurtain() {
  const { pathname } = useLocation();
  const mounted = useRef(false);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    setRun((n) => n + 1);
  }, [pathname]);

  if (!run) return null;

  const sweep = { y: ['100%', '0%', '0%', '-100%'] };
  const times = [0, 0.42, 0.58, 1];

  return (
    <div className="curtain" key={run} aria-hidden="true">
      <motion.div
        className="curtain__layer curtain__layer--back"
        initial={{ y: '100%' }}
        animate={sweep}
        transition={{ duration: 0.95, times, ease: EASE }}
      />
      <motion.div
        className="curtain__layer"
        initial={{ y: '100%' }}
        animate={sweep}
        transition={{ duration: 0.95, times, ease: EASE, delay: 0.07 }}
      />
    </div>
  );
}
