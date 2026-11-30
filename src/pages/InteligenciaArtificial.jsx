import { Link } from 'react-router-dom';
import Pagina from '../clara/Pagina';
import { Movil, Ventana, Puntos, Indice, Preguntas, Cierre } from '../clara/piezas';
import movilSumiller from '../assets/inicio/movil-sumiller.webp';
import movilSumillerResp from '../assets/app/sommelier-resp.webp';
import movilIdioma from '../assets/inicio/movil-idioma.webp';
import movilExtras from '../assets/inicio/movil-extras.webp';
import panelAnaliticas from '../assets/inicio/panel-analiticas.webp';

const USOS = [
  { t: 'Sumiller digital', d: 'Recomienda platos y maridajes según lo que le apetece al cliente.' },
  { t: 'Carta en su idioma', d: 'Traduce la carta para que cada cliente la lea en el suyo.' },
  { t: 'Extras al pedir', d: 'Propone un postre, una copa o un café que encaja con el pedido.' },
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
    <section className="hero">
      <div className="caja">
        <h1>Inteligencia artificial para tu restaurante o bar.</h1>
        <p className="sub">Un sumiller digital que recomienda en cada mesa, la carta en el idioma de cada cliente y sugerencias en el momento de pedir.</p>
        <div className="hero__acciones">
          <Link className="boton boton--oro" to="/presupuesto">Pide una demo</Link>
          <Link className="boton boton--borde" to="/inteligencia-artificial#usos">Qué hace</Link>
        </div>
      </div>
      <div className="escenario en-negro">
        <div className="caja">
          <Movil className="movil--s" src={movilSumiller} alt="Sumiller digital abierto en la carta" lazy={false} />
          <Movil className="movil--c" src={movilSumillerResp} alt="Sumiller digital recomendando platos al cliente" lazy={false} />
          <Movil className="movil--s" src={movilIdioma} alt="La carta traducida al árabe" lazy={false} />
        </div>
      </div>
    </section>

    <section className="sec sec--alt" id="usos">
      <div className="caja">
        <div className="cabecera">
          <h2 className="titulo">Tres formas en que la IA trabaja por ti.</h2>
        </div>
        <Indice items={USOS} numerada tres />
      </div>
    </section>

    <section className="sec">
      <div className="caja">
        <div className="bloque">
          <div className="bloque__visual">
            <Movil src={movilSumiller} alt="Sumiller digital abierto en la carta" />
            <Movil src={movilSumillerResp} alt="Recomendaciones del sumiller con platos de la carta" />
          </div>
          <div>
            <h3>Recomienda como un camarero experto.</h3>
            <p>El cliente le cuenta lo que le apetece y el sumiller le propone platos y maridajes de tu carta, con su foto y su precio, listos para añadir al pedido.</p>
            <Puntos items={['Solo recomienda lo que hay en tu carta', 'Maridajes para cada plato', 'Un experto en cada mesa, sin sumar personal']} />
          </div>
        </div>

        <div className="bloque bloque--inv">
          <div className="bloque__visual">
            <Movil src={movilIdioma} alt="La carta traducida al árabe" />
          </div>
          <div>
            <h3>Tu carta, en el idioma de cada cliente.</h3>
            <p>Los turistas leen la carta en su idioma, con los nombres y las descripciones traducidos. Tú solo escribes la carta una vez.</p>
            <Puntos items={['Varios idiomas', 'Nombres y descripciones traducidos', 'Útil en zonas turísticas']} />
          </div>
        </div>

        <div className="bloque">
          <div className="bloque__visual">
            <Movil src={movilExtras} alt="Pedido con sugerencia de extras" />
          </div>
          <div>
            <h3>El extra adecuado, sin presionar.</h3>
            <p>Mientras pide, la carta le propone un postre, una copa o un café que encaja con lo que lleva. Como lo haría un buen camarero.</p>
            <Puntos items={['Postres, copas y cafés', 'Se añade con un toque', 'Sin que tu equipo tenga que «vender»']} />
          </div>
        </div>
      </div>
    </section>

    <section className="sec negro en-negro">
      <div className="caja bloque">
        <div>
          <h2 className="titulo">Y tú decides con datos.</h2>
          <p>En el panel ves tus ingresos, el ticket medio, la tendencia y los productos que más se venden. Así sabes qué funciona y qué conviene revisar de la carta.</p>
          <Puntos items={['Ventas y ticket medio', 'Productos más vendidos', 'La evolución de tu local']} />
        </div>
        <div>
          <Ventana src={panelAnaliticas} alt="Panel de analíticas con ventas y productos más vendidos" ancho="1600" alto="869" />
          <p className="nota-captura">Captura de demostración.</p>
        </div>
      </div>
    </section>

    <Preguntas preguntas={PREGUNTAS} />
    <Cierre titulo="Pon la IA a trabajar en tu local." texto="Te enseñamos el sumiller y la carta traducida funcionando, con una demo y sin compromiso." />
  </Pagina>
);

export default InteligenciaArtificial;
