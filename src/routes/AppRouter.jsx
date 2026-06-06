import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import Home from "../pages/Home";
import QuienesSomos from "../pages/QuienesSomos";
import Formulario from "../pages/Formulario";
import Contador from "../pages/Contador";
import Formulario1 from "../pages/Formulario1";
import Personajes from "../pages/Personajes";

function AppRouter() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quienessomos" element={<QuienesSomos />} />
        <Route path="/formulario" element={<Formulario />} />
        <Route path="/contador" element={<Contador />} />
        <Route path="/formulario1" element={<Formulario1 />} />
        <Route path="/personaje" element={<Personajes />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
