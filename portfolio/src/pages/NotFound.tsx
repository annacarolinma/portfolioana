import { Link } from "react-router-dom";
import { useTr } from "../i18n/LanguageContext";

export default function NotFound() {
  const tr = useTr();
  return (
    <section className="wrap flex min-h-[80vh] flex-col justify-center pt-28 pb-16">
      <div className="plate">
        <p className="border-b border-[var(--ink)] px-6 py-3 font-mono text-sm">404</p>
        <div className="flex flex-col items-start gap-8 px-6 py-12">
          <h1 className="plate-h2">{tr({ en: "This page doesn't exist.", pt: "Essa página não existe." })}</h1>
          <Link to="/" className="btn-primary">
            {tr({ en: "Back to home", pt: "Voltar para o início" })}
          </Link>
        </div>
      </div>
    </section>
  );
}
