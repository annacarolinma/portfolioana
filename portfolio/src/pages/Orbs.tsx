import CaseStudy from "../components/caseStudy/CaseStudy";
import { orbsCase } from "../data/orbs/case";
import { useLang } from "../i18n/LanguageContext";

export default function OrbsPage() {
  const { lang } = useLang();
  return <CaseStudy data={orbsCase[lang]} next={{ title: "Starfocus", to: "/starfocus" }} />;
}
