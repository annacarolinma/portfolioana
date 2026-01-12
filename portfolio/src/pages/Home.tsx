import Apresentation from "../components/home/apresentation";
import CardsProject from "../components/home/cardsprojects";
import GetInTouch from "../components/home/getInTouch";
import { useFadeInOnScroll } from "../hooks/useFadeInOnScroll";

export default function Home() {
  const ref1 = useFadeInOnScroll<HTMLDivElement>();
  const ref2 = useFadeInOnScroll<HTMLDivElement>();
  const ref3 = useFadeInOnScroll<HTMLDivElement>();

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-start pt-12 pb-8 gap-12">

      <div ref={ref1} className="fade-section flex justify-center items-center w-full pb-18 pt-18">
        <Apresentation />
      </div>

      <div id="projects" ref={ref2} className="fade-section w-full pt-12">
        <CardsProject />
      </div>

      <div id="contact" ref={ref3} className="fade-section w-full pt-8">
        <GetInTouch />
      </div>

    </div>
  );
}

