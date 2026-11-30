// Piezas comunes de la web, con el estilo de la propuesta B («Clara»).
import { Link } from 'react-router-dom';
import emblema from '../assets/inicio/emblema-negro.png';

export const WHATSAPP = 'https://wa.me/34602592328?text=Hola,%20quiero%20información%20sobre%20ScanOrder';

export const Marca = () => (
  <Link className="marca" to="/" aria-label="ScanOrder, inicio">
    <img className="emblema" src={emblema} alt="" width="320" height="274" />
    <span>scanorder</span>
  </Link>
);

export const Movil = ({ src, alt, className = '', lazy = true }) => (
  <figure className={`movil ${className}`.trim()}>
    <img src={src} alt={alt} width="760" height="1647" loading={lazy ? 'lazy' : undefined} decoding="async" />
  </figure>
);

export const Ventana = ({ src, alt, tipo = '', ancho, alto }) => (
  <figure className={`ventana ${tipo ? `ventana--${tipo}` : ''}`.trim()}>
    <img src={src} alt={alt} width={ancho} height={alto} loading="lazy" decoding="async" />
  </figure>
);

export const Puntos = ({ items }) => (
  <ul className="puntos">{items.map((t) => <li key={t}>{t}</li>)}</ul>
);

// Lista con rayas, como «Qué incluye». Con «numerada» sale 01, 02, 03 encima de cada título.
export const Indice = ({ items, numerada = false, tres = false }) => (
  <ul className={`indice ${tres ? 'indice--3' : ''}`.trim()}>
    {items.map((it, i) => (
      <li key={it.t}>
        {numerada && <b className="num">{String(i + 1).padStart(2, '0')}</b>}
        {it.t}<span>{it.d}</span>
      </li>
    ))}
  </ul>
);

export const Preguntas = ({ preguntas }) => (
  <section className="sec sec--alt" id="preguntas">
    <div className="caja faq">
      <h2 className="titulo">Preguntas frecuentes.</h2>
      <div>
        {preguntas.map((p, i) => (
          <details key={p.q} open={i === 0}>
            <summary>{p.q}</summary>
            <p>{p.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export const Cierre = ({ titulo = 'Míralo funcionando en tu local.', texto = 'Cuéntanos cómo es tu bar o tu restaurante y te enseñamos ScanOrder con una demo. Sin compromiso.' }) => (
  <section className="cierre">
    <div className="caja">
      <div className="cierre__bloque">
        <h2>{titulo}</h2>
        <div>
          <p>{texto}</p>
          <div className="cierre__acciones">
            <Link className="boton boton--negro" to="/presupuesto">Pide una demo</Link>
            <a className="boton boton--borde" href={WHATSAPP} target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>
          </div>
        </div>
      </div>
    </div>
  </section>
);
