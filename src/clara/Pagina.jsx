import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import LegalModal from './LegalModal';
import { Marca, WHATSAPP } from './piezas';
import useSeo from '../hooks/useSeo';
import './clara.css';

// Armazón de todas las páginas con la cabecera y el pie de la propuesta B.
// Los enlaces /#cliente, /#jefe… bajan a esa sección de la portada.
const Pagina = ({ seo, children }) => {
  useSeo(seo);
  const { pathname, hash } = useLocation();
  const [modal, setModal] = useState(null);
  const abrir = (nombre) => (e) => { e.preventDefault(); setModal(nombre); };

  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return undefined; }
    const t = window.setTimeout(() => {
      const el = document.getElementById(hash.slice(1));
      if (!el) return;
      const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'start' });
    }, 60);
    return () => window.clearTimeout(t);
  }, [pathname, hash]);

  return (
    <div className="clara">
      <a className="sr" href="#contenido">Ir al contenido</a>

      <header className="cab">
        <div className="caja">
          <Marca />
          <nav aria-label="Principal">
            <Link to="/#cliente">Para tus clientes</Link>
            <Link to="/#jefe">Para ti</Link>
            <Link to="/#incluye">Qué incluye</Link>
            <Link to={`${pathname}#preguntas`}>Preguntas</Link>
          </nav>
          <Link className="boton boton--oro boton--chico" to="/presupuesto">Pide una demo</Link>
        </div>
      </header>

      <main id="contenido">{children}</main>

      <footer className="pie-web">
        <div className="caja">
          <Marca />
          <nav aria-label="Legal y contacto">
            <a href="#privacidad" onClick={abrir('privacy')}>Privacidad</a>
            <a href="#terminos" onClick={abrir('terms')}>Términos</a>
            <a href="#contacto" onClick={abrir('contact')}>Contacto</a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href="https://www.instagram.com/scanorder.es/" target="_blank" rel="noopener noreferrer">Instagram</a>
          </nav>
          <nav className="mas" aria-label="Más sobre ScanOrder">
            <Link to="/carta-digital-qr">Carta digital QR</Link>
            <Link to="/inteligencia-artificial">Inteligencia artificial</Link>
            <Link to="/para-bares">Para bares</Link>
            <Link to="/presupuesto">Pide una demo</Link>
          </nav>
          <div className="legal">
            <span>&copy; 2026 ScanOrder. Todos los derechos reservados.</span>
            <span>Un producto de Marouan Mrhassi y Daniel Shelyuzhko</span>
          </div>
        </div>
      </footer>

      <LegalModal key={modal || 'cerrado'} modal={modal} onClose={() => setModal(null)} />
    </div>
  );
};

export default Pagina;
