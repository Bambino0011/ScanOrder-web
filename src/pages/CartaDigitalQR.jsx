import { Link } from 'react-router-dom';
import Pagina from '../clara/Pagina';
import Icono from '../clara/Icono';
import { Etiqueta, Movil, Chip, Pasos, Tarjetas, Puntos, Preguntas, Cierre } from '../clara/piezas';
import movilCarta from '../assets/inicio/movil-carta.webp';
import movilProducto from '../assets/inicio/movil-producto.webp';
import movilIdioma from '../assets/inicio/movil-idioma.webp';
import panelCarta from '../assets/inicio/panel-carta.webp';

const PASOS = [
  { icono: 'qr', t: 'Escanean el QR', d: 'El cliente apunta con la cámara al código de la mesa. La carta se abre sola, sin descargar ninguna app.' },
  { icono: 'carta', t: 'Ven la carta digital', d: 'Con fotos, alérgenos y descripciones, y en su idioma si hace falta.' },
  { icono: 'enviar', t: 'Piden por QR', d: 'Añaden los productos y envían el pedido. Llega directo a cocina y a barra.' },
  { icono: 'tarjeta', t: 'Pagan como prefieras', d: 'En caja, como siempre, o con tarjeta desde el móvil si activas el cobro online.' },
];

const VENTAJAS = [
  { icono: 'reloj', t: 'Menos idas y venidas', d: 'El camarero deja de ir a tomar nota y se centra en servir.', oro: true },
  { icono: 'chispa', t: 'Extras en el momento justo', d: 'La carta sugiere un extra o un maridaje mientras piden.' },
  { icono: 'check', t: 'Comandas claras', d: 'El pedido llega a cocina tal cual lo pide el cliente.' },
  { icono: 'editar', t: 'Siempre actualizada', d: 'Cambias precios o platos en segundos, sin reimprimir.' },
  { icono: 'idioma', t: 'En su idioma', d: 'La carta se traduce sola. Ideal en zonas con turismo.' },
  { icono: 'movil', t: 'Sin instalar nada', d: 'El cliente solo necesita la cámara del móvil.' },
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
    <section className="hero-p">
      <div className="caja">
        <div>
          <Etiqueta>Carta digital · Pedidos por QR</Etiqueta>
          <h1>Carta digital por QR para bares y restaurantes.</h1>
          <p className="sub">Tus clientes escanean el QR, ven la <strong>carta digital con fotos</strong> y hacen su <strong>pedido por QR</strong> desde la mesa. Sin apps y sin esperar a que pase el camarero.</p>
          <div className="hero__acciones">
            <Link className="boton boton--oro" to="/presupuesto">Pide una demo</Link>
            <Link className="boton boton--borde" to="/carta-digital-qr#como">Cómo funciona <Icono nombre="abajo" tam={18} /></Link>
          </div>
        </div>
        <div className="hero-p__visual">
          <Movil src={movilCarta} alt="Carta digital de ScanOrder con secciones y platos con foto" lazy={false} />
          <Chip className="chip--a" icono="qr" titulo="Mesa 7" detalle="Carta abierta" retraso=".7s" />
          <Chip className="chip--b" icono="escudo" titulo="Alérgenos" detalle="En cada plato" retraso=".95s" negro />
          <Chip className="chip--c" icono="check" titulo="Pedido enviado" detalle="A cocina y barra" retraso="1.2s" />
        </div>
      </div>
    </section>

    <section className="sec sec--blanca">
      <div className="caja bloque">
        <div className="bloque__visual aparece">
          <Movil src={movilProducto} alt="Ficha de un producto con foto, opciones y precio" />
          <Movil src={movilIdioma} alt="La carta traducida a otro idioma" />
        </div>
        <div className="texto aparece">
          <Etiqueta>Qué es</Etiqueta>
          <h2 className="titulo" style={{ margin: '1rem 0 1.25rem' }}>¿Qué es una carta digital por QR?</h2>
          <p>Es un menú al que tus clientes entran escaneando un <strong>código QR</strong> de la mesa. En lugar de una carta de papel, ven un <strong>menú digital</strong> en su propio móvil: con fotos de cada plato, precios al día, alérgenos y traducción a su idioma.</p>
          <p>Con ScanOrder, esa misma carta sirve además para <strong>pedir por QR</strong>: el pedido llega a cocina y a barra, y tú lo controlas todo desde el panel.</p>
        </div>
      </div>
    </section>

    <section className="sec" id="como">
      <div className="caja">
        <div className="cabecera cabecera--centro aparece">
          <Etiqueta>Paso a paso</Etiqueta>
          <h2 className="titulo">Cómo funciona el pedido por QR.</h2>
        </div>
        <Pasos pasos={PASOS} n={4} />
      </div>
    </section>

    <section className="sec sec--blanca">
      <div className="caja">
        <div className="cabecera aparece">
          <h2 className="titulo">Ventajas de la carta digital y los pedidos por QR.</h2>
        </div>
        <Tarjetas items={VENTAJAS} n={3} />
      </div>
    </section>

    <section className="sec negro en-negro">
      <div className="caja bloque">
        <div className="aparece">
          <Etiqueta>Tu carta, tu control</Etiqueta>
          <h2 className="titulo" style={{ marginTop: '1rem' }}>Cambia la carta en segundos.</h2>
          <p className="texto-2" style={{ marginTop: '1rem', fontSize: '1.125rem' }}>Desde el panel editas platos, precios, fotos y disponibilidad. Si se acaba algo, lo marcas y deja de salir en todas las mesas.</p>
          <Puntos items={['Sin reimprimir cartas', 'Platos agotados al momento', 'Cobro en caja o con tarjeta, como prefieras']} />
        </div>
        <div className="aparece">
          <figure className="ventana">
            <img src={panelCarta} alt="Editor de la carta con platos, precios y disponibilidad" width="1600" height="878" loading="lazy" decoding="async" />
          </figure>
          <p className="texto-2" style={{ marginTop: '.75rem', fontSize: '.8125rem' }}>Captura de demostración.</p>
        </div>
      </div>
    </section>

    <section className="sec sec--blanca">
      <div className="caja">
        <Link className="tipo aparece" to="/para-bares" style={{ minHeight: '16rem' }}>
          <span className="tipo__ico" style={{ color: 'var(--oro)' }}><Icono nombre="cerveza" tam={44} grosor={1.6} /></span>
          <Etiqueta>¿Tienes un bar?</Etiqueta>
          <h3>Carta QR con la tapa incluida.</h3>
          <p>Cada bebida con su tapa, como en los bares de toda la vida.</p>
          <span className="enlace">Ver ScanOrder para bares <Icono nombre="flecha" tam={18} /></span>
        </Link>
      </div>
    </section>

    <Preguntas preguntas={PREGUNTAS} />
    <Cierre titulo="¿Quieres la carta digital en tu local?" texto="Te la enseñamos funcionando con una demo y te preparamos una propuesta a medida, sin compromiso." />
  </Pagina>
);

export default CartaDigitalQR;
