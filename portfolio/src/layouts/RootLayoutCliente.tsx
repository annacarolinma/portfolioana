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
  showBackground = true,
}: RootLayoutClienteProps) {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#08070D] text-[#ECE9F3]">
      {showBackground && <LightRaysBackground />}

      <Topbar />

      <main className="relative z-10">{children}</main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
