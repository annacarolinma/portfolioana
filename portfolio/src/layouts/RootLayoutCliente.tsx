import type { ReactNode } from "react";
import Topbar from "../components/topBar/topBar";
import Footer from "../components/footer/footer";
import LightRaysBackground from "../components/backgrounds/lightRaysBackground";

interface RootLayoutClienteProps {
  children: ReactNode;
  showBackground?: boolean; 
}

export default function RootLayoutCliente({
  children,
  showBackground = false, // por padrão não mostra o light background
}: RootLayoutClienteProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#1B1E23] text-white">

      {showBackground && <LightRaysBackground />}

      {/* Overlay opcional (recomendado para contraste) */}
      {showBackground && (
        <div className="fixed inset-0 bg-black/30 pointer-events-none z-0" />
      )}

      {/* TOPBAR */}
      <div className="relative z-50">
        <Topbar />
      </div>

      {/* CONTEÚDO */}
      <main className="relative z-10 flex-1">
        {children}
      </main>

      {/* FOOTER */}
      <div className="relative z-10">
        <Footer />
      </div>

    </div>
  );
}
