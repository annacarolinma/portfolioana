import AboutMe from "../components/aboutMe/aboutMe.tsx";
import me from "../assets/images/me.png";
import Skills from "../components/aboutMe/skills.tsx";
import GetInTouch from "../components/home/getInTouch";
import { useFadeInOnScroll } from "../hooks/useFadeInOnScroll";

export default function About() {
   const ref3 = useFadeInOnScroll<HTMLDivElement>();
  
  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-start pt-2">
      <div className="w-full h-full flex flex-row items-center justify-start">
        <AboutMe />
        <div className="min-h-screen w-full flex flex-col justify-center items-center p-2">
          <img
            src={me}
            alt="Me"
            className="w-full h-full sm:w-full sm:h-full md:w-1/2 md:h-1/2 object-contain"
          />
        </div>
      </div>
      <Skills/>
      <div ref={ref3} className="fade-section w-full pt-8">
        <GetInTouch />
      </div>
    </div>
  );
}
