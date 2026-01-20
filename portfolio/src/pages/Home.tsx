import { useEffect } from "react";
import Skills from "../components/aboutMe/skills";
import Apresentation from "../components/home/apresentation";
import CardsProject from "../components/home/cardsprojects";
import GetInTouch from "../components/home/getInTouch";
import { useFadeInOnScroll } from "../hooks/useFadeInOnScroll";

export default function Home() {
  const ref1 = useFadeInOnScroll<HTMLDivElement>();
  const ref2 = useFadeInOnScroll<HTMLDivElement>();
  const ref3 = useFadeInOnScroll<HTMLDivElement>();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "auto", 
    });
  }, []);

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-start pt-12 pb-8 mt-12 gap-12">

      <div ref={ref1} className="fade-section flex flex-col justify-center items-center w-full pb-6 pt-18">
        <Apresentation />
      </div>

      
      <div id="projects" ref={ref2} className="fade-section w-full h-full pt-18 mb-8">
        <CardsProject />
      </div>

      <Skills />

      <div id="contact" ref={ref3} className="fade-section w-full pt-2 mt-8">
        <GetInTouch />
      </div>

    </div>
  );
}

