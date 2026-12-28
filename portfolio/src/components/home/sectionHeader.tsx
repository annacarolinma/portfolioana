interface SectionHeaderProps {
  label: string;
  title: React.ReactNode;
  description?: React.ReactNode;
}

/** Small pill + title, shared by the home sections. */
export default function SectionHeader({ label, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-12 flex flex-col gap-4">
      <span className="section-label">{label}</span>
      <h2 className="text-3xl font-bold tracking-tight text-[#0E0B14] sm:text-4xl">{title}</h2>
      {description && <p className="max-w-2xl text-lg text-[#55505F]">{description}</p>}
    </div>
  );
}
