import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RootLayoutCliente from "./layouts/RootLayoutCliente";
// import Home from "./pages/Home";
// import About from "./pages/About";
// import Projects from "./pages/Projects";

export default function App() {
  return (
    <BrowserRouter>
      <RootLayoutCliente>
        <Routes>
          {/* <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} /> */}
        </Routes>
      </RootLayoutCliente>
    </BrowserRouter>
  );
}
