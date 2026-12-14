import { programme } from "@/data/programme";

/**
 * The course inclusions that must always read as the headline of the offer
 * (for IMPLANT IGNITE: the surgical kit and the first ten implants).
 * Sized treatments keep them prominent on heroes, cards and booking boxes.
 */
export function IncludedKit({
  items = programme.inclusions,
  size = "md",
  className = "",
  columns = true,
}: {
  items?: readonly string[];
  size?: "sm" | "md" | "lg";
  className?: string;
  columns?: boolean;
}) {
  if (items.length === 0) return null;
  return (
    <ul
      className={`course-included-grid course-included-${size}${columns ? " course-included-cols" : ""} ${className}`}
    >
      {items.map((name, i) => (
        <li key={name} className="course-included">
          <span className="course-included-head">
            <span className="course-included-mark" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <span className="course-included-label">Included</span>
          </span>
          <span className="course-included-name">{name}</span>
        </li>
      ))}
    </ul>
  );
}
