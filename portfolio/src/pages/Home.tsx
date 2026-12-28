import Skills from "../components/aboutMe/skills";
import Apresentation from "../components/home/apresentation";
import CardsProject from "../components/home/cardsprojects";
import GetInTouch from "../components/home/getInTouch";

export default function Home() {
  return (
    <>
      <Apresentation />

      <div id="projects" className="scroll-mt-[60px]">
        <CardsProject />
      </div>

      <div id="stack" className="scroll-mt-[60px]">
        <Skills />
      </div>

      <div id="contact" className="scroll-mt-[60px]">
        <GetInTouch />
      </div>
    </>
  );
}
