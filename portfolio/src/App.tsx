import "./App.css";
import { lazy, Suspense } from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import RootLayoutCliente from "./layouts/RootLayoutCliente";
import Home from "./pages/Home";
import ScrollToTop from "./utils/scrollToTop";

// Case studies and About load on demand, so the home page downloads less JS.
const About = lazy(() => import("./pages/About"));
const StarfocusPage = lazy(() => import("./pages/Starfocus"));
const OrbsPage = lazy(() => import("./pages/Orbs"));
const NotFound = lazy(() => import("./pages/NotFound"));

function PageFallback() {
  return <div className="min-h-screen" aria-busy="true" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#F5ECD5",
            color: "#221710",
            border: "1px solid #221710",
            borderRadius: 0,
            boxShadow: "4px 4px 0 #A97F35",
          },
        }}
      />

      <RootLayoutCliente>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/starfocus" element={<StarfocusPage />} />
            <Route path="/orbs" element={<OrbsPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </RootLayoutCliente>
    </BrowserRouter>
  );
}
