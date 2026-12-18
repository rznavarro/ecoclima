/**
 * Spectral Tiles: baldosas de vidrio esmerilado (#43986e) iluminadas desde
 * abajo por manchas de luz que se desplazan lento. Solo CSS (transform).
 * Es un fondo decorativo: ponerlo dentro de un contenedor `relative`.
 */
export default function SpectralTiles({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {/* Luces detrás del vidrio */}
      <div className="absolute inset-x-0 bottom-0 h-[85%]">
        <div
          className="light-a absolute -left-[10%] bottom-[-20%] h-[75%] w-[55%] rounded-full"
          style={{ background: "radial-gradient(closest-side, rgba(67,152,110,0.85), transparent)" }}
        />
        <div
          className="light-b absolute right-[-8%] bottom-[-25%] h-[70%] w-[50%] rounded-full"
          style={{ background: "radial-gradient(closest-side, rgba(127,211,230,0.55), transparent)" }}
        />
        <div
          className="light-c absolute left-[30%] bottom-[-30%] h-[60%] w-[40%] rounded-full"
          style={{ background: "radial-gradient(closest-side, rgba(82,176,127,0.6), transparent)" }}
        />
      </div>
      {/* Baldosas encima, difuminan las luces */}
      <div className="tiles-grid absolute inset-0 p-1.5">
        {Array.from({ length: 220 }).map((_, i) => (
          <div key={i} className="tile" />
        ))}
      </div>
      {/* Funde el borde superior e inferior con el fondo */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg via-transparent to-bg" />
    </div>
  );
}
