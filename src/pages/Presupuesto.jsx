import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import Pagina from '../clara/Pagina';
import Icono from '../clara/Icono';
import { Etiqueta, WHATSAPP } from '../clara/piezas';
import './Presupuesto.css';

// Mismo formulario y mismos nombres de campo que antes: la plantilla de EmailJS no cambia.
const SERVICE_ID = 'service_hdevgkw';
const TEMPLATE_ID = 'template_a5fcr4s';
const PUBLIC_KEY = 'KAK6yVDx3eRvSxmUw';

const DESPUES = [
  { icono: 'chat', t: 'Te escribimos', d: 'Leemos tu solicitud y te contactamos por WhatsApp, teléfono o correo.' },
  { icono: 'movil', t: 'Te lo enseñamos funcionando', d: 'Una demo con una carta de ejemplo, para que lo veas en tu móvil.' },
  { icono: 'nota', t: 'Propuesta a medida', d: 'Según tu tipo de local y lo que necesitas. Sin compromiso.' },
];

const Presupuesto = () => {
  const form = useRef();
  const [estado, setEstado] = useState(null);

  const enviar = (e) => {
    e.preventDefault();
    setEstado('enviando');
    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY).then(
      () => setEstado('ok'),
      () => setEstado('error'),
    );
  };

  return (
    <Pagina sinBarra seo={{
      title: 'Pide una demo para tu bar o restaurante | ScanOrder',
      description: 'Cuéntanos cómo es tu local y te enseñamos ScanOrder funcionando: carta digital por QR y pedidos desde la mesa. Te preparamos una propuesta a medida, sin compromiso.',
      path: '/presupuesto',
    }}>
      <section className="pres">
        <div className="caja pres__rejilla">
          <div className="pres__texto">
            <Etiqueta>Pide una demo</Etiqueta>
            <h1>Cuéntanos cómo es tu local.</h1>
            <p className="sub">Te enseñamos ScanOrder funcionando y te preparamos una propuesta a medida. Sin compromiso.</p>
          </div>

          <div className="pres__info">
            <h2 className="pres__despues">Qué pasa después</h2>
            <ol className="pres__pasos">
              {DESPUES.map((p, i) => (
                <li key={p.t}>
                  <span className="ico"><Icono nombre={p.icono} /></span>
                  <div><b>{i + 1}. {p.t}</b><p>{p.d}</p></div>
                </li>
              ))}
            </ol>
            <a className="enlace pres__wa" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              ¿Prefieres WhatsApp? Escríbenos <Icono nombre="flecha" tam={18} />
            </a>
          </div>

          <div className="pres__tarjeta">
            {estado === 'ok' ? (
              <div className="pres__hecho" role="status">
                <span className="pres__check"><Icono nombre="check" tam={30} grosor={2.6} /></span>
                <h2>¡Solicitud recibida!</h2>
                <p>Gracias. Te contactamos muy pronto para enseñarte ScanOrder.</p>
                <Link className="boton boton--negro" to="/">Volver a la web</Link>
              </div>
            ) : (
              <form ref={form} className="pres__form" onSubmit={enviar}>
                <h2>Tus datos</h2>
                <div className="pres__fila">
                  <label className="pres__campo"><span>Nombre*</span><input type="text" name="name" required autoComplete="name" placeholder="Tu nombre" /></label>
                  <label className="pres__campo"><span>Teléfono o WhatsApp*</span><input type="tel" name="phone" required autoComplete="tel" placeholder="+34 600 000 000" /></label>
                </div>
                <label className="pres__campo"><span>Correo electrónico*</span><input type="email" name="email" required autoComplete="email" placeholder="tu@email.com" /></label>
                <div className="pres__fila">
                  <label className="pres__campo"><span>Nombre del local*</span><input type="text" name="restaurant" required autoComplete="organization" placeholder="Ej. Cafetería La Plaza" /></label>
                  <label className="pres__campo"><span>Localidad</span><input type="text" name="localidad" autoComplete="address-level2" placeholder="Ciudad" /></label>
                </div>
                <label className="pres__campo">
                  <span>¿Cuántos locales tienes?</span>
                  <select name="locales" defaultValue="1">
                    <option value="1">1 local</option>
                    <option value="2-5">2 a 5 locales</option>
                    <option value="6+">6 o más</option>
                  </select>
                </label>
                <label className="pres__campo"><span>¿Algo que debamos saber? (opcional)</span><textarea name="message" rows="3" placeholder="Cuéntanos tu caso…" /></label>
                {estado === 'error' && <p className="pres__error" role="alert">No se ha podido enviar. Inténtalo de nuevo o escríbenos por WhatsApp.</p>}
                <button type="submit" className="boton boton--oro pres__enviar" disabled={estado === 'enviando'}>
                  {estado === 'enviando' ? 'Enviando…' : 'Enviar solicitud'}
                </button>
                <p className="pres__legal">Al enviar aceptas que te contactemos para enseñarte ScanOrder. Sin compromiso.</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </Pagina>
  );
};

export default Presupuesto;
