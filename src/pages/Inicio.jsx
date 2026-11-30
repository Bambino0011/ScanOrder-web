import { useState } from 'react';
import { Link } from 'react-router-dom';
import LegalModal from '../components/LegalModal';
import useSeo from '../hooks/useSeo';
import emblema from '../assets/inicio/emblema-negro.png';
import movilCarta from '../assets/inicio/movil-carta.webp';
import movilProducto from '../assets/inicio/movil-producto.webp';
import movilExtras from '../assets/inicio/movil-extras.webp';
import movilIdioma from '../assets/inicio/movil-idioma.webp';
import movilSumiller from '../assets/inicio/movil-sumiller.webp';
import panelCocina from '../assets/inicio/panel-cocina.webp';
import panelAnaliticas from '../assets/inicio/panel-analiticas.webp';
import panelCarta from '../assets/inicio/panel-carta.webp';
import panelLocales from '../assets/inicio/panel-locales.webp';
import './Inicio.css';

// Portada «Clara» (propuesta B del rediseño de nov-2026, elegida por Marwan el 30-nov-2026).
// Solo dice lo que el producto hace hoy: sin cifras ni promesas sin comprobar.

const WHATSAPP = 'https://wa.me/34602592328?text=Hola,%20quiero%20información%20sobre%20ScanOrder';

const Movil = ({ src, alt, className = '', lazy = true }) => (
  <figure className={`movil ${className}`.trim()}>
    <img src={src} alt={alt} width="760" height="1647" loading={lazy ? 'lazy' : undefined} />
  </figure>
);

const Ventana = ({ src, alt, tipo, ancho, alto }) => (
  <figure className={`ventana ventana--${tipo}`}>
    <img src={src} alt={alt} width={ancho} height={alto} loading="lazy" />
  </figure>
);

// Desplazamiento suave a una sección de esta página (respeta «reducir movimiento»).
const irA = (e) => {
  const id = e.currentTarget.getAttribute('href').slice(1);
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'start' });
  window.history.replaceState(null, '', `#${id}`);
};

const Marca = () => (
  <a className="marca" href="#arriba" onClick={irA} aria-label="ScanOrder, inicio">
    <img className="emblema" src={emblema} alt="" width="320" height="274" />
    <span>scanorder</span>
  </a>
);

