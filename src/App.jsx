import { Routes, Route } from 'react-router-dom';
import Inicio from './pages/Inicio';
import Presupuesto from './pages/Presupuesto';
import CartaDigitalQR from './pages/CartaDigitalQR';
import InteligenciaArtificial from './pages/InteligenciaArtificial';
import ParaBares from './pages/ParaBares';
import NoEncontrada from './pages/NoEncontrada';

// Todas las páginas usan el estilo «Clara» (src/clara): cabecera, pie y piezas comunes.
function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/presupuesto" element={<Presupuesto />} />
      <Route path="/carta-digital-qr" element={<CartaDigitalQR />} />
      <Route path="/inteligencia-artificial" element={<InteligenciaArtificial />} />
      <Route path="/para-bares" element={<ParaBares />} />
      <Route path="*" element={<NoEncontrada />} />
    </Routes>
  );
}

export default App;
