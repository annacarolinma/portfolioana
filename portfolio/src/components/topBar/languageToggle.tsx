import { useLang, type Lang } from "../../i18n/LanguageContext";

const OPTIONS: { value: Lang; label: string; name: string }[] = [
  { value: "pt", label: "PT", name: "Português" },
  { value: "en", label: "EN", name: "English" },
];

export default function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();

  return (
    <div
      role="radiogroup"
      aria-label="Language / Idioma"
      className={`inline-flex rounded-lg border border-white/10 bg-white/[0.03] p-0.5 text-xs font-semibold ${className}`}
    >
      {OPTIONS.map((o) => (
        <button
          key={o.value}
          role="radio"
          aria-checked={lang === o.value}
          aria-label={o.name}
          onClick={() => setLang(o.value)}
          className={`rounded-md px-2.5 py-1 transition-colors ${
            lang === o.value ? "bg-[#7C4DFF] text-white" : "text-[#9C97AD] hover:text-white"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
