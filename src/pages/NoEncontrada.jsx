import { Link } from 'react-router-dom';
import Pagina from '../clara/Pagina';
import { Etiqueta } from '../clara/piezas';

const NoEncontrada = () => (
  <Pagina seo={{ title: 'Página no encontrada | ScanOrder', description: 'Esta página no existe. Vuelve al inicio de ScanOrder.', path: '/' }}>
    <section className="hero" style={{ paddingBottom: 'var(--e6)' }}>
      <div className="caja">
        <Etiqueta>Error 404</Etiqueta>
        <h1>Esta página no existe.</h1>
        <p className="sub">Puede que el enlace esté mal escrito o que la página ya no esté.</p>
        <div className="hero__acciones">
          <Link className="boton boton--oro" to="/">Ir al inicio</Link>
          <Link className="boton boton--borde" to="/presupuesto">Pide una demo</Link>
        </div>
      </div>
    </section>
  </Pagina>
);

export default NoEncontrada;
