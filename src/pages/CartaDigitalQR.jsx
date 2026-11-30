import { Link } from 'react-router-dom';
import Pagina from '../clara/Pagina';
import { Movil, Ventana, Puntos, Indice, Preguntas, Cierre } from '../clara/piezas';
import movilCarta from '../assets/inicio/movil-carta.webp';
import movilProducto from '../assets/inicio/movil-producto.webp';
import movilIdioma from '../assets/inicio/movil-idioma.webp';
import movilExtras from '../assets/inicio/movil-extras.webp';
import panelCarta from '../assets/inicio/panel-carta.webp';

const PASOS = [
  { t: 'Escanean el QR', d: 'Con la cámara del móvil. La carta se abre sola, sin descargar ninguna app.' },
  { t: 'Ven la carta digital', d: 'Con fotos, alérgenos y descripciones, en su idioma si hace falta.' },
  { t: 'Piden por QR', d: 'Añaden los productos y envían el pedido a cocina y a barra.' },
  { t: 'Pagan como prefieras', d: 'En caja, como siempre, o con tarjeta desde el móvil si activas el cobro online.' },
];

const VENTAJAS = [
  { t: 'Menos idas y venidas', d: 'El camarero deja de ir a tomar nota y se centra en servir.' },
  { t: 'Extras en el momento justo', d: 'La carta sugiere un extra mientras piden.' },
  { t: 'Comandas claras', d: 'El pedido llega a cocina tal cual lo pide el cliente.' },
  { t: 'Siempre actualizada', d: 'Cambias precios o platos en segundos, sin reimprimir.' },
  { t: 'En su idioma', d: 'La carta se traduce sola. Útil en zonas con turismo.' },
  { t: 'Sin instalar nada', d: 'El cliente solo necesita la cámara del móvil.' },
];

const PREGUNTAS = [
  { q: '¿El cliente necesita descargar una app?', a: 'No. Con la cámara del móvil escanea el QR y la carta digital se abre en el navegador al instante.' },
  { q: '¿Sirve para bares además de restaurantes y cafeterías?', a: 'Sí. ScanOrder está pensado para toda la hostelería, incluidos los bares: contempla incluso la tapa incluida con la bebida.' },
  { q: '¿Puedo cambiar la carta yo mismo?', a: 'Sí. Editas precios, fotos y platos desde el panel en segundos, y se actualiza al momento en todas las mesas.' },
  { q: '¿Cómo se cobra?', a: 'Como prefieras: en caja como siempre, o con tarjeta desde el móvil si activas el cobro online. El dinero de la tarjeta va directo a tu cuenta.' },
  { q: '¿Tengo que cambiar mi TPV?', a: 'No. ScanOrder funciona junto a lo que ya usas en tu local.' },
];

const CartaDigitalQR = () => (
  <Pagina seo={{
    title: 'Carta digital por QR para bares y restaurantes | ScanOrder',
    description: 'Carta digital y pedidos por QR para bares, restaurantes y cafeterías. Tus clientes escanean, ven el menú digital con fotos y piden desde la mesa. Sin apps y junto a tu TPV.',
    path: '/carta-digital-qr',
  }}>
    <section className="hero">
      <div className="caja">
        <h1>Carta digital por QR para bares y restaurantes.</h1>
        <p className="sub">Tus clientes escanean el QR, ven la carta con fotos y piden desde la mesa. Sin apps y sin esperar a que pase el camarero.</p>
        <div className="hero__acciones">
          <Link className="boton boton--oro" to="/presupuesto">Pide una demo</Link>
          <Link className="boton boton--borde" to="/carta-digital-qr#como">Cómo funciona</Link>
        </div>
      </div>
      <div className="escenario en-negro">
        <div className="caja">
          <Movil className="movil--s" src={movilProducto} alt="Ficha de un producto con foto, opciones y precio" lazy={false} />
          <Movil className="movil--c" src={movilCarta} alt="Carta digital de ScanOrder con secciones y platos con foto" lazy={false} />
          <Movil className="movil--s" src={movilIdioma} alt="La carta traducida a otro idioma" lazy={false} />
        </div>
      </div>
    </section>

    <section className="sec">
      <div className="caja bloque">
        <div className="bloque__visual">
          <Movil src={movilProducto} alt="Ficha de un producto con foto y extras" />
          <Movil src={movilExtras} alt="Pedido con sugerencia de extras" />
        </div>
        <div className="texto">
          <h2 className="titulo">¿Qué es una carta digital por QR?</h2>
          <p style={{ marginTop: 'var(--e3)' }}>Es un menú al que tus clientes entran escaneando un <strong>código QR</strong> de la mesa. En lugar de una carta de papel, ven un <strong>menú digital</strong> en su propio móvil: con fotos de cada plato, precios al día, alérgenos y traducción a su idioma.</p>
          <p>Con ScanOrder, esa misma carta sirve además para <strong>pedir por QR</strong>: el pedido llega a cocina y a barra, y tú lo controlas todo desde el panel.</p>
        </div>
      </div>
    </section>

    <section className="sec sec--alt" id="como">
      <div className="caja">
        <div className="cabecera">
          <h2 className="titulo">Cómo funciona el pedido por QR.</h2>
        </div>
        <Indice items={PASOS} numerada />
      </div>
    </section>

    <section className="sec">
      <div className="caja">
        <div className="cabecera">
          <h2 className="titulo">Ventajas de la carta digital y los pedidos por QR.</h2>
        </div>
        <Indice items={VENTAJAS} tres />
        <p className="texto" style={{ marginTop: 'var(--e4)' }}>
          <Link className="ir-suelto" to="/para-bares">¿Tienes un bar? Mira ScanOrder con la tapa incluida</Link>
        </p>
      </div>
    </section>

    <section className="sec negro en-negro">
      <div className="caja bloque">
        <div>
          <h2 className="titulo">Cambia la carta en segundos.</h2>
          <p>Desde el panel editas platos, precios, fotos y disponibilidad. Si se acaba algo, lo marcas y deja de salir en todas las mesas.</p>
          <Puntos items={['Sin reimprimir cartas', 'Platos agotados al momento', 'Publicas y se ve al instante']} />
        </div>
        <div>
          <Ventana src={panelCarta} alt="Editor de la carta con platos, precios y disponibilidad" ancho="1600" alto="878" />
          <p className="nota-captura">Captura de demostración.</p>
        </div>
      </div>
    </section>

    <Preguntas preguntas={PREGUNTAS} />
    <Cierre titulo="¿Quieres la carta digital en tu local?" texto="Te la enseñamos funcionando con una demo y te preparamos una propuesta a medida, sin compromiso." />
  </Pagina>
);

export default CartaDigitalQR;
