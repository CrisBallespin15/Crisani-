// Busca la mejor respuesta del banco de preguntas para lo que escribió la persona.
// No usa inteligencia artificial: compara palabras clave.

// "¿Cuánto SALE?" -> "cuanto sale"
export function normalize(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // saca tildes
    .replace(/[^a-z0-9ñ\s-]/g, ' ') // saca signos
    .replace(/\s+/g, ' ')
    .trim();
}

const GREETING = /^(hola|holi|buenas|buen dia|buenos dias|buenas tardes|buenas noches|hey|hi|hello|que tal)\b/;
const THANKS = /\b(gracias|grax|genial|perfecto|buenisimo|thanks|thank you|great)\b/;

// Devuelve { type: 'answer', item } | { type: 'greeting' } | { type: 'thanks' } | { type: 'fallback' }
export function findAnswer(text, items) {
  const input = normalize(text);
  if (!input) return { type: 'fallback' };
  const words = input.split(' ');
  const padded = ` ${input} `;

  let best = null;
  let bestScore = 0;

  for (const item of items) {
    let score = 0;
    for (const raw of item.keywords) {
      // Una palabra que empieza con "~" es genérica: suma poco (sirve solo si no hay nada mejor)
      const weak = raw.startsWith('~');
      const keyword = normalize(weak ? raw.slice(1) : raw);
      if (!keyword) continue;
      let points = 0;
      if (keyword.includes(' ')) {
        // Frase: tiene que aparecer entera. Cuenta más que una palabra suelta.
        if (padded.includes(` ${keyword}`)) points = 2;
      } else if (words.some((w) => w.startsWith(keyword))) {
        // Palabra: tiene que ser el comienzo de alguna palabra ("precio" encuentra "precios",
        // pero "ver" no encuentra "vender")
        points = 1;
      }
      score += weak ? points * 0.25 : points;
    }
    if (score > bestScore) {
      best = item;
      bestScore = score;
    }
  }

  if (best) return { type: 'answer', item: best };
  if (GREETING.test(input)) return { type: 'greeting' };
  if (THANKS.test(input)) return { type: 'thanks' };
  return { type: 'fallback' };
}
