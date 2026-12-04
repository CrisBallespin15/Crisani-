// Banderas dibujadas en SVG (los emojis de banderas no se ven en Windows)
export default function Flag({ code, size = 20 }) {
  const w = size;
  const h = Math.round((size * 2) / 3);

  if (code === 'es') {
    // Argentina: celeste, blanco, celeste y el sol en el medio
    return (
      <svg className="flag" width={w} height={h} viewBox="0 0 30 20" aria-hidden="true">
        <rect width="30" height="20" fill="#74acdf" />
        <rect y="6.67" width="30" height="6.67" fill="#fff" />
        <circle cx="15" cy="10" r="2.2" fill="#f6b40e" stroke="#85340a" strokeWidth="0.4" />
      </svg>
    );
  }

  // Estados Unidos: 13 franjas y el cuadro azul con estrellas (simplificado)
  const stripes = Array.from({ length: 13 }, (_, i) => i);
  const stars = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 5; c++) stars.push([1.4 + c * 2.5, 1.4 + r * 2.3]);
  }
  return (
    <svg className="flag" width={w} height={h} viewBox="0 0 30 20" aria-hidden="true">
      {stripes.map((i) => (
        <rect key={i} y={(i * 20) / 13} width="30" height={20 / 13 + 0.05} fill={i % 2 ? '#fff' : '#b22234'} />
      ))}
      <rect width="12.5" height={(20 / 13) * 7} fill="#3c3b6e" />
      {stars.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="0.55" fill="#fff" />
      ))}
    </svg>
  );
}
