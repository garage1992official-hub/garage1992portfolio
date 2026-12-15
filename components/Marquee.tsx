const statements = [
  "Established Since 1992",
  "Three Decades of Experience",
  "Pre-Owned Cars",
  "Premium Automobiles",
  "Luxury Vehicles",
  "SUVs & Family Cars",
  "Customer-Focused Approach",
];

/** Editorial marquee highlighting business principles (never duplicates brand lists). */
export function Marquee({ reverse = false }: { reverse?: boolean }) {
  const items = [...statements, ...statements];
  return (
    <div className="marquee" data-reverse={reverse ? "true" : undefined} aria-hidden="true">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span key={`${item}-${i}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}
