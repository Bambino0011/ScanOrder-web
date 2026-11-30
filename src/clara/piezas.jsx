// Piezas comunes del estilo «Clara».
import { Link } from 'react-router-dom';
import Icono from './Icono';

export const WHATSAPP = 'https://wa.me/34602592328?text=Hola,%20quiero%20información%20sobre%20ScanOrder';

export const Etiqueta = ({ children }) => (
  <span className="etiqueta"><i aria-hidden="true" />{children}</span>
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

// Tarjeta flotante encima de las capturas. Es decorativa: lo importante ya está en el texto.
export const Chip = ({ icono, titulo, detalle, className = '', retraso, negro, burbuja }) => (
  <div className={`chip ${burbuja ? 'chip--burbuja' : ''} ${className}`.trim()} style={retraso ? { '--retraso': retraso } : undefined} aria-hidden="true">
    {icono && <span className={`chip__ico ${negro ? 'chip__ico--negro' : ''}`.trim()}><Icono nombre={icono} tam={18} grosor={2.1} /></span>}
    <span><b>{titulo}</b>{detalle && <small>{detalle}</small>}</span>
  </div>
);

export const Pasos = ({ pasos, n }) => (
  <ol className="pasos" style={{ '--n': n || pasos.length, listStyle: 'none', margin: 0, padding: 0 }}>
    {pasos.map((p, i) => (
      <li className="paso aparece" key={p.t} style={{ '--retraso': `${i * 0.08}s` }}>
        <div className="paso__cab">
          <span className="ico"><Icono nombre={p.icono} /></span>
          <span className="paso__n">{String(i + 1).padStart(2, '0')}</span>
        </div>
        <h3>{p.t}</h3>
        <p>{p.d}</p>
      </li>
    ))}
  </ol>
);

export const Tarjetas = ({ items, n = 4, compactas = false }) => (
  <ul className={`tarjetas ${compactas ? 'tarjetas--compactas' : ''}`.trim()} style={{ '--n': n }}>
    {items.map((it, i) => (
      <li className="tarjeta aparece" key={it.t} style={{ '--retraso': `${(i % n) * 0.06}s` }}>
        <span className={`ico ${it.oro ? 'ico--oro' : ''}`.trim()}><Icono nombre={it.icono} /></span>
        <h3>{it.t}</h3>
        <p>{it.d}</p>
      </li>
    ))}
  </ul>
);

export const Puntos = ({ items }) => (
  <ul className="puntos">
    {items.map((t) => <li key={t}><Icono nombre="check" tam={18} grosor={2.4} />{t}</li>)}
  </ul>
);

export const Preguntas = ({ titulo = 'Preguntas frecuentes.', preguntas, alt = true }) => (
  <section className={`sec ${alt ? 'sec--alt' : ''}`.trim()} id="preguntas">
    <div className="caja faq">
      <h2 className="titulo aparece">{titulo}</h2>
      <div className="aparece">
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
      <div className="cierre__bloque aparece">
        <h2>{titulo}</h2>
        <div>
          <p>{texto}</p>
          <div className="cierre__acciones">
            <Link className="boton boton--negro" to="/presupuesto">Pide una demo <Icono nombre="flecha" tam={18} /></Link>
            <a className="boton boton--borde" href={WHATSAPP} target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>
          </div>
        </div>
      </div>
    </div>
  </section>
);
