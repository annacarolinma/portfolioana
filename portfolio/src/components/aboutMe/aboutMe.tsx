import SelectorAboutme from "../../assets/svg/braceaboutme";


export default function AboutMe() {
  return (
    <div className="w-full min-h-24 pl-12 pr-12 flex flex-col justify-start items-start" >
      <div className="h-32 w-full flex flex-row justify-start items-center p-2 gap-2 text-start flex-wrap sm:flex-row sm:gap-3">
        <div className="relative inline-flex items-center">
            <h1 className="text-xl sm:text-3xl md:text-8xl font-spacemono text-[#2B2B2B]">
                About me
            </h1>

            {/* Seletor estático */}
            <div className=" absolute p-12 -right-4 sm:-right-8 md:-right-16 top-1/2 -translate-y-1/2 ">
                <SelectorAboutme />
            </div>
        </div>
      </div>
      <div className="mt-8 max-w-3xl text-[#2B2B2B] space-y-4">
        <p className="text-base sm:text-lg leading-relaxed indent-8">
          I’m Ana Carolina, based in Brazil, a <strong>UI/UX Designer who codes</strong>.
          I craft thoughtful digital experiences — from concept and wireframes to fully developed products.
        </p>

        <p className="text-base sm:text-lg leading-relaxed indent-8">
          My process blends empathy, design strategy, and code to create meaningful interactions
          that feel effortless. I’m driven by curiosity, creativity and love exploring how design
          and technology can shape the way we connect, learn, and play.
        </p>

        <p className="text-base sm:text-lg leading-relaxed indent-8">
          I also work with graphic design, you can see more of my work here:
          <a className="ml-1 font-medium text-[#1B3AD3] hover:underline" href="#">
            Instagram
          </a>{" "}
          e{" "}
          <a className="font-medium text-[#1B3AD3] hover:underline" href="#">
            Behance
          </a>.
        </p>
      </div>
    </div>
  );
}
