export type MathGlyphVariant = "polyhedron" | "graph" | "orbit";

interface MathGlyphProps {
  variant: MathGlyphVariant;
  className?: string;
  animated?: boolean;
}

export function MathGlyph({
  variant,
  className = "",
  animated = true,
}: MathGlyphProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      fill="none"
      className={`${animated ? "math-glyph-float" : ""} shrink-0 ${className}`}
    >
      {variant === "polyhedron" && (
        <>
          <path
            d="M50 7 87 28v44L50 93 13 72V28L50 7Z M13 28l74 44M87 28 13 72M50 7v86M13 28l37 44 37-44"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle cx="50" cy="7" r="2" fill="currentColor" />
          <circle cx="87" cy="28" r="2" fill="currentColor" />
          <circle cx="87" cy="72" r="2" fill="currentColor" />
          <circle cx="50" cy="93" r="2" fill="currentColor" />
          <circle cx="13" cy="72" r="2" fill="currentColor" />
          <circle cx="13" cy="28" r="2" fill="currentColor" />
        </>
      )}
      {variant === "graph" && (
        <>
          <path d="M14 15v70h74M20 68c14-1 16-36 33-36s18 36 42 37" stroke="currentColor" strokeWidth="1.5" />
          <path d="M29 85V15M14 50h74" stroke="currentColor" strokeWidth=".8" strokeDasharray="2 4" />
          <circle cx="53" cy="32" r="2.5" fill="currentColor" />
          <circle cx="79" cy="67" r="2.5" fill="currentColor" />
        </>
      )}
      {variant === "orbit" && (
        <>
          <circle cx="50" cy="50" r="3" fill="currentColor" />
          <ellipse cx="50" cy="50" rx="38" ry="15" stroke="currentColor" strokeWidth="1.2" />
          <ellipse cx="50" cy="50" rx="38" ry="15" stroke="currentColor" strokeWidth="1.2" transform="rotate(60 50 50)" />
          <ellipse cx="50" cy="50" rx="38" ry="15" stroke="currentColor" strokeWidth="1.2" transform="rotate(120 50 50)" />
          <circle cx="87" cy="50" r="2.5" fill="currentColor" />
          <circle cx="31" cy="17" r="2" fill="currentColor" />
        </>
      )}
    </svg>
  );
}
