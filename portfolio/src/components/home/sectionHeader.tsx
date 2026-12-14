interface SectionHeaderProps {
  label: string;
  title: React.ReactNode;
  description?: string;
}

/** Small pill + title, shared by the home sections. */
export default function SectionHeader({ label, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-12 flex flex-col gap-4">
      <span className="section-label">{label}</span>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {description && <p className="max-w-2xl text-lg text-[#9C97AD]">{description}</p>}
    </div>
  );
}
