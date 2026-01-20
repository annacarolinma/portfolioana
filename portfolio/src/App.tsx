import './App.css';
import { Routes, Route, BrowserRouter } from "react-router-dom";
import CardsProject from "./components/home/cardsprojects";
import StarfocusPage from "./pages/Starfocus";
import RootLayoutCliente from "./layouts/RootLayoutCliente";
import Home from "./pages/Home";
import About from "./pages/About";
import OrbsPage from './pages/Orbs';
import AuroraPage from './pages/Aurora';
import { Toaster } from "react-hot-toast";
import MyWorldPage from "./pages/MyWorld";
import ScrollToTop from "./utils/scrollToTop";

export default function App() {
  return (
    <BrowserRouter>
     <ScrollToTop />
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#1B1E23",
            color: "#fff",
            border: "1px solid rgba(255,255,255,0.1)",
          },
        }}
      />

      <Routes>
        {/* Rota Home com background */}
        <Route 
          path="/" 
          element={
            <RootLayoutCliente showBackground={true}>
              <Home />
            </RootLayoutCliente>
          } 
        />

        {/* Outras rotas */}
        <Route 
          path="/about" 
          element={
            <RootLayoutCliente showBackground={true}>
              <About />
            </RootLayoutCliente>
          } 
        />

        <Route 
          path="/starfocus" 
          element={
            <RootLayoutCliente showBackground={true}>
              <StarfocusPage />
            </RootLayoutCliente>
          } 
        />

        <Route 
          path="/orbs" 
          element={
            <RootLayoutCliente showBackground={true}>
              <OrbsPage />
            </RootLayoutCliente>
          } 
        />

        <Route 
          path="/aurora" 
          element={
            <RootLayoutCliente showBackground={true}>
              <AuroraPage />
            </RootLayoutCliente>
          } 
        />

        <Route 
          path="/cards" 
          element={
            <RootLayoutCliente>
              <CardsProject />
            </RootLayoutCliente>
          } 
        />

        <Route 
          path="/myworld" 
          element={
            <RootLayoutCliente showBackground={true}>
              <MyWorldPage />
            </RootLayoutCliente>
          } 
        />
      </Routes>
    </BrowserRouter>
  );
}
