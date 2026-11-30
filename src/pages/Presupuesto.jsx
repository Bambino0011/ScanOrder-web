import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import Pagina from '../clara/Pagina';
import { Puntos, WHATSAPP } from '../clara/piezas';

// Mismo formulario y mismos nombres de campo que antes: la plantilla de EmailJS no cambia.
const SERVICE_ID = 'service_hdevgkw';
const TEMPLATE_ID = 'template_a5fcr4s';
const PUBLIC_KEY = 'KAK6yVDx3eRvSxmUw';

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
    <Pagina seo={{
      title: 'Pide una demo para tu bar o restaurante | ScanOrder',
      description: 'Cuéntanos cómo es tu local y te enseñamos ScanOrder funcionando: carta digital por QR y pedidos desde la mesa. Te preparamos una propuesta a medida, sin compromiso.',
      path: '/presupuesto',
    }}>
      <section className="hero hero--pagina">
        <div className="caja">
          <h1>Cuéntanos cómo es tu local.</h1>
          <p className="sub">Te enseñamos ScanOrder funcionando y te preparamos una propuesta a medida. Sin compromiso.</p>
        </div>
      </section>

      <section className="sec">
        <div className="caja pres">
          {estado === 'ok' ? (
            <div className="pres__hecho" role="status">
              <h2>Solicitud recibida.</h2>
              <p>Gracias. Te contactamos muy pronto para enseñarte ScanOrder.</p>
              <Link className="boton boton--negro" to="/">Volver a la web</Link>
            </div>
          ) : (
            <form ref={form} className="pres__form" onSubmit={enviar}>
              <div className="pres__fila">
                <label className="pres__campo">Nombre*<input type="text" name="name" required autoComplete="name" placeholder="Tu nombre" /></label>
                <label className="pres__campo">Teléfono o WhatsApp*<input type="tel" name="phone" required autoComplete="tel" placeholder="+34 600 000 000" /></label>
              </div>
              <label className="pres__campo">Correo electrónico*<input type="email" name="email" required autoComplete="email" placeholder="tu@email.com" /></label>
              <div className="pres__fila">
                <label className="pres__campo">Nombre del local*<input type="text" name="restaurant" required autoComplete="organization" placeholder="Ej. Cafetería La Plaza" /></label>
                <label className="pres__campo">Localidad<input type="text" name="localidad" autoComplete="address-level2" placeholder="Ciudad" /></label>
              </div>
              <label className="pres__campo">¿Cuántos locales tienes?
                <select name="locales" defaultValue="1">
                  <option value="1">1 local</option>
                  <option value="2-5">2 a 5 locales</option>
                  <option value="6+">6 o más</option>
                </select>
              </label>
              <label className="pres__campo">¿Algo que debamos saber? (opcional)<textarea name="message" rows="3" placeholder="Cuéntanos tu caso…" /></label>
              {estado === 'error' && <p className="pres__error" role="alert">No se ha podido enviar. Inténtalo de nuevo o escríbenos por WhatsApp.</p>}
              <button type="submit" className="boton boton--oro" disabled={estado === 'enviando'}>
                {estado === 'enviando' ? 'Enviando…' : 'Enviar solicitud'}
              </button>
              <p className="pres__nota">Al enviar aceptas que te contactemos para enseñarte ScanOrder. Sin compromiso.</p>
            </form>
          )}

          <div className="pres__info">
            <h2 className="titulo" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)' }}>Qué pasa después.</h2>
            <Puntos items={[
              'Te escribimos por WhatsApp, teléfono o correo',
              'Te enseñamos ScanOrder funcionando, con una carta de ejemplo',
              'Te preparamos una propuesta a medida, sin compromiso',
            ]} />
            <a className="boton boton--borde" href={WHATSAPP} target="_blank" rel="noopener noreferrer">Prefiero WhatsApp</a>
          </div>
        </div>
      </section>
    </Pagina>
  );
};

export default Presupuesto;
