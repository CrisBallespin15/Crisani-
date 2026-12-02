// Íconos SVG simples (trazo), sin librerías externas
const paths = {
  web: 'M3 5h18v14H3z M3 9h18 M6.5 7h.01 M9 7h.01',
  store: 'M4 7h16l-1.5 12h-13z M8 7a4 4 0 0 1 8 0',
  system: 'M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 16.5h7 M16.5 13v7',
  gym: 'M3 10v4 M6 7v10 M18 7v10 M21 10v4 M6 12h12',
  support: 'M4 13a8 8 0 0 1 16 0 M4 13v3a2 2 0 0 0 2 2h1v-6H6 M20 13v3a2 2 0 0 1-2 2h-1v-6h1 M17 18c0 2-2 3-5 3',
  instagram: 'M4 4h16v16H4z M12 8.5a3.5 3.5 0 1 1 0 7a3.5 3.5 0 0 1 0-7 M17 7h.01',
  sun: 'M12 8a4 4 0 1 1 0 8a4 4 0 0 1 0-8 M12 2v2 M12 20v2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M2 12h2 M20 12h2 M4.9 19.1l1.4-1.4 M17.7 6.3l1.4-1.4',
  moon: 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z',
  arrow: 'M5 12h14 M13 6l6 6l-6 6',
  menu: 'M4 7h16 M4 12h16 M4 17h16',
  close: 'M6 6l12 12 M18 6L6 18',
  external: 'M14 4h6v6 M20 4l-9 9 M18 14v6H4V6h6',
  send: 'M4 12l16-8-6 16-3-7z M11 13l9-9',
  arrowUp: 'M12 19V5 M6 11l6-6l6 6',
  lock: 'M6 11h12v9H6z M8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  school: 'M2 9l10-5l10 5l-10 5z M6 11v5c3 2 9 2 12 0v-5',
};

export default function Icon({ name, size = 24, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={paths[name] || paths.web} />
    </svg>
  );
}
