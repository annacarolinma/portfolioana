"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoMdClose, IoMdMenu } from "react-icons/io";

export default function Topbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState<string | null>(null);
  const navigate = useNavigate();

  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About me" },
    { to: "/projects", label: "Projects" },
  ];

  const handleNavigate = (to: string) => {
    setActiveLink(to);

    setTimeout(() => {
      setMenuOpen(false);
      navigate(to);
    }, 180);
  };

  return (
    <nav className="bg-gray-100 w-full p-8 md:p-12 md:pl-20 md:pr-20 h-24 pt-2 flex flex-row justify-between items-center fixed top-0 left-0 z-50">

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

            {/* Linha */}
            <span
              className={`
                absolute left-1/2 -translate-x-1/2 bottom-[-6px]
                h-[2px] bg-blue-600 rounded-full
                transition-all duration-300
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

      {/* BOTÃO MOBILE */}
      <button
        className="md:hidden text-2xl text-[#2B2B2B]"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <IoMdClose /> : <IoMdMenu />}
      </button>

      {/* MENU MOBILE */}
      {menuOpen && (
        <div className="fixed inset-0 bg-gray-100 flex flex-col md:hidden z-[999]">

          <div className="w-full flex justify-end p-6">
            <button
              className="text-3xl text-[#2B2B2B]"
              onClick={() => setMenuOpen(false)}
            >
              <IoMdClose />
            </button>
          </div>

          <div className="flex flex-col items-center justify-center gap-8 flex-1">
            {links.map((link) => (
              <button
                key={link.to}
                onClick={() => handleNavigate(link.to)}
                className="relative text-2xl font-spacemono group outline-none"
              >
                {link.label}

                {/* Linha blue animada */}
                <span
                  className={`
                    absolute left-1/2 -translate-x-1/2 bottom-[-6px]
                    h-[2px] bg-blue-600 rounded-full
                    transition-all duration-300
                    ${activeLink === link.to ? "w-full" : "w-0"}
                  `}
                />

                {/* Risquinhos */}
                <span
                  className={`
                    absolute bottom-[-8px] left-0 w-[2px] h-[8px]
                    bg-blue-600 rounded-full transition-opacity duration-300
                    ${activeLink === link.to ? "opacity-100" : "opacity-0"}
                  `}
                />
                <span
                  className={`
                    absolute bottom-[-8px] right-0 w-[2px] h-[8px]
                    bg-blue-600 rounded-full transition-opacity duration-300
                    ${activeLink === link.to ? "opacity-100" : "opacity-0"}
                  `}
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
