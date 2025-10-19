"use client";

import { useState } from "react";
import { Link } from "react-router-dom";
import { IoMdClose, IoMdMenu  } from "react-icons/io";

export default function Topbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/projects", label: "Projects" },
  ];

  return (
    <nav className="w-full p-6 md:p-10 flex flex-row justify-between items-center sticky top-0 z-50 ">
      {/* LOGO */}
      <div className="text-xl font-silkscreen text-[#2B2B2B]">
        Ana Portfolio
      </div>

      {/* MENU DESKTOP */}
      <div className="hidden md:flex gap-6 text-[#2B2B2B]">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="relative text-lg font-spacemono group">
            {link.label}

            {/* Linha azul */}
            <span
              className="absolute left-1/2 -translate-x-1/2 bottom-[-6px] h-[2px] w-0 bg-blue-600 rounded-full transition-all duration-300 group-hover:w-full group-focus:w-full
              "
            ></span>

            {/* Risquinhos */}
            <span
              className="absolute bottom-[-8px] left-0  w-[2px] h-[8px] bg-blue-600 rounded-full opacity-0 transition-opacity duration-300
                group-hover:opacity-100 group-focus:opacity-100
              "
            ></span>
            <span
              className="absolute bottom-[-8px] right-0 w-[2px] h-[8px] bg-blue-600 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus:opacity-100
              "
            ></span>
          </Link>
        ))}
      </div>

      {/* BOTÃO MENU MOBILE */}
      <button className="md:hidden text-2xl text-[#2B2B2B] focus:outline-none cursor-pointer"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Abrir menu" >

        {menuOpen ? <IoMdClose /> : <IoMdMenu  />}

      </button>

      {/* MENU MOBILE DROPDOWN */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full flex flex-col items-center gap-4 py-6 md:hidden animate-fade-in"
        >
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="relative text-lg font-spacemono group">

              {link.label}

              {/* Linha azul */}
              <span className="absolute left-1/2 -translate-x-1/2 bottom-[-6px] h-[2px] w-0 bg-blue-600 rounded-full transition-all duration-300 group-hover:w-full group-focus:w-full"></span>

              {/* Risquinhos */}
              <span
                className=" absolute bottom-[-8px] left-0 w-[2px] h-[8px] bg-blue-600 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus:opacity-100"></span>
              <span
                className="absolute bottom-[-8px] right-0 w-[2px] h-[8px] bg-blue-600 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus:opacity-100"></span>
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
