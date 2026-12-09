const items = [
  "UI/UX Design",
  "Multimedia Design",
  "Urban Design",
  "Design Systems",
  "AI Content",
  "Public Space",
];

/** Infinite mono ticker — a hairline band that keeps moving while you read. */
export default function Marquee({ tone = "ink" }: { tone?: "ink" | "paper" }) {
  const strip = [...items, ...items, ...items, ...items];
  const shell =
    tone === "paper"
      ? "border-paper/25 bg-ink text-paper"
      : "border-ink/20 bg-paper text-ink";

  return (
    <div
      className={"marquee overflow-hidden border-y " + shell}
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max items-center gap-8 py-3">
        {strip.map((item, i) => (
          <span
            key={item + "-" + i}
            className="label flex shrink-0 items-center gap-8 whitespace-nowrap"
          >
            {item}
            <span className="text-orange">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
