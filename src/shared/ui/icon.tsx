type Weight = "fill" | "regular";

export function PhI({
  name,
  weight = "fill",
  className,
}: {
  name: string;
  weight?: Weight;
  className?: string;
}) {
  return (
    <i
      aria-hidden
      className={`${weight === "fill" ? "ph-fill" : "ph"} ph-${name}${className ? ` ${className}` : ""}`}
    />
  );
}
