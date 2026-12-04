const faces = [
  "rotateY(0deg) translateZ(28px)",
  "rotateY(180deg) translateZ(28px)",
  "rotateY(90deg) translateZ(28px)",
  "rotateY(-90deg) translateZ(28px)",
  "rotateX(90deg) translateZ(28px)",
  "rotateX(-90deg) translateZ(28px)",
];

export default function CubeSpinner({ className = "-top-4 -left-4" }: { className?: string }) {
  return (
    <div
      className={`cube-spinner pointer-events-none absolute h-16 w-16 opacity-60 ${className}`}
      aria-hidden
    >
      <div className="relative h-full w-full" style={{ transformStyle: "preserve-3d" }}>
        {faces.map((transform, i) => (
          <div key={i} className="cube-face" style={{ transform }} />
        ))}
      </div>
    </div>
  );
}
