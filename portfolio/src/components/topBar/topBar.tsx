"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoMdClose, IoMdMenu } from "react-icons/io";

export default function Topbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const [activeLink, setActiveLink] = useState<string | null>(null);


  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About me" },
    { to: "/projects", label: "Projects" },
  ];

  const handleNavigate = (to: string) => {
    setActiveLink(to); // ativa a animação
    setTimeout(() => {
      setMenuOpen(false);
      navigate(to);
    }, 200); // tempo para dar pra ver o efeito
  };


  return (
    <nav className="bg-gray-100 w-full p-6 md:p-10 flex flex-row justify-between items-center fixed top-0 left-0 z-50">

      {/* LOGO */}
      <div className="text-xl font-silkscreen text-[#2B2B2B]">
        Ana Carolina
      </div>

      {/* MENU DESKTOP */}
      <div className="hidden md:flex gap-6 text-[#2B2B2B]">
        {links.map((link) => (
          <button
            key={link.to}
            onClick={() => handleNavigate(link.to)}
            className="relative text-lg font-spacemono group outline-none"
          >
            {link.label}

            {/* Linha azul */}
            <span
              className="
                absolute left-1/2 -translate-x-1/2 bottom-[-6px]
                h-[2px] w-0 bg-blue-600 rounded-full
                transition-all duration-300
                group-hover:w-full group-focus:w-full
              "
            />

            {/* Risquinhos */}
            <span
              className="
                absolute bottom-[-8px] left-0 w-[2px] h-[8px]
                bg-blue-600 rounded-full opacity-0
                transition-opacity duration-300
                group-hover:opacity-100 group-focus:opacity-100

              "
            />
            <span
              className="
                absolute bottom-[-8px] right-0 w-[2px] h-[8px]
                bg-blue-600 rounded-full opacity-0
                transition-opacity duration-300
                group-hover:opacity-100 group-focus:opacity-100

              "
            />
          </button>
        ))}
      </div>

      {/* BOTÃO MENU MOBILE */}
      <button
        className="md:hidden text-2xl text-[#2B2B2B] focus:outline-none cursor-pointer"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Abrir menu"
      >
        {menuOpen ? <IoMdClose /> : <IoMdMenu />}
      </button>

      {/* MENU MOBILE FULLSCREEN */}
      {menuOpen && (
        <div className="fixed inset-0 bg-gray-100 flex flex-col md:hidden z-[999]">

          {/* Close button */}
          <div className="w-full flex justify-end p-6">
            <button
              className="text-3xl text-[#2B2B2B]"
              onClick={() => setMenuOpen(false)}
              aria-label="Fechar menu"
            >
              <IoMdClose />
            </button>
          </div>

          {/* LINKS MOBILE */}
          <div className="flex flex-col items-center justify-center gap-8 flex-1">
            {links.map((link) => (
              <button
                key={link.to}
                onClick={() => handleNavigate(link.to)}
                className={`
                  relative text-2xl font-spacemono group outline-none
                  ${activeLink === link.to ? "active" : ""}
                `}
              >

                {link.label}

                <span
                  className="
                    absolute left-1/2 -translate-x-1/2 bottom-[-6px]
                    h-[2px] w-0 bg-blue-600 rounded-full hover:bg[#9CA6C3]
                    transition-all duration-300
                    group-hover:w-full group-focus:w-full active:w-full
                  "
                />

                <span
                  className="
                    absolute bottom-[-8px] left-0 w-[2px] h-[8px]
                    bg-blue-600 rounded-full opacity-0 hover:bg[#9CA6C3]
                    transition-opacity duration-300
                    group-hover:opacity-100 group-focus:opacity-100  active:opacity-100
                  "
                />

                <span
                  className="
                    absolute bottom-[-8px] right-0 w-[2px] h-[8px]
                    bg-blue-600 rounded-full opacity-0 hover:bg[#9CA6C3]
                    transition-opacity duration-300 
                    group-hover:opacity-100 group-focus:opacity-100  active:opacity-100
                  "
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
