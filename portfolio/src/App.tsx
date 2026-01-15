import './App.css';
import { Routes, Route, BrowserRouter } from "react-router-dom";
import CardsProject from "./components/home/cardsprojects";
import StarfocusPage from "./pages/Starfocus";
import RootLayoutCliente from "./layouts/RootLayoutCliente";
import Home from "./pages/Home";
import About from "./pages/About";
import OrbsPage from './pages/Orbs';
import AuroraPage from './pages/Aurora';

export default function App() {
  return (
    <BrowserRouter>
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

        {/* Outras rotas sem background */}
        <Route 
          path="/about" 
          element={
            <RootLayoutCliente>
              <About />
            </RootLayoutCliente>
          } 
        />
        <Route 
          path="/starfocus" 
          element={
            <RootLayoutCliente>
              <StarfocusPage />
            </RootLayoutCliente>
          } 
        />
        <Route 
          path="/orbs" 
          element={
            <RootLayoutCliente>
              <OrbsPage />
            </RootLayoutCliente>
          } 
        />

        <Route 
          path="/aurora" 
          element={
            <RootLayoutCliente>
              <AuroraPage />
            </RootLayoutCliente>
          } 
        />

        {/* Exemplo de rota extra */}
        <Route 
          path="/cards" 
          element={
            <RootLayoutCliente>
              <CardsProject />
            </RootLayoutCliente>
          } 
        />
      </Routes>
    </BrowserRouter>
  );
}
