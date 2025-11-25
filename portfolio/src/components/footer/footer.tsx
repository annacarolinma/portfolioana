"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();
  const [activeLink, setActiveLink] = useState<string | null>(null);

  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/projects", label: "Projects" },
  ];

  const handleNavigate = (to: string) => {
    setActiveLink(to);

    setTimeout(() => {
      navigate(to);
    }, 160); // tempo pra animação aparecer
  };

  return (
    <footer className="relative bg-gray-100 w-full p-6 md:p-10 flex flex-row justify-between items-center border-t border-[#2B2B2B] mt-14">

      {/* Borda superior */}
      <div className="md:block absolute top-0 left-0 w-full border-t border-[#2B2B2B]" />

      {/* MENU DESKTOP */}
      <div className="md:flex gap-12 text-[#2B2B2B]">
        {links.map((link) => (
          <button
            key={link.to}
            onClick={() => handleNavigate(link.to)}
            className="relative text-lg font-spacemono group outline-none flex flex-col sm:flex-row pt-2"
          >
            {link.label}

            {/* Linha azul */}
            <span
              className={`
                absolute left-1/2 -translate-x-1/2 bottom-[-6px]
                h-[2px] bg-blue-600 rounded-full transition-all duration-300
                ${activeLink === link.to ? "w-full" : "w-0"}
                group-hover:w-full
              `}
            />

            {/* Risquinhos laterais */}
            <span
              className={`
                absolute bottom-[-8px] left-0 w-[2px] h-[8px]
                bg-blue-600 rounded-full transition-opacity duration-300
                ${activeLink === link.to ? "opacity-100" : "opacity-0"}
                group-hover:opacity-100
              `}
            />

            <span
              className={`
                absolute bottom-[-8px] right-0 w-[2px] h-[8px]
                bg-blue-600 rounded-full transition-opacity duration-300
                ${activeLink === link.to ? "opacity-100" : "opacity-0"}
                group-hover:opacity-100
              `}
            />
          </button>
        ))}
      </div>

      {/* LOGO */}
      <div className="text-md sm:text-lg font-silkscreen text-[#2B2B2B]">
        Ana Carolina
      </div>
    </footer>
  );
}
