import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Icono from './Icono';
import { WHATSAPP } from './piezas';
import emblema from '../assets/inicio/emblema-negro.png';

const ENLACES = [
  { to: '/#como', label: 'Cómo funciona', detalle: 'En tres pasos' },
  { to: '/#jefe', label: 'Para ti', detalle: 'El panel del local' },
  { to: '/carta-digital-qr', label: 'Carta QR', detalle: 'Carta digital y pedidos', pagina: true },
  { to: '/inteligencia-artificial', label: 'IA', detalle: 'Sumiller y traducción', pagina: true },
  { to: '/para-bares', label: 'Bares', detalle: 'Con la tapa incluida', pagina: true },
];

export const Marca = () => (
  <Link className="marca" to="/" aria-label="ScanOrder, inicio">
    <img className="emblema" src={emblema} alt="" width="320" height="274" />
    <span>scanorder</span>
  </Link>
);

const Cabecera = () => {
  const [abierta, setAbierta] = useState(false);
  const [borde, setBorde] = useState(() => window.scrollY > 8);

  useEffect(() => {
    const alMover = () => setBorde(window.scrollY > 8);
    window.addEventListener('scroll', alMover, { passive: true });
    return () => window.removeEventListener('scroll', alMover);
  }, []);

  // Se cierra al pulsar cualquier enlace (onClick) y con la tecla Escape.
  useEffect(() => {
    if (!abierta) return undefined;
    const alPulsar = (e) => { if (e.key === 'Escape') setAbierta(false); };
    window.addEventListener('keydown', alPulsar);
    return () => window.removeEventListener('keydown', alPulsar);
  }, [abierta]);

  return (
    <>
      <header className={`cab ${borde || abierta ? 'con-borde' : ''}`.trim()}>
        <div className="caja">
          <Marca />
          <nav className="cab__nav" aria-label="Principal">
            {ENLACES.map((e) => (e.pagina
              ? <NavLink key={e.to} to={e.to} className={({ isActive }) => (isActive ? 'activo' : undefined)}>{e.label}</NavLink>
              : <Link key={e.to} to={e.to}>{e.label}</Link>))}
          </nav>
          <div className="cab__acciones">
            <Link className="boton boton--oro boton--chico" to="/presupuesto">Pide una demo</Link>
            <button type="button" className="cab__menu" aria-expanded={abierta} aria-controls="menu-movil"
              aria-label={abierta ? 'Cerrar el menú' : 'Abrir el menú'} onClick={() => setAbierta((v) => !v)}>
              <Icono nombre={abierta ? 'cerrar' : 'menu'} tam={22} grosor={2.2} />
            </button>
          </div>
        </div>
      </header>
      {abierta && (
        <div className="hoja" id="menu-movil">
          <nav aria-label="Menú">
            {ENLACES.map((e) => (
              <Link key={e.to} className="hoja__enlace" to={e.to} onClick={() => setAbierta(false)}>
                {e.label} <span>{e.detalle}</span>
              </Link>
            ))}
          </nav>
          <div className="hoja__botones">
            <Link className="boton boton--oro" to="/presupuesto" onClick={() => setAbierta(false)}>Pide una demo</Link>
            <a className="boton boton--borde" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              <Icono nombre="chat" tam={18} /> Escríbenos por WhatsApp
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default Cabecera;
