import { useEffect, useState } from 'react';
import { api } from '../services/api.js';

// Trae datos de la API. Si el backend no está prendido, usa el contenido por defecto
// para que la web se vea igual mientras desarrollamos.
export function useContent(path, fallback = []) {
  const [data, setData] = useState(fallback);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .get(path)
      .then((res) => {
        if (active && Array.isArray(res) && res.length > 0) setData(res);
      })
      .catch(() => {
        /* backend apagado: se queda el fallback */
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [path]);

  return { data, loading };
}
