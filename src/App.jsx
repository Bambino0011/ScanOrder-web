import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Presupuesto from './pages/Presupuesto';
import CartaDigitalQR from './pages/CartaDigitalQR';
import InteligenciaArtificial from './pages/InteligenciaArtificial';
import ParaBares from './pages/ParaBares';
import Inicio from './pages/Inicio';
import './App.css';

function App() {
  const { pathname } = useLocation();
  // Navbar persistente: se monta una vez y NO se recarga al cambiar de página.
  // No sale en /presupuesto (tiene su propio layout) ni en la portada (/),
  // que lleva su propia cabecera desde el rediseño «Clara».
  const showNav = pathname !== '/presupuesto' && pathname !== '/';
  return (
    <>
      {showNav && <Navbar />}
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/presupuesto" element={<Presupuesto />} />
        <Route path="/carta-digital-qr" element={<CartaDigitalQR />} />
        <Route path="/inteligencia-artificial" element={<InteligenciaArtificial />} />
        <Route path="/para-bares" element={<ParaBares />} />
      </Routes>
    </>
  );
}

export default App;
