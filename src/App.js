import './App.css';
import { Navbar } from './componentes/Navbar';
import { Home } from './componentes/Home';
import { Footer } from './componentes/Footer';
import { Registro } from './componentes/Registro';
import { Login } from './componentes/Login';
import { Inscripcion } from './componentes/Inscripcion';
import { RutaProtegida } from "./componentes/RutaProtegida";

// IMPORTS DE ROUTER
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/inscripcion"
          element={
            <RutaProtegida>
              <Inscripcion />
            </RutaProtegida>
          }
        />
      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;
