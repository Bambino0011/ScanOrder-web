import { Link } from 'react-router-dom';
import Pagina from '../clara/Pagina';
import Icono from '../clara/Icono';
import { Etiqueta, Chip, Pasos, Tarjetas, Puntos, Preguntas, Cierre } from '../clara/piezas';
import fotoBar from '../assets/app/foto3.webp';
import panelCocina from '../assets/inicio/panel-cocina.webp';
import './ParaBares.css';

// Cómo funcionan hoy las tapas en la app (modo bar): la tapa gratis se pide al camarero;
// la app avisa de cuántas tocan y de las variedades por mesa, y las tapas de pago se
// piden aparte desde el móvil. Ya no existe el modo en que el cliente elige la tapa en la app.

const PASOS = [
  { icono: 'cerveza', t: 'Piden la bebida', d: 'Escanean el QR y piden su caña, refresco o copa desde el móvil, sin esperar en la barra.' },
  { icono: 'tapa', t: 'La app cuenta sus tapas', d: 'Le avisa de cuántas tapas gratis le tocan y de que se las pida al camarero.' },
  { icono: 'cocina', t: 'Llega a barra y cocina', d: 'El pedido entra en la pantalla de cocina, con las tapas de pago bien marcadas.' },
  { icono: 'caja', t: 'Pagan como siempre', d: 'En caja, o con tarjeta desde el móvil si activas el cobro online.' },
];

const VENTAJAS = [
  { icono: 'tapa', t: 'La tapa incluida', d: 'Cada bebida con su tapa gratis, como en los bares de toda la vida.', oro: true },
  { icono: 'usuarios', t: 'Variedades por mesa', d: 'El cliente ve cuántas variedades puede pedir su mesa en cada ronda.' },
  { icono: 'euro', t: 'Tapas extra de pago', d: 'Si quiere otra, la pide aparte desde el móvil con su precio.' },
  { icono: 'campana', t: 'Llamar al camarero', d: 'Un botón de asistencia para que la mesa te avise.' },
  { icono: 'reloj', t: 'Horas punta más tranquilas', d: 'En la terraza llena, la mesa pide sola y tu equipo sirve.' },
  { icono: 'editar', t: 'Tú pones las reglas', d: 'Qué tapas son gratis, cuáles de pago y a qué precio, desde el panel.' },
];

const PREGUNTAS = [
  { q: '¿ScanOrder entiende la tapa incluida con la bebida?', a: 'Sí. Cada bebida da derecho a su tapa y la app se lo dice al cliente: «Tu caña lleva 1 tapa gratis. Pídesela al camarero cuando te la traiga».' },
  { q: '¿El cliente elige la tapa en el móvil?', a: 'La tapa gratis se la pide al camarero, como siempre. La app le avisa de cuántas le tocan y de cuántas variedades puede pedir la mesa. Las tapas extra sí las pide desde el móvil, con su precio.' },
  { q: '¿Puedo cobrar algunas tapas?', a: 'Sí. Desde el panel marcas qué tapas van gratis con la bebida y cuáles se pueden pedir aparte, con su precio.' },
  { q: '¿Sirve para la terraza y las horas punta?', a: 'Justo para eso. Cuando se llena, los clientes piden solos desde el móvil y tu equipo se centra en servir.' },
];

const MovilTapas = () => (
  <figure className="movil tapas-mock" aria-label="Ejemplo de la carta de un bar con la tapa incluida">
    <div className="tapas-mock__pantalla">
      <div className="tapas-mock__arriba"><span>Mesa 5</span><span className="tapas-mock__abierto">● Abierto</span></div>
      <p className="tapas-mock__titulo">Tapas</p>
      {[['Tapa de tortilla', '2,50 €'], ['Tapa de ensaladilla', '2,20 €'], ['Tapa de croquetas', '2,80 €']].map(([n, p]) => (
        <div className="tapas-mock__tapa" key={n}>
          <b>{n}</b>
          <span className="tapas-mock__gratis">Gratis con tu bebida · pídesela al camarero</span>
          <span className="tapas-mock__aparte">Pedir aparte · {p}</span>
        </div>
      ))}
      <div className="tapas-mock__aviso">Con este pedido te tocan 3 tapas · pídeselas al camarero</div>
      <div className="tapas-mock__pedido"><span>3</span>Ver pedido<b>5,40 €</b></div>
    </div>
  </figure>
);

