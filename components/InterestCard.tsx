interface InterestCardProps {
  title: string;
  description: string;
  mysterious?: boolean;
}

export default function InterestCard({ title, description, mysterious = false }: InterestCardProps) {
  return (
    <div
      className={`p-6 rounded-2xl glass glass-hover ${
        mysterious
          ? "!bg-mahogany/80 text-offwhite"
          : ""
      }`}
    >
      <h3 className={`font-semibold text-lg mb-2 ${mysterious ? "text-offwhite" : "text-mahogany"}`}>
        {title}
      </h3>
      <p className={`text-sm leading-relaxed ${mysterious ? "text-offwhite/60" : "text-mahogany/60"}`}>
        {description}
      </p>
      {mysterious && (
        <p className="mt-3 text-xs text-offwhite/30 italic">More soon.</p>
      )}
    </div>
  );
}
