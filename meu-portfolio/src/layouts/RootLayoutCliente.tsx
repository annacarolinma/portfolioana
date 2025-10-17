import type { ReactNode } from "react";
import Topbar from "../components/topBar/topBar"; // verifique maiúscula do arquivo

interface RootLayoutClienteProps {
  children: ReactNode;
}

export default function RootLayoutCliente({ children }: RootLayoutClienteProps) {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <Topbar />
      <main className="flex-1">
        {children}
      </main>
      {/* <Footer /> */}
    </div>
  );
}
