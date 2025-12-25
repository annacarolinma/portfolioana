import './App.css';
import {Routes, Route, BrowserRouter } from "react-router-dom";
import CardsProject from "./components/home/cardsprojects";
import StarfocusPage from "./pages/Starfocus";
import RootLayoutCliente from "./layouts/RootLayoutCliente";
import Home from "./pages/Home";
import About from "./pages/About";
// import Projects from "./pages/Projects";

export default function App() {
  return (
    <BrowserRouter>
      <RootLayoutCliente>
        <Routes>
          <Route path="/" element={<Home />} /> 
          <Route path="/about" element={<About />}/>
          <Route path="/" element={<CardsProject />} />
          <Route path="/starfocus" element={<StarfocusPage />} />
        </Routes>
      </RootLayoutCliente>
    </BrowserRouter>
  );
}

{/* <Route path="/projects" element={<Projects />} />  */}