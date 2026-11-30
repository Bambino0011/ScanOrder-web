import { Link } from 'react-router-dom';
import Pagina from '../clara/Pagina';
import { Movil, Ventana, Puntos, Indice, Preguntas, Cierre } from '../clara/piezas';
import movilCarta from '../assets/inicio/movil-carta.webp';
import movilProducto from '../assets/inicio/movil-producto.webp';
import movilExtras from '../assets/inicio/movil-extras.webp';
import movilIdioma from '../assets/inicio/movil-idioma.webp';
import movilSumiller from '../assets/inicio/movil-sumiller.webp';
import movilPago from '../assets/app/checkout.webp';
import movilValoracion from '../assets/app/rating.webp';
import panelCocina from '../assets/inicio/panel-cocina.webp';
import panelAnaliticas from '../assets/inicio/panel-analiticas.webp';
import panelCarta from '../assets/inicio/panel-carta.webp';
import panelLocales from '../assets/inicio/panel-locales.webp';

// Portada «Clara» (propuesta B del rediseño, elegida por Marwan el 30-nov-2026).
// Solo dice lo que el producto hace hoy: sin cifras ni promesas sin comprobar.

const PASOS = [
  { t: 'Escanean el QR de la mesa', d: 'Con la cámara del móvil. Sin descargar nada y sin registrarse.' },
  { t: 'Ven la carta y piden', d: 'Con fotos, alérgenos y extras. Revisan el pedido y lo envían.' },
  { t: 'Llega a cocina y a barra', d: 'Al momento, en la pantalla de cocina. Tu equipo se centra en servir.' },
];

const LOCALES = [
  { to: '/carta-digital-qr', t: 'Restaurantes y cafeterías', d: 'Carta digital con fotos y pedido desde la mesa.', ir: 'Ver carta digital QR' },
  { to: '/para-bares', t: 'Bares de tapas', d: 'Cada bebida con su tapa, como toda la vida.', ir: 'Ver para bares' },
  { to: '/inteligencia-artificial', t: 'Con inteligencia artificial', d: 'Sumiller digital y la carta en el idioma de cada cliente.', ir: 'Ver la IA' },
];

const INCLUYE = [
  { t: 'Carta digital por QR', d: 'Con fotos y alérgenos.' },
  { t: 'Pedido desde la mesa', d: 'Llega a cocina y a barra.' },
  { t: 'Panel del jefe', d: 'Carta, cocina y cifras.' },
  { t: 'Varios idiomas', d: 'Traducción automática.' },
  { t: 'Sumiller digital', d: 'Platos y maridajes.' },
  { t: 'Venta sugerida', d: 'Extras al pedir.' },
  { t: 'Varios locales', d: 'Un solo panel.' },
  { t: 'Junto a tu TPV', d: 'No cambias lo que ya usas.' },
];

const PREGUNTAS = [
  { q: '¿Mis clientes tienen que descargar una app?', a: 'No. Escanean el QR con la cámara del móvil y la carta se abre al instante en el navegador. Sin apps y sin registros.' },
  { q: '¿Tengo que cambiar mi TPV o mi caja?', a: 'No. ScanOrder funciona junto a tu sistema actual. No necesitas cambiar nada de lo que ya usas.' },
  { q: '¿Cómo pagan mis clientes?', a: 'Como tú prefieras: en caja, como siempre, o con tarjeta desde el móvil si activas el cobro online. El dinero de la tarjeta va directo a tu cuenta.' },
  { q: '¿Puedo cambiar la carta yo mismo?', a: 'Sí. Editas productos, precios y disponibilidad desde el panel en segundos, y se publica al instante.' },
  { q: '¿Sirve para varios locales?', a: 'Sí. Puedes llevar varios locales desde un único panel, con las cifras de cada uno.' },
  { q: '¿Cuánto cuesta?', a: 'Adaptamos el plan a tu tipo de local. Pide una demo y te preparamos una propuesta a medida, sin compromiso.' },
];

