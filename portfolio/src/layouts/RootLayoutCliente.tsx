import type { ReactNode } from "react";
import Topbar from "../components/topBar/topBar";
import Footer from "../components/footer/footer";

export default function RootLayoutCliente({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <Topbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
