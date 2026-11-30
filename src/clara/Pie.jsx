import { useState } from 'react';
import { Link } from 'react-router-dom';
import LegalModal from './LegalModal';
import { WHATSAPP } from './piezas';
import emblema from '../assets/inicio/emblema-oro.webp';

const Pie = () => {
  const [modal, setModal] = useState(null);
  const abrir = (nombre) => (e) => { e.preventDefault(); setModal(nombre); };

  return (
    <footer className="pie en-negro">
      <div className="caja">
        <div className="pie__arriba">
          <div className="pie__marca">
            <Link className="marca" to="/" aria-label="ScanOrder, inicio">
              <img className="emblema" src={emblema} alt="" width="320" height="274" />
              <span>scanorder</span>
            </Link>
            <p className="pie__lema">La carta y el pedido de tu local, en el móvil del cliente.</p>
          </div>
          <div>
            <h4>Producto</h4>
            <nav aria-label="Producto">
              <Link to="/carta-digital-qr">Carta digital QR</Link>
              <Link to="/inteligencia-artificial">Inteligencia artificial</Link>
              <Link to="/para-bares">Para bares</Link>
              <Link to="/#jefe">Panel del local</Link>
            </nav>
          </div>
          <div>
            <h4>Contacto</h4>
            <nav aria-label="Contacto">
              <Link to="/presupuesto">Pide una demo</Link>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <a href="#contacto" onClick={abrir('contact')}>Escríbenos</a>
              <a href="https://www.instagram.com/scanorder.es/" target="_blank" rel="noopener noreferrer">Instagram</a>
            </nav>
          </div>
          <div>
            <h4>Legal</h4>
            <nav aria-label="Legal">
              <a href="#privacidad" onClick={abrir('privacy')}>Privacidad</a>
              <a href="#terminos" onClick={abrir('terms')}>Términos</a>
            </nav>
          </div>
        </div>
        <div className="pie__abajo">
          <span>&copy; 2026 ScanOrder. Todos los derechos reservados.</span>
          <span>Un producto de Marouan Mrhassi y Daniel Shelyuzhko</span>
        </div>
      </div>
      <LegalModal key={modal || 'cerrado'} modal={modal} onClose={() => setModal(null)} />
    </footer>
  );
};

export default Pie;
