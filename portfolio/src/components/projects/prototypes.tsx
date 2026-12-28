
import { useEffect, useRef, useState } from "react";
import { useTr } from "../../i18n/LanguageContext";
import useEmblaCarousel from "embla-carousel-react";
export type MediaSource = string;
import { HiPlay, HiPause } from "react-icons/hi2";
import ScrollReveal from "../animations/scrollReveal";

export type DesignSolutionItem = {
  title: string;
  description: React.ReactNode;
};

type PrototypesProps = {
  Prototypetext: React.ReactNode;
  HighFidelity: React.ReactNode;
  images: readonly MediaSource[];
  demoVideo?: MediaSource;
  designSolutions: readonly DesignSolutionItem[];
  variant?: "default" | "orbs";
  /** hide the section title/intro (used inside the new case-study layout) */
  compact?: boolean;
};


export default function Prototypes({
  Prototypetext,
  HighFidelity,
  designSolutions,
  images,
  demoVideo,
  variant = "default",
  compact = false,
}: PrototypesProps) {

  const tr = useTr();
  const prototypeImages = images;

  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Only download and play the demo when it scrolls into view (saves mobile data).
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !reduceMotion) {
          video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
        } else if (!entry.isIntersecting && !video.paused) {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [demoVideo]);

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
    <div className={compact ? "w-full text-[var(--ink)]" : "w-full text-[var(--ink)] px-4 py-6 mb-8"}>

      {/* TITLE + TEXT */}
      {!compact && (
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
      )}

      <div className={compact ? "flex flex-col w-full gap-6 items-center" : "flex flex-col w-full p-8 gap-6 items-center"}>
        <div className={compact ? "w-full flex flex-col" : "w-full flex flex-col lg:w-5/6 max-w-7xl"}>

          {/* High fidelity */}
          <ScrollReveal delay={100}>
            {compact ? (
              <p className="text-sm text-[var(--ink-2)]">{tr({ en: "High-fidelity screens · drag to see more", pt: "Telas em alta fidelidade · arraste para ver mais" })}</p>
            ) : (
            <>
            <h4 className="text-md sm:text-lg font-bold">
              High-fidelity
            </h4>

            <p className="text-sm sm:text-base sm:text-justify pt-6">
              {HighFidelity}
            </p>
            </>
            )}
          </ScrollReveal>

          {/* EMBLA CAROUSEL */}
          <ScrollReveal delay={200}>
            <div className="mt-8 overflow-hidden" ref={emblaRef}>
              <div className="flex">
                {prototypeImages.map((src, index) => (
                  <div
                    key={index}
                    className={
                      variant === "orbs"
                        ? `
                          flex-[0_0_100%]
                          sm:flex-[0_0_70%]
                          lg:flex-[0_0_80%]
                        `
                        : `
                          flex-[0_0_75%]
                          sm:flex-[0_0_42%]
                          lg:flex-[0_0_28%]
                        `
                      }
                    >
                    <img
                      decoding="async"
                      src={src}
                      alt={`High fidelity prototype ${index + 1}`}
                       className={`h-auto border border-[var(--ink)] ${
                          variant === "orbs" ? "w-full" : "w-5/6"
                        }`}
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
                  {tr({ en: "Design solution", pt: "Solução de design" })}
                </h4>
              </ScrollReveal>

              {designSolutions.map((solution, index) => (
                <ScrollReveal key={index} delay={400 + index * 100}>
                  <div className="w-full flex flex-col mt-8 gap-4">
                    <h4 className="text-lg font-bold">
                      {solution.title}
                    </h4>
                    <p>
                      {solution.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

          {/* APP DEMO */}
          <ScrollReveal delay={600}>
            <div className="mt-8">
              <h4 className="text-md sm:text-lg font-bold">
                {tr({ en: "Demo", pt: "Demonstração" })}
              </h4>

              <div className="flex justify-center mt-8">
                  <div className={`relative max-w-4xl ${
                      variant === "orbs" ? "w-full" : "w-64"
                    }`}>
                  {demoVideo && (
                    <video
                      ref={videoRef}
                      src={demoVideo}
                      loop
                      muted
                      playsInline
                      preload="none"
                      className={`border border-[var(--ink)] w-full ${variant === "orbs" ? "aspect-video" : "aspect-[9/20]"}`}
                    />
                  )}

                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? tr({ en: "Pause demo", pt: "Pausar demonstração" }) : tr({ en: "Play demo", pt: "Reproduzir demonstração" })}
                    className={`absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity hover:opacity-100 focus-visible:opacity-100 ${isPlaying ? "opacity-0" : "opacity-100"}`}
                  >
                    <span className="flex items-center justify-center w-14 h-14 bg-[var(--paper)]/90 text-black shadow-lg">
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