const Inicio = () => (
  <Pagina seo={{
    title: 'ScanOrder — Pedidos por QR para tu restaurante',
    description: 'Carta digital por QR y pedido desde la mesa que llega a cocina y barra. Sin apps para tus clientes y junto a tu TPV. Pide una demo de ScanOrder para tu bar o restaurante.',
    path: '/',
  }}>
    <section className="hero">
      <div className="caja">
        <h1>La carta y el pedido de tu local, en el móvil del cliente.</h1>
        <p className="sub">Escanean el QR de la mesa, ven la carta con fotos y piden. El pedido llega a cocina y a barra.</p>
        <div className="hero__acciones">
          <Link className="boton boton--oro" to="/presupuesto">Pide una demo</Link>
          <Link className="boton boton--borde" to="/#cliente">Ver cómo se ve</Link>
        </div>
      </div>
      <div className="escenario en-negro">
        <div className="caja">
          <Movil className="movil--s" src={movilProducto} alt="Ficha de un producto con extras para elegir" lazy={false} />
          <Movil className="movil--c" src={movilCarta} alt="Carta digital de ScanOrder con secciones y platos con foto" lazy={false} />
          <Movil className="movil--s" src={movilSumiller} alt="Sumiller digital recomendando platos" lazy={false} />
        </div>
      </div>
    </section>

    <section className="sec sec--alt" id="como">
      <div className="caja">
        <div className="cabecera">
          <h2 className="titulo">Así de fácil, en tres pasos.</h2>
          <p>Para tu cliente, una carta en su móvil. Para tu equipo, una comanda clara en cocina.</p>
        </div>
        <Indice items={PASOS} numerada tres />
      </div>
    </section>

    <section className="sec" id="cliente">
      <div className="caja">
        <div className="cabecera">
          <h2 className="titulo">Lo que ve y hace tu cliente.</h2>
          <p>Sin descargar nada y sin registrarse. Solo la cámara del móvil.</p>
          <p className="aviso">Todas las capturas son de demostración.</p>
        </div>

        <div className="bloque">
          <div className="bloque__visual">
            <Movil src={movilCarta} alt="Carta con secciones, fotos y precios" />
          </div>
          <div>
            <h3>Una carta con fotos que se abre con la cámara.</h3>
            <p>El cliente apunta al QR de la mesa y la carta se abre sola en el navegador.</p>
            <Puntos items={['Fotos, descripciones y alérgenos', 'Siempre actualizada, sin reimprimir', 'Sin apps y sin registros']} />
          </div>
        </div>

        <div className="bloque bloque--inv">
          <div className="bloque__visual">
            <Movil src={movilProducto} alt="Ficha de un café con leche con opciones" />
            <Movil src={movilExtras} alt="Pedido con sugerencia de extras" />
          </div>
          <div>
            <h3>Pide a su ritmo, desde la mesa.</h3>
            <p>Elige extras y modificadores, revisa el pedido y lo envía. Cocina y barra lo reciben tal cual.</p>
            <Puntos items={['Extras y modificadores a su gusto', 'Sugerencias en el momento justo', 'El camarero deja de ir y venir a tomar nota']} />
          </div>
        </div>

        <div className="bloque">
          <div className="bloque__visual">
            <Movil src={movilIdioma} alt="La carta traducida al árabe" />
            <Movil src={movilSumiller} alt="Sumiller digital con recomendaciones" />
          </div>
          <div>
            <h3>Habla su idioma y le recomienda.</h3>
            <p>La carta se traduce al idioma de cada cliente. El sumiller digital propone platos y maridajes.</p>
            <Puntos items={['Varios idiomas, sin que toques nada', 'Recomendaciones de platos y maridajes', 'Útil en zonas turísticas']} />
          </div>
        </div>

        <div className="bloque bloque--inv">
          <div className="bloque__visual">
            <Movil src={movilPago} alt="Confirmación del pedido con pago con tarjeta o en efectivo" />
            <Movil src={movilValoracion} alt="Pantalla de valoración al terminar" />
          </div>
          <div>
            <h3>Paga como prefieras tú.</h3>
            <p>En caja, como siempre, o con tarjeta desde el móvil si activas el cobro online. Al terminar, puede dejarte su valoración.</p>
            <Puntos items={['Efectivo o tarjeta: lo decides tú', 'El dinero de la tarjeta va directo a tu cuenta', 'Valoraciones que solo ves tú']} />
          </div>
        </div>
      </div>
    </section>

    <section className="sec negro en-negro" id="jefe">
      <div className="caja">
        <div className="cabecera">
          <h2 className="titulo">Y para ti, todo el local en un panel.</h2>
          <p>Cocina, carta y cifras en el mismo sitio, desde el ordenador o la tablet.</p>
        </div>
        <div className="jefe">
          <div className="jefe__a">
            <Ventana tipo="cocina" src={panelCocina} alt="Pantalla de cocina con comandas por mesa" ancho="1600" alto="830" />
            <h3>Cocina conectada</h3>
            <p>Las comandas entran en tiempo real, con temporizadores, llamadas y estados.</p>
          </div>
          <div className="jefe__b">
            <Ventana tipo="rec" src={panelAnaliticas} alt="Panel de analíticas con ventas y productos más vendidos" ancho="1600" alto="869" />
            <h3>Decisiones con datos</h3>
            <p>Ingresos, ticket medio, tendencia y productos más vendidos.</p>
          </div>
          <div className="jefe__c">
            <Ventana tipo="rec" src={panelCarta} alt="Editor de la carta con platos, precios y disponibilidad" ancho="1600" alto="878" />
            <h3>Tu carta, a tu manera</h3>
            <p>Edita productos, precios y disponibilidad en segundos y publica al instante.</p>
          </div>
          <div className="jefe__d">
            <Ventana tipo="rec" src={panelLocales} alt="Panel con el estado de varios locales" ancho="1600" alto="881" />
            <h3>Varios locales, un panel</h3>
            <p>Gestiona toda tu cadena desde un único sitio, con las cifras de cada local.</p>
          </div>
          <p className="nota">Capturas de demostración.</p>
        </div>
      </div>
    </section>

    <section className="sec sec--alt" id="locales">
      <div className="caja">
        <div className="cabecera">
          <h2 className="titulo">Para cada tipo de local.</h2>
          <p>Mira cómo encaja ScanOrder en el tuyo.</p>
        </div>
        <ul className="indice indice--3">
          {LOCALES.map((l) => (
            <li key={l.to}>
              <Link className="fila-enlace" to={l.to}>{l.t}<span>{l.d}</span><span className="ir">{l.ir}</span></Link>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="sec" id="incluye">
      <div className="caja">
        <div className="cabecera">
          <h2 className="titulo">Qué incluye ScanOrder.</h2>
        </div>
        <Indice items={INCLUYE} />
      </div>
    </section>

    <Preguntas preguntas={PREGUNTAS} />
    <Cierre />
  </Pagina>
);

export default Inicio;
