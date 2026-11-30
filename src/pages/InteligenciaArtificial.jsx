import { Link } from 'react-router-dom';
import Pagina from '../clara/Pagina';
import Icono from '../clara/Icono';
import { Etiqueta, Movil, Ventana, Chip, Pasos, Puntos, Preguntas, Cierre } from '../clara/piezas';
import movilSumiller from '../assets/inicio/movil-sumiller.webp';
import movilSumillerResp from '../assets/app/sommelier-resp.webp';
import movilIdioma from '../assets/inicio/movil-idioma.webp';
import movilExtras from '../assets/inicio/movil-extras.webp';
import panelAnaliticas from '../assets/inicio/panel-analiticas.webp';

const USOS = [
  { icono: 'copa', t: 'Sumiller digital', d: 'Recomienda platos y maridajes a cada cliente, según lo que le apetece y lo que hay en tu carta.' },
  { icono: 'idioma', t: 'Carta en su idioma', d: 'La IA traduce la carta para que cada cliente la lea en su idioma, sin que tú toques nada.' },
  { icono: 'chispa', t: 'Extras en el momento justo', d: 'Al pedir, la carta propone un postre, una copa o un café que encaja con el pedido.' },
];

const PREGUNTAS = [
  { q: '¿La IA recomienda platos al cliente?', a: 'Sí. El sumiller digital propone platos y maridajes según lo que el cliente le cuenta, siempre con lo que hay en tu carta.' },
  { q: '¿Cómo traduce la carta?', a: 'La IA traduce los nombres y las descripciones de tus platos. El cliente ve la carta en su idioma sin que tengas que hacer nada.' },
  { q: '¿Qué veo yo en el panel?', a: 'Tus ventas, el ticket medio, la tendencia y los productos que más se venden. Así sabes qué funciona y qué conviene revisar de la carta.' },
  { q: '¿Tengo que saber de tecnología?', a: 'No. Todo funciona solo y te lo enseñamos en la demo.' },
];

const InteligenciaArtificial = () => (
  <Pagina seo={{
    title: 'Inteligencia artificial para restaurantes y bares | ScanOrder',
    description: 'La IA de ScanOrder recomienda platos y maridajes a tus clientes con un sumiller digital, traduce la carta a su idioma y sugiere extras al pedir. IA para hostelería.',
    path: '/inteligencia-artificial',
  }}>
    <section className="hero-p">
      <div className="caja">
        <div>
          <Etiqueta>Inteligencia artificial · Hostelería</Etiqueta>
          <h1>Inteligencia artificial para tu restaurante o bar.</h1>
          <p className="sub">Un <strong>sumiller digital</strong> que recomienda en cada mesa, la carta <strong>traducida</strong> al idioma de cada cliente y <strong>sugerencias</strong> en el momento de pedir.</p>
          <div className="hero__acciones">
            <Link className="boton boton--oro" to="/presupuesto">Pide una demo</Link>
            <Link className="boton boton--borde" to="/inteligencia-artificial#usos">Qué hace <Icono nombre="abajo" tam={18} /></Link>
          </div>
        </div>
        <div className="hero-p__visual">
          <Movil src={movilSumillerResp} alt="Sumiller digital recomendando platos al cliente" lazy={false} />
          <Chip className="chip--a" burbuja titulo="¿Qué me recomiendas para desayunar algo dulce?" retraso=".7s" />
          <Chip className="chip--b" icono="chispa" titulo="Sumiller digital" detalle="Te va perfecto: gofre" retraso="1s" negro />
        </div>
      </div>
    </section>

    <section className="sec sec--blanca" id="usos">
      <div className="caja">
        <div className="cabecera cabecera--centro aparece">
          <Etiqueta>Lo que hace</Etiqueta>
          <h2 className="titulo">Tres formas en que la IA trabaja por ti.</h2>
        </div>
        <Pasos pasos={USOS} />
      </div>
    </section>

    <section className="sec">
      <div className="caja">
        <div className="bloque">
          <div className="bloque__visual aparece">
            <Movil src={movilSumiller} alt="Sumiller digital abierto en la carta" />
            <Movil src={movilSumillerResp} alt="Recomendaciones del sumiller con platos de la carta" />
          </div>
          <div className="aparece">
            <Etiqueta>Sumiller digital</Etiqueta>
            <h3>Recomienda como un camarero experto.</h3>
            <p>El cliente le cuenta lo que le apetece y el sumiller le propone platos y maridajes de tu carta, con su foto y su precio, listos para añadir al pedido.</p>
            <Puntos items={['Solo recomienda lo que hay en tu carta', 'Maridajes para cada plato', 'Un experto en cada mesa, sin sumar personal']} />
          </div>
        </div>

        <div className="bloque bloque--inv">
          <div className="bloque__visual aparece">
            <Movil src={movilIdioma} alt="La carta traducida al árabe" />
          </div>
          <div className="aparece">
            <Etiqueta>Traducción</Etiqueta>
            <h3>Tu carta, en el idioma de cada cliente.</h3>
            <p>Los turistas leen la carta en su idioma, con los nombres y las descripciones traducidos. Tú solo escribes la carta una vez.</p>
            <Puntos items={['Varios idiomas', 'Nombres y descripciones traducidos', 'Útil en zonas turísticas']} />
          </div>
        </div>

        <div className="bloque">
          <div className="bloque__visual aparece">
            <Movil src={movilExtras} alt="Pedido con sugerencia de extras" />
          </div>
          <div className="aparece">
            <Etiqueta>Venta sugerida</Etiqueta>
            <h3>El extra adecuado, sin presionar.</h3>
            <p>Mientras pide, la carta le propone un postre, una copa o un café que encaja con lo que lleva. Una sugerencia natural, como la haría un buen camarero.</p>
            <Puntos items={['Postres, copas y cafés', 'Se añade con un toque', 'Sin que tu equipo tenga que «vender»']} />
          </div>
        </div>
      </div>
    </section>

    <section className="sec negro en-negro">
      <div className="caja bloque">
        <div className="aparece">
          <Etiqueta>En tu panel</Etiqueta>
          <h2 className="titulo" style={{ marginTop: '1rem' }}>Y tú decides con datos.</h2>
          <p className="texto-2" style={{ marginTop: '1rem', fontSize: '1.125rem' }}>En el panel ves tus ingresos, el ticket medio, la tendencia y los productos que más se venden. Así sabes qué funciona y qué conviene revisar de la carta.</p>
          <Puntos items={['Ventas y ticket medio', 'Productos más vendidos', 'La evolución de tu local']} />
        </div>
        <div className="aparece">
          <Ventana src={panelAnaliticas} alt="Panel de analíticas con ventas y productos más vendidos" ancho="1600" alto="869" />
          <p className="texto-2" style={{ marginTop: '.75rem', fontSize: '.8125rem' }}>Captura de demostración.</p>
        </div>
      </div>
    </section>

    <Preguntas preguntas={PREGUNTAS} />
    <Cierre titulo="Pon la IA a trabajar en tu local." texto="Te enseñamos el sumiller y la carta traducida funcionando, con una demo y sin compromiso." />
  </Pagina>
);

export default InteligenciaArtificial;
