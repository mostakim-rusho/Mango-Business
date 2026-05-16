type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description: string;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`max-w-3xl mx-auto text-center ${className}`}>
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-600 mb-3">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">
        {title}
      </h2>
      <p className="mt-4 text-base md:text-lg text-slate-600 leading-8">
        {description}
      </p>
    </div>
  );
}
