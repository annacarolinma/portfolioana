import { HiArrowUpRight } from "react-icons/hi2";
import { useEffect } from "react";
import {useRef} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollReveal from "../animations/scrollReveal";

gsap.registerPlugin(ScrollTrigger);

type ProjectCoverProps = {
    title: string;
    subtitle?: string;
    categories: string[];
    description: React.ReactNode; 
    images: string[];
    repoUrl?: string;
    repoLabel?: string;
};


export default function ProjectCover({
    title,
    subtitle,
    categories,
    description,
    images,
    repoUrl,
    repoLabel,
}: ProjectCoverProps) {

    const imgRef = useRef<HTMLImageElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const img = imgRef.current;
            if (!img) return;

            const onLoad = () => {
                gsap.fromTo(
                    img,
                    {
                        scale: 1.8,
                        opacity: 0,
                        filter: "blur(10px)",
                    },
                    {
                        scale: 1,
                        opacity: 1,
                        filter: "blur(0px)",
                        duration: 1.2,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: img,
                            start: "top 80%",
                        },
                    }
                );


                ScrollTrigger.refresh();
            };

            if (img.complete) {
                onLoad();
            } else {
                img.addEventListener("load", onLoad);
            }

            // cleanup específico do evento da imagem
            return () => {
                img.removeEventListener("load", onLoad);
            };
        });

        return () => ctx.revert();
    }, []);


  return (
    <div className="w-full h-full flex flex-col items-center justify-center project-cover pt-8">
        {images[0] && (
            <img
                ref={imgRef}
                src={images[0]}
                alt={`${title} cover`}
                className="w-89 md:w-1/2 lg:w-1/2 mb-2 mt-8 "
            />
        )}


        {/* Main content */}
        <main className="p-6 pt-2 flex flex-col sm:flex-col md:flex-row gap-8 items-center justify-center w-full h-full">
            {/* Left column */}
            <section className="flex flex-col w-full h-full p-6 items-center justify-center ">
                <ScrollReveal delay={200}>
                    <div className="text-lg md:text-2xl mb-4 flex flex-col items-center justify-center">
                        {subtitle && <span>{subtitle}</span>}
                        <h1 className="text-5xl lg:text-8xl font-extrabold tracking-tight text-[#0E0B14]">{title}</h1>
                    </div>

                    {/* Categories */}
                    <div className="categories flex flex-row flex-wrap items-center justify-center gap-4 mb-2 w-full lg:full pt-2">
                        <div className="flex flex-row items-center justify-center flex-wrap lg:w-3/5 w-full gap-4">
                            {categories.map((cat) => (
                                <span
                                key={cat}
                                className="category px-4 py-1 border-2 border-[#0E0B14] font-medium hover:bg-[#0E0B14] hover:text-white transition rounded-full text-sm cursor-default flex items-center gap-1"
                                >
                                <HiArrowUpRight className="text-lg sm:text-xl" />
                                {cat}
                                </span>
                            ))}
                        </div>
                        
                    </div>
                </ScrollReveal>
                {/* Description */}
                <ScrollReveal>
                    <div className="description flex flex-col w-full md:full text-center items-center justify-center text-base sm:text-lg text-[#3A3545] pt-8 gap-2 ">
                        <div className=" flex flex-col items-center justify-center w-full md:w-3/5 gap-4">
                            <p>{description}</p>
                            {repoUrl && (
                                <div className="gap-6">
                                    <p className="font-bold mt-6">
                                    {repoLabel ?? "GitHub repository"}
                                    </p>
                                    <a
                                    href={repoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="tap text-link text-sm"
                                    >
                                    <span className="text-link-label">View the project code on GitHub</span>
                                    <span className="text-link-arrow" aria-hidden="true">↗</span>
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                </ScrollReveal>
            </section>
        </main>
    </div>
  );
}
