import type { ReactNode } from "react";
import Topbar from "../components/topBar/topBar";
import Footer from "../components/footer/footer";

interface RootLayoutClienteProps {
  children: ReactNode;
}

export default function RootLayoutCliente({ children }: RootLayoutClienteProps) {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100 p-12">
      <Topbar />
      <main className="flex-1">
        {children}
      </main>
        <Footer /> 
    </div>
  );
}
