export default function OrbFallback() {
  const colors = ['#22d3ee', '#258bff', '#a855f7', '#ec4899'];

  return (
    <div className="hero-wave-fallback" aria-hidden="true">
      {colors.map((color, index) => (
        <span
          key={color}
          className="hero-wave-fallback__surface"
          style={{ top: `${32 + index * 8}%`, '--wave-color': color, '--wave-index': index }}
        />
      ))}
    </div>
  );
}