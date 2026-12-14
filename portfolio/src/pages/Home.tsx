import Skills from "../components/aboutMe/skills";
import Apresentation from "../components/home/apresentation";
import CardsProject from "../components/home/cardsprojects";
import GetInTouch from "../components/home/getInTouch";
import { useFadeInOnScroll } from "../hooks/useFadeInOnScroll";

export default function Home() {
  const projectsRef = useFadeInOnScroll<HTMLDivElement>();
  const contactRef = useFadeInOnScroll<HTMLDivElement>();

  return (
    <div className="flex w-full flex-col gap-28">
      <Apresentation />

      <div id="projects" ref={projectsRef} className="fade-section scroll-mt-24">
        <CardsProject />
      </div>

      <div id="stack" className="scroll-mt-24">
        <Skills />
      </div>

      <div id="contact" ref={contactRef} className="fade-section scroll-mt-24">
        <GetInTouch />
      </div>
    </div>
  );
}
