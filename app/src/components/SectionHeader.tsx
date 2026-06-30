interface SectionHeaderProps {
  label: string;
  headline: string;
  subheadline?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeader({
  label,
  headline,
  subheadline,
  centered = true,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={centered ? 'text-center' : ''}>
      <span className="label-text">{label}</span>
      <h2
        className={`font-display text-3xl md:text-4xl lg:text-5xl mt-4 leading-tight ${
          light ? 'text-euro-dark' : 'text-euro-cream'
        }`}
      >
        {headline}
      </h2>
      {subheadline && (
        <p
          className={`mt-4 text-base md:text-lg max-w-xl ${
            centered ? 'mx-auto' : ''
          } ${light ? 'text-euro-gray/80' : 'text-euro-gray'}`}
        >
          {subheadline}
        </p>
      )}
    </div>
  );
}
