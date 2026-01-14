
import { useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Group1 from "../../assets/images/starfocus/Group1.png";
import Group2 from "../../assets/images/starfocus/Group2.png";
import Group3 from "../../assets/images/starfocus/Group3.png";
import Group6 from "../../assets/images/starfocus/Group6.png";
import Group7 from "../../assets/images/starfocus/Group7.png";
import Group9 from "../../assets/images/starfocus/Group9.png";
import Group10 from "../../assets/images/starfocus/Group10.png";
import Group11 from "../../assets/images/starfocus/Group11.png";
import Group12 from "../../assets/images/starfocus/Group12.png";
import Group13 from "../../assets/images/starfocus/Group13.png";
import Group14 from "../../assets/images/starfocus/Group14.png";
import Group15 from "../../assets/images/starfocus/Group15.png";
import demo from "../../assets/images/starfocus/video/demo.webm"
import { HiPlay, HiPause } from "react-icons/hi2";
import ScrollReveal from "../animations/scrollReveal";

type PrototypesProps = {
  Prototypetext: React.ReactNode;
  HighFidelity: React.ReactNode;
};

export default function Prototypes({
  Prototypetext,
  HighFidelity,
}: PrototypesProps) {

  const prototypeImages = [
    Group1, Group2, Group3, Group6, Group7, Group9,
    Group10, Group11, Group12, Group13, Group14, Group15,
  ];

  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const [emblaRef] = useEmblaCarousel({
    dragFree: true,
    containScroll: "trimSnaps",
  });

  return (
    <div className="w-full text-white px-4 py-6 mb-8">

      {/* TITLE + TEXT */}
      <ScrollReveal>
        <div className="w-full flex flex-col items-center gap-4 p-8">
          <h2 className="text-2xl sm:text-4xl font-bold">
            3. Prototypes
          </h2>

          <p className="text-sm sm:text-base sm:text-justify mt-8 w-full sm:w-3/4">
            {Prototypetext}
          </p>
        </div>
      </ScrollReveal>

      <div className="flex flex-col w-full p-8 gap-6 items-center">
        <div className="w-full flex flex-col lg:w-5/6 max-w-7xl">

          {/* High fidelity */}
          <ScrollReveal delay={100}>
            <h4 className="text-md sm:text-lg font-bold">
              High-fidelity
            </h4>

            <p className="text-sm sm:text-base sm:text-justify pt-6">
              {HighFidelity}
            </p>
          </ScrollReveal>

          {/* EMBLA CAROUSEL */}
          <ScrollReveal delay={200}>
            <div className="mt-8 overflow-hidden" ref={emblaRef}>
              <div className="flex">
                {prototypeImages.map((src, index) => (
                  <div
                    key={index}
                    className="
                      flex-[0_0_75%]
                      sm:flex-[0_0_42%]
                      lg:flex-[0_0_28%]
                    "
                  >
                    <img
                      src={src}
                      alt={`High fidelity prototype ${index + 1}`}
                      className="rounded-lg w-5/6 h-auto"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* DESIGN SOLUTION */}
          <div className="mt-8">
            <ScrollReveal delay={300}>
              <h4 className="text-md sm:text-lg font-bold">
                Design solution
              </h4>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <div className="w-full flex flex-col mt-8 gap-4">
                <h4 className="text-lg font-bold">
                  Tasks and child’s progress
                </h4>
                <p>
                  Home: Provides an overview of the child’s tasks for the day,
                  progress, and upcoming rewards. The layout highlights important
                  actions and uses clear visual cues for motivation.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={500}>
              <div className="w-full flex flex-col mt-8 gap-4">
                <h4 className="text-lg font-bold">
                  Reward Map
                </h4>
                <p>
                  Story: Unlockable story chapters and mini-games appear here.
                  Children interact with their monster character, helping it
                  overcome challenges caused by the villain through engaging
                  mini-games.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* APP DEMO */}
          <ScrollReveal delay={600}>
            <div className="mt-8">
              <h4 className="text-md sm:text-lg font-bold">
                App Demo
              </h4>

              <div className="flex justify-center mt-8">
                <div className="relative w-64 max-w-4xl">
                  <video
                    ref={videoRef}
                    src={demo}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="rounded-xl w-full"
                  />

                  <button
                    onClick={togglePlay}
                    className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 hover:opacity-100 transition-opacity"
                  >
                    <span className="flex items-center justify-center w-14 h-14 rounded-full bg-white/90 text-black shadow-lg">
                      {isPlaying ? (
                        <HiPause className="w-6 h-6" />
                      ) : (
                        <HiPlay className="w-6 h-6 ml-1" />
                      )}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </div>
  );
}