const Inicio = () => {
  useSeo({
    title: 'ScanOrder — Pedidos por QR para tu restaurante',
    description: 'Carta digital por QR y pedido desde la mesa que llega a cocina y barra. Sin apps para tus clientes y junto a tu TPV. Pide una demo de ScanOrder para tu bar o restaurante.',
    path: '/',
  });
  const [modal, setModal] = useState(null);
  const abrir = (nombre) => (e) => { e.preventDefault(); setModal(nombre); };

  return (
    <div className="inicio" id="arriba">
      <a className="sr" href="#contenido">Ir al contenido</a>

      <header className="cab">
        <div className="caja">
          <Marca />
          <nav aria-label="Principal">
            <a href="#cliente" onClick={irA}>Para tus clientes</a>
            <a href="#jefe" onClick={irA}>Para ti</a>
            <a href="#incluye" onClick={irA}>Qué incluye</a>
            <a href="#preguntas" onClick={irA}>Preguntas</a>
          </nav>
          <Link className="boton boton--oro boton--chico" to="/presupuesto">Pide una demo</Link>
        </div>
      </header>

      <main id="contenido">
        <section className="hero">
          <div className="caja">
            <h1>La carta y el pedido de tu local, en el móvil del cliente.</h1>
            <p className="sub">Escanean el QR de la mesa, ven la carta con fotos y piden. El pedido llega a cocina y a barra.</p>
            <div className="hero__acciones">
              <Link className="boton boton--oro" to="/presupuesto">Pide una demo</Link>
              <a className="boton boton--borde" href="#cliente" onClick={irA}>Ver cómo se ve</a>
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
                <ul className="puntos">
                  <li>Fotos, descripciones y alérgenos</li>
                  <li>Siempre actualizada, sin reimprimir</li>
                  <li>Sin apps y sin registros</li>
                </ul>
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
                <ul className="puntos">
                  <li>Extras y modificadores a su gusto</li>
                  <li>Sugerencias en el momento justo</li>
                  <li>El camarero deja de ir y venir a tomar nota</li>
                </ul>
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
                <ul className="puntos">
                  <li>Varios idiomas, sin que toques nada</li>
                  <li>Recomendaciones de platos y maridajes</li>
                  <li>Útil en zonas turísticas</li>
                </ul>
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

        <section className="sec" id="incluye">
          <div className="caja">
            <div className="cabecera">
              <h2 className="titulo">Qué incluye ScanOrder.</h2>
            </div>
            <ul className="indice">
              <li>Carta digital por QR<span>Con fotos y alérgenos.</span></li>
              <li>Pedido desde la mesa<span>Llega a cocina y a barra.</span></li>
              <li>Panel del jefe<span>Carta, cocina y cifras.</span></li>
              <li>Varios idiomas<span>Traducción automática.</span></li>
              <li>Sumiller digital<span>Platos y maridajes.</span></li>
              <li>Venta sugerida<span>Extras al pedir.</span></li>
              <li>Varios locales<span>Un solo panel.</span></li>
              <li>Junto a tu TPV<span>No cambias lo que ya usas.</span></li>
            </ul>
          </div>
        </section>

        <section className="sec sec--alt" id="preguntas">
          <div className="caja faq">
            <h2 className="titulo">Preguntas frecuentes.</h2>
            <div>
              <details open>
                <summary>¿Mis clientes tienen que descargar una app?</summary>
                <p>No. Escanean el QR con la cámara del móvil y la carta se abre al instante en el navegador. Sin apps y sin registros.</p>
              </details>
              <details>
                <summary>¿Tengo que cambiar mi TPV o mi caja?</summary>
                <p>No. ScanOrder funciona junto a tu sistema actual. No necesitas cambiar nada de lo que ya usas.</p>
              </details>
              <details>
                <summary>¿Puedo cambiar la carta yo mismo?</summary>
                <p>Sí. Editas productos, precios y disponibilidad desde el panel en segundos, y se publica al instante.</p>
              </details>
              <details>
                <summary>¿Sirve para varios locales?</summary>
                <p>Sí. Puedes llevar varios locales desde un único panel, con las cifras de cada uno.</p>
              </details>
              <details>
                <summary>¿Cuánto cuesta?</summary>
                <p>Adaptamos el plan a tu tipo de local. Pide una demo y te preparamos una propuesta a medida, sin compromiso.</p>
              </details>
            </div>
          </div>
        </section>

        <section className="cierre">
          <div className="caja">
            <div className="cierre__bloque">
              <h2>Míralo funcionando en tu local.</h2>
              <div>
                <p>Cuéntanos cómo es tu bar o tu restaurante y te enseñamos ScanOrder con una demo. Sin compromiso.</p>
                <div className="cierre__acciones">
                  <Link className="boton boton--negro" to="/presupuesto">Pide una demo</Link>
                  <a className="boton boton--borde" href={WHATSAPP} target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="pie-web">
        <div className="caja">
          <Marca />
          <nav aria-label="Legal y contacto">
            <a href="#privacidad" onClick={abrir('privacy')}>Privacidad</a>
            <a href="#terminos" onClick={abrir('terms')}>Términos</a>
            <a href="#contacto" onClick={abrir('contact')}>Contacto</a>
            <a href="https://www.instagram.com/scanorder.es/" target="_blank" rel="noopener noreferrer">Instagram</a>
          </nav>
          <nav className="mas" aria-label="Más sobre ScanOrder">
            <Link to="/carta-digital-qr">Carta digital QR</Link>
            <Link to="/inteligencia-artificial">Inteligencia artificial</Link>
            <Link to="/para-bares">Para bares</Link>
            <Link to="/presupuesto">Pide una demo</Link>
          </nav>
          <div className="legal">
            <span>&copy; 2026 ScanOrder. Todos los derechos reservados.</span>
            <span>Un producto de Marouan Mrhassi y Daniel Shelyuzhko</span>
          </div>
        </div>
      </footer>

      <LegalModal key={modal || 'cerrado'} modal={modal} onClose={() => setModal(null)} />
    </div>
  );
};

export default Inicio;
