import Brace from "../../assets/svg/brace.tsx";
import Selector from "../../assets/svg/selector.tsx";
import Secondbrace from "../../assets/svg/secondbrace.tsx"
import PinkSelector from "../../assets/svg/selectorpink.tsx"
import "../../App.css"; 

export default function Apresentation() {
  return (
    <div className="w-full min-h-screen mt-6 pl-10 pr-10 pt-24 flex flex-col justify-start items-center" >
      <div className=" w-full flex flex-row justify-center items-center gap-2 text-center flex-wrap sm:flex-row sm:gap-3">
        <div className="flex flex-row justify-center items-center hello-animate">
          <Brace/>
          <h1 className=" text-2xl sm:text-3xl md:text-7xl font-spacemono text-[#2B2B2B]" > Hello World,</h1>
        </div>
       
         {/* Container com meu nome + Seletor */}
        <div className="relative flex items-center">
          <h1 className="text-2xl sm:text-3xl md:text-7xl font-spacemono text-[#2B2B2B] name-animate">
            I'm Ana
          </h1>

          {/* Seletor animado */}
          <div className= "selector-animate absolute -right-4 sm:-right-8 md:-right-10 top-1/2 -translate-y-1/2">
            <Selector/>
          </div>
        </div>
      </div>

 
      <div className="mt-4 text-center md:pt-6 flex items-center justify-center gap-2 opacity-0 animate-fadeInUp">
        <h2 className="text-gray-700 text-xs sm:text-sm md:text-2xl lg:text-4xl font-spacemono">
          ui/ux designer & fullstack developer
        </h2>
        <Secondbrace className="w-3 h-3 md:w-6 md:h-6" /> {/* Ajuste tamanho conforme quiser */}
      </div>

      <div className="relative flex flex-col items-center text-center md:pt-2 pt-2">
        <p className="text-gray-700 text-xs sm:text-xs md:text-sm lg:text-lg font-spacemono opacity-0 animate-fadeInUp">
          Shaping ideas into seamless digital experiences —{" "}
          <span className="relative inline-block concept-text">
            from concept to code
            {/* highlight */}
            <span className="absolute left-14 bottom-0 w-full h-1 md:h-2">
              <PinkSelector className="animate-pinkHighlight" />
            </span>
          </span>
          .
        </p>
      </div>
    </div>
  );
}
