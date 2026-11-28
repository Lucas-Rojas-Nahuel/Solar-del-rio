interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mx-auto max-w-[650px] text-center">
      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D49A3A]">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-serif text-4xl leading-tight font-medium tracking-[-0.025em] text-[#556B4E] sm:text-[46px]">
        {title}
      </h2>
      <p className="mt-4 leading-7 text-[#5A635C]">{description}</p>
    </div>
  );
}
