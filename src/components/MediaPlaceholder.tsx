export function MediaPlaceholder({
  label,
  className = "",
  dark = true,
}: {
  label: string;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-center rounded-[2px] ${
        dark ? "bg-onyx" : "bg-charcoal/10 border hairline border-charcoal/25"
      } ${className}`}
    >
      <p
        className={`font-jost text-[10px] uppercase tracking-eyebrow ${
          dark ? "text-bone/30" : "text-slate"
        }`}
      >
        {label}
      </p>
    </div>
  );
}