const ParaBares = () => (
  <Pagina seo={{
    title: 'Software y carta QR para bares (con tapa incluida) | ScanOrder',
    description: 'Carta QR y pedidos por QR para bares, con la tapa incluida con la bebida: la app avisa al cliente de las tapas que le tocan y las extra se piden aparte. Menos colas en la barra.',
    path: '/para-bares',
  }}>
    <section className="hero-p">
      <div className="caja">
        <div>
          <Etiqueta>Para bares · Tapa incluida</Etiqueta>
          <h1>Carta QR para bares, con la tapa incluida.</h1>
          <p className="sub">Tus clientes <strong>piden la bebida</strong> desde el móvil y la app les dice <strong>cuántas tapas les tocan</strong>. Las tapas extra se piden aparte, con su precio. Como los bares de toda la vida, pero sin liarse.</p>
          <div className="hero__acciones">
            <Link className="boton boton--oro" to="/presupuesto">Pide una demo</Link>
            <Link className="boton boton--borde" to="/para-bares#como">Cómo funciona <Icono nombre="abajo" tam={18} /></Link>
          </div>
        </div>
        <div className="hero-p__visual">
          <MovilTapas />
          <Chip className="chip--a" icono="cerveza" titulo="Tu caña lleva 1 tapa gratis" detalle="Pídesela al camarero" retraso=".7s" />
          <Chip className="chip--b" icono="usuarios" titulo="Hasta 2 variedades" detalle="Por mesa en cada ronda" retraso="1s" negro />
        </div>
      </div>
    </section>

    <section className="sec negro en-negro bares-foto">
      <img src={fotoBar} alt="" loading="lazy" decoding="async" />
      <div className="caja">
        <div className="cabecera aparece" style={{ marginBottom: 0 }}>
          <Etiqueta>Como aquí de toda la vida</Etiqueta>
          <h2 className="titulo">En el bar, la bebida lleva su tapa.</h2>
          <p>ScanOrder lo entiende tal cual: cada bebida da derecho a su tapa, la app se lo dice al cliente y la tapa se la sirve tu camarero. Si la mesa quiere más, las pide aparte desde el móvil.</p>
        </div>
      </div>
    </section>

    <section className="sec sec--blanca" id="como">
      <div className="caja">
        <div className="cabecera cabecera--centro aparece">
          <Etiqueta>Paso a paso</Etiqueta>
          <h2 className="titulo">Cómo funciona en tu bar.</h2>
        </div>
        <Pasos pasos={PASOS} n={4} />
      </div>
    </section>

    <section className="sec">
      <div className="caja">
        <div className="cabecera aparece">
          <h2 className="titulo">Ventajas para tu bar.</h2>
        </div>
        <Tarjetas items={VENTAJAS} n={3} />
      </div>
    </section>

    <section className="sec negro en-negro">
      <div className="caja bloque">
        <div className="aparece">
          <Etiqueta>Barra y cocina</Etiqueta>
          <h2 className="titulo" style={{ marginTop: '1rem' }}>Todo llega a la pantalla de cocina.</h2>
          <p className="texto-2" style={{ marginTop: '1rem', fontSize: '1.125rem' }}>Bebidas, raciones y tapas entran por mesa en tiempo real. Las tapas que se cobran aparte salen marcadas para que nadie se equivoque.</p>
          <Puntos items={['Comandas por mesa, al momento', 'Tapas de pago bien marcadas', 'Avisos cuando una mesa llama']} />
        </div>
        <div className="aparece">
          <figure className="ventana">
            <img src={panelCocina} alt="Pantalla de cocina con comandas por mesa" width="1600" height="830" loading="lazy" decoding="async" />
          </figure>
          <p className="texto-2" style={{ marginTop: '.75rem', fontSize: '.8125rem' }}>Captura de demostración.</p>
        </div>
      </div>
    </section>

    <Preguntas preguntas={PREGUNTAS} />
    <Cierre titulo="¿Lo quieres en tu bar?" texto="Te montamos una demo con tus bebidas y tus tapas y te preparamos una propuesta, sin compromiso." />
  </Pagina>
);

export default ParaBares;
