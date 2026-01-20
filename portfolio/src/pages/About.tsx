
import SkillsIconsGrid from "../components/aboutMe/skillsGrid";
import GetInTouch from "../components/home/getInTouch";
import { useFadeInOnScroll } from "../hooks/useFadeInOnScroll";
import TiltedCard from "../components/animations/tiltedCard";
import me from "../assets/images/me.jpeg";
import Journey from "../components/aboutMe/journey";
import { useEffect } from "react";

export default function About() {
   const ref3 = useFadeInOnScroll<HTMLDivElement>();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "auto", 
    });
  }, []);
  
  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-start pt-12 pb-8 mt-12 gap-12 ">
      <div className="gap-12 w-full h-full flex flex-col sm:flex-col md:flex-row items-center justify-center  p-8">
        <div className="*:w-full h-full flex flex-col justify-start items-start p-8">
          <div className="h-32 w-full flex flex-row justify-start items-center pt-12 sm:p-0 p-2 gap-2 text-start flex-wrap sm:flex-row sm:gap-3">
            <div className=" relative flex flex-row items-center justify-center hello-animate">
                <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-8xl font-spacemono text-[#D9D9D9]">
                    About me
                </h1>
            </div>
          </div>
          <div className="sm:mt-2 max-w-3xl text-[#D9D9D9] space-y-4 hello-animate">
            <p className="text-base sm:text-lg ">
              I’m Ana, based in Brazil, a <strong className="text-[#D211EC]">UI/UX Designer who codes and a final-year Software Engineering student</strong>.
              I craft thoughtful digital experiences — from concept and wireframes to fully developed products.
            </p>

            <p className="text-base sm:text-lg ">
              My process blends empathy, design strategy, and code to create meaningful interactions
              that feel effortless. I’m driven by curiosity, creativity and love exploring how design
              and technology can shape the way we connect, learn, and play.
            </p>
          </div>
        </div>
        <div className=" h-full w-1/3 flex flex-col justify-center items-center p-2 hello-animate">
          <TiltedCard
            imageSrc={me}
            altText="Ana Carolina"
            captionText="Front-end Developer and designer"
            imageWidth="320px"
            imageHeight="380px"
            containerHeight="400px"
            scaleOnHover={1.05}
            rotateAmplitude={10}
            showMobileWarning={false}
          />

        </div>
      </div>
      <div className="w-5/6 flex flex-col sm:flex-col items-start justify-start p-8">
        
        <div className="flex flex-col lg:flex-row w-full mt-2 p-6 gap-6">
          <Journey />
          <SkillsIconsGrid />
        </div>

        <div ref={ref3} className="fade-section w-full h-full pt-28">
          <GetInTouch />
        </div>
      </div>
     
    </div>
  );
}
