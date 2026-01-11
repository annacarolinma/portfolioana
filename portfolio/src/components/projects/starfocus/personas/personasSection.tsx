import { useState } from "react";
import PersonaCard from "./personaCard";
import { personas } from "../../../../data/starfocus/personas";

export default function PersonasSection() {
  const [current, setCurrent] = useState(0);

  const prev = () => {
    setCurrent(prev =>
      prev === 0 ? personas.length - 1 : prev - 1
    );
  };

  const next = () => {
    setCurrent(prev =>
      prev === personas.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="w-full flex flex-col items-center gap-6">
      
      {/* WRAPPER */}
      <div className="relative w-full">

        {/* MOBILE — SCROLL */}
        <div className="flex md:hidden overflow-x-auto gap-6 px-4 snap-x snap-mandatory">
          {personas.map(persona => (
            <div
              key={persona.id}
              className="snap-center shrink-0 w-[100%]"
            >
              <PersonaCard persona={persona} />
            </div>
          ))}
        </div>

        {/* DESKTOP — CAROUSEL */}
        <div className="hidden md:flex items-center justify-center relative">
          
          {/* LEFT BUTTON */}
          <button
            onClick={prev}
            className="absolute left-4 text-black bg-gray-300 hover:bg-gray-600/70 rounded-full p-3 z-10"
          >
            ‹
          </button>

          <div className="overflow-hidden w-full">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {personas.map(persona => (
                <div
                  key={persona.id}
                  className="w-full shrink-0 flex justify-center px-6"
                >
                  <PersonaCard persona={persona} />
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT BUTTON */}
          <button
            onClick={next}
            className="absolute right-4 text-black bg-gray-300 hover:bg-gray-600/70 rounded-full p-3 z-10"
          >
            ›
          </button>
        </div>

      </div>
    </section>
  );
}
