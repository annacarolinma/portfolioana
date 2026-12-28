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
      className={`inline-flex border-l border-[var(--rule)] pl-3 font-mono text-xs ${className}`}
    >
      {OPTIONS.map((o) => (
        <button
          key={o.value}
          role="radio"
          aria-checked={lang === o.value}
          aria-label={o.name}
          onClick={() => setLang(o.value)}
          className={`tap-y px-2.5 py-1 ${
            lang === o.value ? "font-bold underline decoration-2 underline-offset-[6px]" : "text-[var(--ink-2)]"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
