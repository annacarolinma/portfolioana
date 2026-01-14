import Brace from "../../assets/svg/brace.tsx";
import Selector from "../../assets/svg/selector.tsx";
import Secondbrace from "../../assets/svg/secondbrace.tsx"
import TextType from "./texttype";
import "../../App.css"; 

export default function Apresentation() {
  return (
    <div className="w-full min-h-84 mt-4 pl-10 pr-10 pt-12 flex flex-col justify-start items-center" >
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
            className="text-xl sm:text-3xl md:text-7xl font-spacemono text-[#D9D9D9]"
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
            className="text-xl sm:text-3xl md:text-7xl font-spacemono text-[#D9D9D9]"
            initialDelay={1300}        // sincroniza com animação do hello
          />
          {/* Seletor animado */}
          <div className= "selector-animate absolute -right-4 sm:-right-8 md:-right-10 top-1/2 -translate-y-1/2">
            <Selector/>
          </div>
        </div>
      </div>

 
      <div className="mt-4 text-center md:pt-6 flex items-center justify-center gap-2 opacity-0 animate-fadeInUp">
        <h2 className="text-[#D9D9D9] text-xs sm:text-sm md:text-2xl lg:text-4xl font-spacemono">
          ui/ux designer & developer
        </h2>
        <Secondbrace className="w-3 h-3 md:w-6 md:h-6" /> {/* Ajuste tamanho conforme quiser */}
      </div>

      <div className="relative flex flex-col items-center text-center md:pt-2 pt-2">
        <p className=" text-[#D9D9D9] text-[10px] sm:text-xs md:text-sm lg:text-lg font-spacemono opacity-0 animate-fadeInUp">
          Shaping ideas into seamless digital experiences —{" "}
          <span className="relative inline-block concept-text">
            from concept to code
            {/* <PinkSelector className="animate-pinkHighlight  bottom-0 right-0 -left-4/5 transform translate-x-1/5 " /> */}
          </span>
        </p>
      </div>

      {/* Buttons */}
      <div className="mt-6 flex flex-row px-2 py-4 md:px-6 md:py-3 gap-6 pt-10 text-xs sm:text-sm md:text-base lg:text-lg">
        {/* View my work */}
        <a href="#projects" className="relative">
          <button id="view-my-work-btn">
            View my work

            {/* estrelas (SVG simples) */}
            <svg className="star-1" viewBox="0 0 24 24">
              <path className="fil0" d="M12 0l2.9 8.9H24l-7.45 5.4L19.45 24 12 18.6 4.55 24l2.9-9.7L0 8.9h9.1z"/>
            </svg>

            <svg className="star-2" viewBox="0 0 24 24">
              <path className="fil0" d="M12 0l2.9 8.9H24l-7.45 5.4L19.45 24 12 18.6 4.55 24l2.9-9.7L0 8.9h9.1z"/>
            </svg>

            <svg className="star-3" viewBox="0 0 24 24">
              <path className="fil0" d="M12 0l2.9 8.9H24l-7.45 5.4L19.45 24 12 18.6 4.55 24l2.9-9.7L0 8.9h9.1z"/>
            </svg>

            <svg className="star-4" viewBox="0 0 24 24">
              <path className="fil0" d="M12 0l2.9 8.9H24l-7.45 5.4L19.45 24 12 18.6 4.55 24l2.9-9.7L0 8.9h9.1z"/>
            </svg>

            <svg className="star-5" viewBox="0 0 24 24">
              <path className="fil0" d="M12 0l2.9 8.9H24l-7.45 5.4L19.45 24 12 18.6 4.55 24l2.9-9.7L0 8.9h9.1z"/>
            </svg>

            <svg className="star-6" viewBox="0 0 24 24">
              <path className="fil0" d="M12 0l2.9 8.9H24l-7.45 5.4L19.45 24 12 18.6 4.55 24l2.9-9.7L0 8.9h9.1z"/>
            </svg>

          </button>
        </a>



        {/* Get in touch */}
        <a
          href="#contact"
          className="
            px-2 py-4 md:px-6 md:py-3 text-center flex justify-center items-center
            text-xs sm:text-xs md:text-sm lg:text-base
            font-spacemono
            text-[#D9D9D9]
            bg-transparent
            border border-[#3D6AFF]
            rounded-md
            transition-all duration-300
            font-bold
            hover:text-[#3D6AFF]
            hover:-translate-y-0.5
          "
        >
          Get in touch
        </a>

      </div>

    </div>
  );
}
