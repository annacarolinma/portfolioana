"use client";


import { useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();

  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/projects", label: "Projects" },
  ];

  const handleNavigate = (to: string) => {
    setTimeout(() => navigate(to), 150); // deixa a animação aparecer
  };

  return (
    <footer className="bg-gray-100 w-full p-6 md:p-10 flex flex-row justify-between items-center border-t border-[#2B2B2B] mt-14">

        {/* separador */}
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

        {/* LOGO */}
        <div className="text-md sm:text-lg font-silkscreen text-[#2B2B2B]">
            Ana Carolina
        </div>
    </footer>
  );
}
