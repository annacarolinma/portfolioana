import AboutMe from "../components/aboutMe/aboutMe.tsx";
import me from "../assets/images/me.png";
import Skills from "../components/aboutMe/skills.tsx";
import GetInTouch from "../components/home/getInTouch";
import { useFadeInOnScroll } from "../hooks/useFadeInOnScroll";

export default function About() {
   const ref3 = useFadeInOnScroll<HTMLDivElement>();
  
  return (
    <div className="w-full h-full flex flex-col items-center justify-start pt-6 p-8 sm:pt-20 sm:p-16">
      <div className="w-full h-full flex flex-col sm:flex-col md:flex-row items-center justify-start pt-6">
        <AboutMe />
        <div className="h-full w-full flex flex-col justify-center items-center p-2 hello-animate">
          <img
            src={me}
            alt="Me"
            className="w-80 h-80 sm:90 sm:h-90 md:w-1/2 md:h-1/2 object-contain"
          />
        </div>
      </div>
      <div className=" w-full flex flex-col sm:flex-col items-center justify-start pt-8">
        <Skills />
        <div ref={ref3} className="fade-section w-full h-full pt-20">
          <GetInTouch />
        </div>
      </div>
     
    </div>
  );
}
