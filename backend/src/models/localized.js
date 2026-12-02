// Texto en dos idiomas: { es: '...', en: '...' }
export const localized = (required = false) => ({
  es: { type: String, required, trim: true },
  en: { type: String, trim: true, default: '' },
});
