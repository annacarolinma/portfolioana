import Brace from "../../assets/svg/brace.tsx";
import Selector from "../../assets/svg/selector.tsx";
import Secondbrace from "../../assets/svg/secondbrace.tsx"
import TextType from "./texttype";
import "../../App.css"; 

export default function Apresentation() {
  return (
    <div className="w-full  min-h-40 mt-6 pl-10 pr-10 pt-8 flex flex-col justify-start items-center" >
      <div className=" w-full flex flex-row justify-center items-center gap-2 text-center flex-wrap sm:flex-row sm:gap-3">
        <div className="flex flex-row justify-center items-center hello-animate">
          <Brace/>
          <TextType
            as="h1"
            text="Hello World,"
            typingSpeed={60}
            pauseDuration={2000}
            loop={false}
            showCursor={false}
            className="text-xl sm:text-3xl md:text-7xl font-spacemono text-[#2B2B2B]"
          />
        </div>
       
         {/* Container com meu nome + Seletor */}
        <div className="relative flex items-center">
          <TextType
            as="h1"
            text="I'm Ana"
            typingSpeed={60}           // velocidade de digitação
            pauseDuration={2000}       // tempo antes de apagar (se loop=true)
            loop={false}               // não repete
            showCursor={true}          // mostrar cursor
            className="text-xl sm:text-3xl md:text-7xl font-spacemono text-[#2B2B2B]"
            initialDelay={1300}        // sincroniza com animação do hello
          />
          {/* Seletor animado */}
          <div className= "selector-animate absolute -right-4 sm:-right-8 md:-right-10 top-1/2 -translate-y-1/2">
            <Selector/>
          </div>
        </div>
      </div>

 
      <div className="mt-4 text-center md:pt-6 flex items-center justify-center gap-2 opacity-0 animate-fadeInUp">
        <h2 className="text-gray-700 text-xs sm:text-sm md:text-2xl lg:text-4xl font-spacemono">
          ui/ux designer & developer
        </h2>
        <Secondbrace className="w-3 h-3 md:w-6 md:h-6" /> {/* Ajuste tamanho conforme quiser */}
      </div>

      <div className="relative flex flex-col items-center text-center md:pt-2 pt-2">
        <p className=" text-gray-700 text-[10px] sm:text-xs md:text-sm lg:text-lg font-spacemono opacity-0 animate-fadeInUp">
          Shaping ideas into seamless digital experiences —{" "}
          <span className="relative inline-block concept-text">
            from concept to code
            {/* <PinkSelector className="animate-pinkHighlight  bottom-0 right-0 -left-4/5 transform translate-x-1/5 " /> */}
          </span>
        </p>
      </div>
    </div>
  );
}
