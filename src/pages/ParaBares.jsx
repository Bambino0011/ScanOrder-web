import { Link } from 'react-router-dom';
import Pagina from '../clara/Pagina';
import { Movil, Ventana, Puntos, Indice, Preguntas, Cierre } from '../clara/piezas';
import movilCarta from '../assets/inicio/movil-carta.webp';
import movilExtras from '../assets/inicio/movil-extras.webp';
import panelCocina from '../assets/inicio/panel-cocina.webp';
import '../clara/tapas.css';

// Cómo funcionan hoy las tapas en la app (modo bar): la tapa gratis se pide al camarero;
// la app avisa de cuántas tocan y de las variedades por mesa, y las tapas de pago se
// piden aparte desde el móvil. Ya no existe el modo en que el cliente elige la tapa en la app.

const PASOS = [
  { t: 'Piden la bebida', d: 'Escanean el QR y piden su caña, refresco o copa desde el móvil.' },
  { t: 'La app cuenta sus tapas', d: 'Le avisa de cuántas tapas gratis le tocan y de que se las pida al camarero.' },
  { t: 'Llega a barra y cocina', d: 'El pedido entra en la pantalla de cocina, con las tapas de pago marcadas.' },
  { t: 'Pagan como siempre', d: 'En caja, o con tarjeta desde el móvil si activas el cobro online.' },
];

const VENTAJAS = [
  { t: 'La tapa incluida', d: 'Cada bebida con su tapa gratis.' },
  { t: 'Variedades por mesa', d: 'La mesa ve cuántas puede pedir en cada ronda.' },
  { t: 'Tapas extra de pago', d: 'Se piden aparte, con su precio.' },
  { t: 'Llamar al camarero', d: 'Un botón para que la mesa te avise.' },
  { t: 'Horas punta tranquilas', d: 'La terraza pide sola y tu equipo sirve.' },
  { t: 'Tú pones las reglas', d: 'Qué tapas van gratis y cuáles se cobran.' },
];

const PREGUNTAS = [
  { q: '¿ScanOrder entiende la tapa incluida con la bebida?', a: 'Sí. Cada bebida da derecho a su tapa y la app se lo dice al cliente: «Tu caña lleva 1 tapa gratis. Pídesela al camarero cuando te la traiga».' },
  { q: '¿El cliente elige la tapa en el móvil?', a: 'La tapa gratis se la pide al camarero, como siempre. La app le avisa de cuántas le tocan y de cuántas variedades puede pedir la mesa. Las tapas extra sí las pide desde el móvil, con su precio.' },
  { q: '¿Puedo cobrar algunas tapas?', a: 'Sí. Desde el panel marcas qué tapas van gratis con la bebida y cuáles se pueden pedir aparte, con su precio.' },
  { q: '¿Sirve para la terraza y las horas punta?', a: 'Justo para eso. Cuando se llena, los clientes piden solos desde el móvil y tu equipo se centra en servir.' },
];

// Móvil de ejemplo hecho en HTML con los textos que enseña la app en un bar.
const MovilTapas = () => (
  <figure className="movil movil--c tapas-mock" aria-label="Ejemplo de la carta de un bar con la tapa incluida">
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
    <section className="hero">
      <div className="caja">
        <h1>Carta QR para bares, con la tapa incluida.</h1>
        <p className="sub">Tus clientes piden la bebida desde el móvil y la app les dice cuántas tapas les tocan. Como los bares de toda la vida, pero sin liarse.</p>
        <div className="hero__acciones">
          <Link className="boton boton--oro" to="/presupuesto">Pide una demo</Link>
          <Link className="boton boton--borde" to="/para-bares#como">Cómo funciona</Link>
        </div>
      </div>
      <div className="escenario en-negro">
        <div className="caja">
          <Movil className="movil--s" src={movilCarta} alt="Carta digital con secciones y platos" lazy={false} />
          <MovilTapas />
          <Movil className="movil--s" src={movilExtras} alt="Pedido con sugerencia de extras" lazy={false} />
        </div>
      </div>
    </section>

    <section className="sec">
      <div className="caja"><div className="texto">
        <h2 className="titulo">En el bar, la bebida lleva su tapa.</h2>
        <p style={{ marginTop: 'var(--e3)' }}>ScanOrder lo entiende tal cual: cada bebida da derecho a su tapa, la app se lo dice al cliente y la tapa se la sirve tu camarero, como siempre.</p>
        <p>Si la mesa quiere más, pide las tapas extra desde el móvil, con su precio. Y la mesa sabe cuántas variedades puede pedir en cada ronda, para que la barra no se líe.</p>
      </div></div>
    </section>

    <section className="sec sec--alt" id="como">
      <div className="caja">
        <div className="cabecera">
          <h2 className="titulo">Cómo funciona en tu bar.</h2>
        </div>
        <Indice items={PASOS} numerada />
      </div>
    </section>

    <section className="sec">
      <div className="caja">
        <div className="cabecera">
          <h2 className="titulo">Ventajas para tu bar.</h2>
        </div>
        <Indice items={VENTAJAS} tres />
      </div>
    </section>

    <section className="sec negro en-negro">
      <div className="caja bloque">
        <div>
          <h2 className="titulo">Todo llega a la pantalla de cocina.</h2>
          <p>Bebidas, raciones y tapas entran por mesa en tiempo real. Las tapas que se cobran aparte salen marcadas para que nadie se equivoque.</p>
          <Puntos items={['Comandas por mesa, al momento', 'Tapas de pago bien marcadas', 'Avisos cuando una mesa llama']} />
        </div>
        <div>
          <Ventana src={panelCocina} alt="Pantalla de cocina con comandas por mesa" ancho="1600" alto="830" />
          <p className="nota-captura">Captura de demostración.</p>
        </div>
      </div>
    </section>

    <Preguntas preguntas={PREGUNTAS} />
    <Cierre titulo="¿Lo quieres en tu bar?" texto="Te montamos una demo con tus bebidas y tus tapas y te preparamos una propuesta, sin compromiso." />
  </Pagina>
);

export default ParaBares;
