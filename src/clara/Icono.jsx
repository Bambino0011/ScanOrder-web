// Iconos de línea propios (24×24, trazo), sin emojis.
const TRAZOS = {
  qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h3v-3',
  carta: 'M6 3h10a3 3 0 0 1 3 3v15H9a3 3 0 0 1-3-3zM6 18a3 3 0 0 1 3-3h10M10 7h5M10 10.5h5',
  enviar: 'M21 3 3 10.5l7 2.5 2.5 7zM10 13l11-10',
  cocina: 'M3 17h18M5 17a7 7 0 0 1 14 0M12 10V7M10 7h4M4 20.5h16',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  idioma: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3.5 9h17M3.5 15h17M12 3c2.8 3.2 2.8 14.8 0 18M12 3c-2.8 3.2-2.8 14.8 0 18',
  chispa: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z',
  grafico: 'M3 20.5h18M6.5 16.5v-4M11.5 16.5v-9M16.5 16.5v-6',
  editar: 'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',
  tiendas: 'M4 9l1.6-5h12.8L20 9M4 9v11h16V9M4 9h16M9.5 20v-5.5h5V20',
  caja: 'M4 10h16v10H4zM7 10V5h10v5M8 14h1.5M11.25 14h1.5M14.5 14H16M8 17h8',
  copa: 'M8 3h8v4.5a4 4 0 0 1-8 0zM12 11.5V20M8.5 20.5h7',
  cerveza: 'M5 8h10v12.5H5zM15 11h2.2a1.8 1.8 0 0 1 1.8 1.8v3.4a1.8 1.8 0 0 1-1.8 1.8H15M8.3 11.5v6M11.7 11.5v6M5 8a2.6 2.6 0 0 1 2.6-3.4A3 3 0 0 1 12.8 4 2.6 2.6 0 0 1 15 8',
  tapa: 'M3 15h18M5.5 15a6.5 6.5 0 0 1 13 0M12 8.5V7M4 18.5h16',
  reloj: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.5V12l3 2',
  tarjeta: 'M3 6h18v12H3zM3 10h18M7 14.5h3',
  movil: 'M8 2.5h8a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2zM11 18.5h2',
  campana: 'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',
  usuarios: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2.5 21a6.5 6.5 0 0 1 13 0M16 3.5a4 4 0 0 1 0 7.5M21.5 21a6.5 6.5 0 0 0-4-6',
  escudo: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
  nota: 'M5 4h14v11l-5 5H5zM14 20v-5h5M8.5 9h7M8.5 12.5h4',
  rayo: 'M13 2 4 14h7l-1 8 9-12h-7z',
  chat: 'M4 20l1.4-4.2A8 8 0 1 1 8.4 19z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  cerrar: 'M6 6l12 12M18 6 6 18',
  flecha: 'M5 12h14M13 6l6 6-6 6',
  abajo: 'M12 5v14M6 13l6 6 6-6',
  euro: 'M18 6.5A7 7 0 1 0 18 17.5M4 10h10M4 14h10',
  sin: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM5.6 5.6l12.8 12.8',
};

const Icono = ({ nombre, tam = 22, grosor = 1.9, className }) => (
  <svg className={className} width={tam} height={tam} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={grosor} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d={TRAZOS[nombre]} />
  </svg>
);

export default Icono;
