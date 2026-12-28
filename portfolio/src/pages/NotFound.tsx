import { Link } from "react-router-dom";
import { useTr } from "../i18n/LanguageContext";

export default function NotFound() {
  const tr = useTr();
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-6xl flex-col items-start justify-center gap-6 px-6 pt-24">
      <span className="section-label">404</span>
      <h1 className="text-4xl font-bold text-[#0E0B14] sm:text-5xl">
        {tr({ en: "This page doesn't exist.", pt: "Essa página não existe." })}
      </h1>
      <Link to="/" className="btn-primary">
        {tr({ en: "Back to home", pt: "Voltar para o início" })}
      </Link>
    </section>
  );
}
