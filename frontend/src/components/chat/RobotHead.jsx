// Cabecita del robot (versión chica para el chat)
export default function RobotHead({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <line x1="32" y1="4" x2="32" y2="14" stroke="#cfd9e8" strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="5" r="4" fill="#f7ce53" />
      <rect x="6" y="14" width="52" height="42" rx="16" fill="#fff" />
      <rect x="12" y="20" width="40" height="30" rx="11" fill="#131a39" />
      <ellipse cx="24" cy="33" rx="4" ry="5" fill="#5be3ff" />
      <ellipse cx="40" cy="33" rx="4" ry="5" fill="#5be3ff" />
      <path d="M26 42 q3 3 6 0 t6 0" fill="none" stroke="#5be3ff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
