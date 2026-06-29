const WORDS = [
  "FORGE",
  "CURRENT",
  "REFORM",
  "STILL POINT",
  "TEMPO ROW",
  "RESTORE",
];

export default function Marquee() {
  const sequence = [...WORDS, ...WORDS];

  return (
    <div className="bg-ink border-y border-bone/10 overflow-hidden py-6">
      <div className="flex w-max animate-marquee">
        {[...sequence, ...sequence].map((word, i) => (
          <span
            key={i}
            className="font-display text-bone/30 text-3xl sm:text-4xl px-8 whitespace-nowrap"
          >
            {word} <span className="text-brass/50 mx-2">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
