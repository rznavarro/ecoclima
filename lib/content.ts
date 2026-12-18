// Todos los textos de la página. Datos tomados de la web actual (8 años,
// +1.000 clientes, R32, garantías, condiciones de pago). No inventar cifras.

export const nav = [
  { label: "Servicios", href: "#servicios" },
  { label: "Trabajos", href: "#trabajos" },
  { label: "Garantía", href: "#garantia" },
  { label: "Preguntas", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
];

export const hero = {
  eyebrow: "Ancud · Chiloé · Región de Los Lagos",
  title: "Calefacción y aire acondicionado hechos para el invierno de Chiloé",
  highlight: "invierno de Chiloé",
  lead: "Instalamos, reparamos y mantenemos equipos de climatización con tecnología R32, eficiente incluso con temperaturas bajo cero. Te visitamos, te cotizamos y te dejamos la casa abrigada.",
  ctaPrimary: "Cotizar por WhatsApp",
  ctaSecondary: "Llamar",
  trust: [
    { to: 8, prefix: "", label: "años de experiencia" },
    { to: 1000, prefix: "+", label: "clientes atendidos" },
    { text: "1 año", label: "de garantía en instalación" },
    { text: "$0", label: "de pago anticipado" },
  ],
};

export const services = {
  title: "Todo lo que tu espacio necesita para estar a la temperatura justa",
  items: [
    {
      tag: "Calefacción",
      tone: "calido",
      title: "Instalación de calefacción",
      text: "Diseñamos e instalamos sistemas de climatización para casas, cabañas y oficinas, con terminaciones limpias y prolijas.",
      message: "Hola, quiero cotizar la instalación de calefacción.",
    },
    {
      tag: "Aire acondicionado",
      tone: "frio",
      title: "Venta de equipos",
      text: "Te asesoramos para elegir el equipo adecuado para tu espacio y presupuesto, desde la elección hasta la instalación.",
      message: "Hola, quiero cotizar la compra de un equipo de climatización.",
    },
    {
      tag: "Servicio técnico",
      tone: "frio",
      title: "Reparación y mantención",
      text: "Diagnóstico rápido y soluciones confiables para que tu equipo vuelva a funcionar como el primer día.",
      message: "Hola, necesito reparación o mantención de mi equipo.",
    },
    {
      tag: "Industrial",
      tone: "calido",
      title: "Refrigeración industrial",
      text: "Sistemas de alta capacidad para alimentos, medicamentos y logística: diseño, instalación y mantención.",
      message: "Hola, quiero cotizar un proyecto de refrigeración industrial.",
    },
  ],
  cardCta: "Cotizar este servicio",
};

export const tech = {
  title: "Calor eficiente aunque afuera haga frío",
  text: "Trabajamos con refrigerante R32, que mantiene el rendimiento de la bomba de calor en temperaturas exteriores bajas. Eso significa una casa abrigada con menos consumo eléctrico que la calefacción tradicional.",
  bullets: [
    "Mejor rendimiento en clima frío",
    "Menor consumo eléctrico",
    "Menor impacto ambiental",
  ],
};

export const numbers = {
  title: "Los números nos avalan",
  items: [
    { to: 700, prefix: "", label: "instalaciones y ventas de calefacción" },
    { to: 300, prefix: "", label: "reparaciones y mantenciones" },
    { to: 1000, prefix: "+", label: "clientes satisfechos" },
    { to: 8, prefix: "", label: "años en Chiloé" },
  ],
};

export const works = {
  title: "Trabajos reales en Chiloé",
  text: "Casas, cabañas y negocios de toda la provincia que ya climatizamos.",
  slides: [
    { src: "/trabajos/trabajo-1.jpg", caption: "Unidad exterior sobre techo · Chiloé" },
    { src: "/trabajos/extra-1.jpg", caption: "Equipo interior en cabaña · Chiloé" },
    { src: "/trabajos/trabajo-4.jpg", caption: "Montaje de soporte en vivienda · Chiloé", position: "50% 30%" },
    { src: "/trabajos/trabajo-3.jpg", caption: "Instalación de calefacción · Chiloé" },
    { src: "/trabajos/extra-2.jpg", caption: "Refrigeración industrial · cámara de frío", position: "50% 25%" },
    { src: "/trabajos/trabajo-2.jpg", caption: "Climatización de sala de control" },
  ],
};

export const guarantees = {
  title: "Compra con tranquilidad",
  items: [
    {
      title: "Garantía de 1 año",
      text: "En instalaciones, y hasta 6 meses en reparaciones.",
      icon: "shield",
    },
    {
      title: "Sin pago anticipado",
      text: "Pagas cuando el trabajo está listo. En casos excepcionales pedimos un 50% de abono.",
      icon: "wallet",
    },
    {
      title: "Paga con tarjeta",
      text: "Aceptamos tarjetas de crédito y débito.",
      icon: "card",
    },
    {
      title: "Atención de emergencias",
      text: "Respuesta rápida cuando tu equipo falla.",
      icon: "bolt",
    },
  ],
};

export const process = {
  title: "De tu mensaje a tu casa abrigada, en 3 pasos",
  steps: [
    {
      title: "Escríbenos",
      text: "Cuéntanos qué necesitas por WhatsApp o en el formulario.",
    },
    {
      title: "Visita y cotización",
      text: "Evaluamos tu espacio y te entregamos un presupuesto claro.",
    },
    {
      title: "Instalación con garantía",
      text: "Instalamos, probamos el equipo y te explicamos su uso.",
    },
  ],
};

export const faq = {
  title: "Preguntas frecuentes",
  items: [
    {
      q: "¿Atienden fuera de Ancud?",
      a: "Sí, trabajamos en toda la provincia de Chiloé. Escríbenos para confirmar tu comuna.",
    },
    {
      q: "¿Qué equipo me conviene?",
      a: "Depende del tamaño y la aislación de tu espacio; por eso hacemos una visita antes de cotizar.",
    },
    {
      q: "¿Tengo que pagar por adelantado?",
      a: "No. Solo en casos excepcionales pedimos un 50% de abono.",
    },
    {
      q: "¿Qué garantía tienen?",
      a: "1 año en instalaciones y hasta 6 meses en reparaciones.",
    },
    {
      q: "¿Cada cuánto se hace la mantención?",
      a: "Recomendamos una vez al año, idealmente antes del invierno.",
    },
  ],
};

export const contact = {
  title: "¿Listo para un invierno sin frío?",
  text: "Escríbenos y te respondemos con una cotización sin compromiso.",
  cta: "Cotizar por WhatsApp",
  serviceOptions: [
    "Instalación de calefacción",
    "Venta de equipos",
    "Reparación y mantención",
    "Refrigeración industrial",
    "Otro",
  ],
};

export const footer = {
  tagline: "Climatizar tus espacios es nuestro compromiso.",
};
