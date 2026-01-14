import SelectorAboutme from "../../assets/svg/braceaboutme";


export default function AboutMe() {
  return (
    <div className="w-full min-h-24 flex flex-col justify-start items-start" >
      <div className="h-32 w-full flex flex-row justify-start items-center pt-12 sm:p-0 p-2 gap-2 text-start flex-wrap sm:flex-row sm:gap-3">
        <div className=" relative flex flex-row items-center justify-center hello-animate">
            <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-8xl font-spacemono text-[#D9D9D9]">
                About me
            </h1>

            {/* Seletor estático */}
            <div className="absolute -right-8 sm:-right-8 md:-right-8 lg:-right-5 top-5 sm:top-6 md:top-6 lg:top-12 -translate-y-1/2 ">
                <SelectorAboutme />
            </div>
        </div>
      </div>
      <div className="sm:mt-2 max-w-3xl text-[#D9D9D9] space-y-4 hello-animate">
        <p className="text-base sm:text-lg lg:leading-relaxed lg:indent-8">
          I’m Ana, based in Brazil, a <strong>UI/UX Designer who codes</strong>.
          I craft thoughtful digital experiences — from concept and wireframes to fully developed products.
        </p>

        <p className="text-base sm:text-lg lg:leading-relaxed lg:indent-8">
          My process blends empathy, design strategy, and code to create meaningful interactions
          that feel effortless. I’m driven by curiosity, creativity and love exploring how design
          and technology can shape the way we connect, learn, and play.
        </p>

        <p className="text-base sm:text-lg lg:leading-relaxed lg:indent-8">
          I also work with graphic design, you can see more of my work here:
          <a className="ml-1 font-medium text-[#1B3AD3] hover:underline" href="#">
            Instagram
          </a>{" "}
          &{" "}
          <a className="font-medium text-[#1B3AD3] hover:underline" href="#">
            Behance
          </a>.
        </p>
      </div>
    </div>
  );
}
