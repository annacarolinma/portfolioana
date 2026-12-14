import CaseStudy from "../components/caseStudy/CaseStudy";
import { starfocusCase } from "../data/starfocus/case";
import { useLang } from "../i18n/LanguageContext";

export default function StarfocusPage() {
  const { lang } = useLang();
  return <CaseStudy data={starfocusCase[lang]} next={{ title: "Orbs", to: "/orbs" }} />;
}
