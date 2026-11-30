import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Cabecera from './Cabecera';
import Pie from './Pie';
import Icono from './Icono';
import { WHATSAPP } from './piezas';
import useSeo from '../hooks/useSeo';
import './clara.css';

// Armazón de todas las páginas: cabecera, contenido, pie, barra fija en el móvil,
// animación al aparecer y desplazamiento a la sección del enlace (/#jefe…).
const Pagina = ({ seo, children, sinBarra = false }) => {
  useSeo(seo);
  const { pathname, hash } = useLocation();
  const [barra, setBarra] = useState(false);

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

  useEffect(() => {
    const els = document.querySelectorAll('.clara .aparece:not(.visto)');
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('visto')); return undefined; }
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (sinBarra) return undefined;
    const alMover = () => setBarra(window.scrollY > 520);
    window.addEventListener('scroll', alMover, { passive: true });
    return () => window.removeEventListener('scroll', alMover);
  }, [sinBarra]);

  return (
    <div className="clara">
      <a className="sr" href="#contenido">Ir al contenido</a>
      <Cabecera />
      <main id="contenido">{children}</main>
      <Pie />
      {!sinBarra && (
        <div className={`barra-movil ${barra ? 'visible' : ''}`.trim()} aria-hidden={!barra}>
          <Link className="boton boton--oro" to="/presupuesto" tabIndex={barra ? 0 : -1}>Pide una demo</Link>
          <a className="boton boton--wa" href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp" tabIndex={barra ? 0 : -1}>
            <Icono nombre="chat" tam={20} />
          </a>
        </div>
      )}
    </div>
  );
};

export default Pagina;
