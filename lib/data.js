// ── BRAND TOKENS ──────────────────────────────────────────────────────────────
export const C = {
  navy:       "#011943",
  navyMid:    "#0d2444",
  blue:       "#067acc",
  blueDark:   "#035caa",
  blueLight:  "#89c7f6",
  slate:      "#5a6a82",
  slateLight: "#68738d",
  border:     "#e2e8f0",
  bgAlt:      "#f8f9fb",
  wa:         "#25D366",
  waDark:     "#1da851",
};

// Header contact cluster (phone + WhatsApp icon⇄pill control) — desktop only,
// see components/ContactButton.jsx and components/Navbar.jsx.
export const CONTACT_BTN = {
  size: 36,
  hitArea: 44,
  iconSize: 20,
  pad: 8,
  gapCluster: 8,
  gapToNav: 24,
  gapLabel: 8,
  radius: 999,
  labelMaxWidth: { phone: 170, wa: 100 },
  ghost: {
    bg: "rgba(255,255,255,0.1)",
    bgHover: "rgba(255,255,255,0.16)",
    border: "rgba(255,255,255,0.4)",
    borderHover: "rgba(255,255,255,0.55)",
    fg: "#ffffff",
  },
  wa: {
    bg: C.wa,
    bgHover: C.waDark,
    shadow: "0 2px 10px rgba(37,211,102,0.32)",
    shadowHover: "0 4px 14px rgba(37,211,102,0.40)",
    fg: "#ffffff",
  },
};

export const F = {
  head: "var(--font-fraunces), Georgia, 'Times New Roman', serif",
  display: "var(--font-jakarta), var(--font-inter), sans-serif",
  body: "var(--font-inter), 'Inter', sans-serif",
  mono: "var(--font-mono), ui-monospace, 'SFMono-Regular', Menlo, monospace",
};

// Max-width container (applied via inline style spread). Gutter shrinks on mobile.
export const W = { maxWidth: 1280, margin: "0 auto", padding: "0 var(--gutter, 40px)" };

// ── SITE ──────────────────────────────────────────────────────────────────────
export const SITE = {
  url: "https://www.portaldebodegas.cl",
  name: "Portal de Bodegas",
  phone: "+56992259272",
  phoneDisplay: "+56 9 9225 9272",
  email: "rarcaya@arcaya.cl",
  locality: "San Bernardo",
  region: "Región Metropolitana",
  country: "CL",
  // Approx. centroid of San Bernardo, RM (for LocalBusiness geo)
  geo: { lat: -33.592, lng: -70.7 },
};

// ── HELPERS ───────────────────────────────────────────────────────────────────
export const m2    = (n) => n.toLocaleString("es-CL") + " m²";
export const waUrl = (msg) => `https://wa.me/56992259272?text=${encodeURIComponent(msg)}`;

// Navigation hrefs (real routes, trailing slash)
export const HREF = {
  home:           "/",
  bodegas:        "/bodegas/",
  sanBernardo:    "/bodegas/san-bernardo/",
  guias:          "/guias/",
  contacto:       "/contacto/",
  privacidad:     "/politica-de-privacidad/",
  proyecto:       (id) => `/bodegas/${id}/`,
};

export const METRAJES = [
  "Menos de 300 m²",
  "300–600 m²",
  "600–1.000 m²",
  "Más de 1.000 m²",
  "No sé aún",
];

// ── DATA ──────────────────────────────────────────────────────────────────────
export const PROJECTS = [
  {
    id: "el-barrancon",
    name: "El Barrancón",
    min: 623,
    max: 1266,
    photos: 4,
    wa: "Hola, quiero cotizar disponibilidad en El Barrancón",
    alt: "Bodega industrial El Barrancón en San Bernardo",
    title: "Bodega El Barrancón, San Bernardo",
    description:
      "Bodegas industriales en arriendo en Camino El Barrancón, San Bernardo: de 623 a 1.266 m², patio de maniobras para camiones y seguridad 24/7.",
    about:
      "El Barrancón es un recinto industrial cerrado en Camino El Barrancón, San Bernardo, con bodegas en arriendo desde 623 hasta 1.266 m². Sus vías de circulación extra anchas y sus patios de maniobra amplios permiten operar camiones de gran tamaño sin complicaciones, y la conexión rápida con la Ruta 5 Sur y Américo Vespucio lo hace ideal para logística, distribución y almacenamiento. El recinto cuenta con seguridad 24/7, cerco eléctrico perimetral, cámaras CCTV y control de acceso. Como en todos nuestros proyectos, el arriendo es directo con el propietario, sin comisión de corretaje.",
  },
  {
    id: "bosque-catemito",
    name: "Bosque Catemito",
    min: 360,
    max: 14000,
    photos: 7,
    expandM2: 30000,
    flexible: true,
    wa: "Hola, quiero cotizar disponibilidad en Bosque Catemito",
    alt: "Bodega industrial Bosque Catemito en San Bernardo",
    title: "Bodegas Camino Catemito, San Bernardo",
    about:
      "Bosque Catemito, en Camino Catemito 1990, es el proyecto más grande de nuestra red: bodegas desde 360 m² que pueden combinarse en módulos hasta alcanzar 14.000 m², en un terreno con capacidad para construir hasta 30.000 m² a la medida de tu operación. Además dispone de terreno aplanado y habilitado para acopio al aire libre, ideal para contenedores, maquinaria o materiales que no requieren techo. Con energía trifásica, radieres industriales, seguridad 24/7 y acceso expedito a la Ruta 5 Sur, es la alternativa natural para centros de distribución y operaciones logísticas de gran escala en el sur de Santiago.",
    description:
      "Bodegas en Camino Catemito 1990, San Bernardo: módulos desde 360 m² hasta 14.000 m² y terreno para acopio. Energía trifásica y seguridad 24/7.",
    openYard: {
      title: "Terreno para acopio al aire libre",
      desc: "Además de las bodegas techadas, Bosque Catemito cuenta con terreno nivelado y compactado para arriendo como zona de acopio a cielo abierto: superficies desde 2.000 hasta 40.000 m², con valores desde 0,02 UF/m² al mes. Ideal para contenedores, maquinaria, áridos, madera o materiales que no requieren techo, con posibilidad de módulos exclusivos. Dentro del mismo recinto y con la misma seguridad: cerco perimetral, CCTV y control de acceso.",
      wa: "Hola, quiero información sobre el arriendo de terreno para acopio en Bosque Catemito",
    },
  },
  {
    id: "alto-las-acacias",
    name: "Alto Las Acacias",
    min: 180,
    max: 720,
    photos: 6,
    wa: "Hola, quiero cotizar disponibilidad en Alto Las Acacias",
    alt: "Bodega industrial Alto Las Acacias en San Bernardo",
    title: "Bodegas Las Acacias 1250, San Bernardo",
    about:
      "Alto Las Acacias, en Las Acacias 1250, ofrece bodegas en arriendo desde 180 hasta 720 m²: superficies pensadas para pymes y empresas en crecimiento que necesitan su primer espacio industrial profesional sin pagar de más. Cada bodega cuenta con radier industrial alisado y energía trifásica, dentro de un recinto cerrado con seguridad 24/7, cerco eléctrico, cámaras CCTV y estacionamiento para camiones. Su ubicación en el corazón industrial de San Bernardo entrega conexión rápida con la Ruta 5 Sur y Américo Vespucio. Arriendo directo con el propietario y respuesta al instante por WhatsApp.",
    description:
      "Bodegas en arriendo en Las Acacias 1250, San Bernardo: de 180 a 720 m², radier industrial y energía trifásica. Trato directo, sin comisión de corretaje.",
  },
  {
    id: "acacias-seis",
    name: "Acacias Seis",
    min: 1551,
    max: 1551,
    photos: 5,
    wa: "Hola, quiero cotizar disponibilidad en Acacias Seis",
    alt: "Bodega industrial Acacias Seis en San Bernardo",
    title: "Bodega Acacias Seis, San Bernardo",
    about:
      "Acacias Seis es una nave industrial de 1.551 m² en Las Acacias 1250, San Bernardo, pensada para empresas que necesitan una superficie única y contigua para su operación: distribución, almacenamiento o manufactura liviana. Cuenta con planta libre, radier industrial, energía trifásica y acceso directo para camiones, dentro de un recinto cerrado con seguridad 24/7, cerco eléctrico y control de acceso. Comparte ubicación con Alto Las Acacias, en plena zona industrial de San Bernardo, a minutos de la Ruta 5 Sur. Trato directo con el propietario, sin intermediarios ni comisión de corretaje.",
    description:
      "Bodega industrial de 1.551 m² en arriendo en Acacias Seis, San Bernardo. Seguridad 24/7, acceso para camiones y patio de maniobras.",
  },
  {
    id: "inversiones-duramet",
    name: "Duramet",
    min: 450,
    max: 1900,
    photos: 6,
    wa: "Hola, quiero cotizar disponibilidad en Duramet",
    alt: "Bodega industrial Duramet en San Bernardo",
    title: "Bodega Duramet, San Bernardo",
    about:
      "Duramet, en General Urrutia 101, ofrece bodegas en arriendo desde 450 hasta 1.900 m² en San Bernardo. Es infraestructura industrial funcional y lista para operar: radieres industriales, energía trifásica, patio de maniobras y acceso para camiones, dentro de un recinto con seguridad perimetral completa, cámaras CCTV y control de acceso. Su rango de superficies lo hace versátil tanto para empresas medianas que consolidan su operación como para quienes necesitan crecer por etapas. A minutos de la Ruta 5 Sur y de los principales ejes logísticos del sur de Santiago, con arriendo directo y sin corretaje.",
    description:
      "Arrienda en Duramet, San Bernardo: bodegas industriales desde 450 m² hasta 1.900 m², el mayor metraje disponible en nuestra red.",
  },
];

export const getProject = (id) => PROJECTS.find((p) => p.id === id);

// Street addresses per project (for the map + local SEO).
export const ADDRESSES = {
  "el-barrancon": "Camino El Barrancón (interior), Lote D, Nº 3890",
  "bosque-catemito": "Camino Catemito 1990",
  "alto-las-acacias": "Las Acacias 1250",
  "acacias-seis": "Las Acacias 1250",
  "inversiones-duramet": "General Urrutia 101",
};

// Google Maps embed URL with a pin at the address (no API key required).
export const mapEmbed = (address) =>
  `https://www.google.com/maps?q=${encodeURIComponent(
    `${address}, San Bernardo, Región Metropolitana, Chile`
  )}&output=embed`;

export const PROJECT_SPECS = [
  ["Seguridad", "24/7 · Cerco eléctrico · CCTV y PTZ"],
  ["Energía", "Trifásica instalada"],
  ["Radieres", "Industriales alisados"],
  ["Maniobra", "Patios amplios · Vías extra anchas"],
  ["Camiones", "Acceso directo · Estacionamiento"],
  ["Control", "Acceso controlado"],
];

export const EQUIP_LIST = [
  "Seguridad 24/7",
  "Cerco eléctrico perimetral",
  "Cámaras CCTV y PTZ en exterior",
  "Control de acceso",
  "Energía trifásica",
  "Radieres industriales alisados",
  "Patios de maniobra amplios",
  "Vías de circulación extra anchas",
  "Estacionamiento para camiones",
  "Acceso directo para camiones",
];

// ── FAQ POR PROYECTO ────────────────────────────────────────────────────────
// Únicas por recinto: repetir las mismas cinco en las cinco fichas sería peor
// que no tenerlas. Sin precios ni promesas de disponibilidad (regla de negocio).
export const FAQ_PROYECTO = {
  "el-barrancon": [
    { q: "¿Pueden entrar camiones de alto tonelaje al recinto?",
      a: "Sí. El Barrancón fue dimensionado para flota pesada: las vías de circulación son extra anchas y los patios de maniobra amplios, de modo que un camión puede entrar, girar y cargar sin bloquear el paso del siguiente. Es la diferencia entre descargar a nivel de piso y hacerlo a pulso." },
    { q: "¿Cómo es la conexión vial desde el recinto?",
      a: "El Barrancón está en Camino El Barrancón, en San Bernardo, con acceso a la Ruta 5 Sur y a Américo Vespucio. Esa combinación conecta el recinto tanto con el eje que viene del sur del país como con el anillo de circunvalación de Santiago." },
    { q: "¿Qué superficies tiene el recinto?",
      a: "Las bodegas de El Barrancón van de 623 a 1.266 m². Es un tramo pensado para operaciones de distribución que ya tienen volumen propio y necesitan patio para maniobrar, más que para quien recién parte. Para saber qué hay disponible hoy, conviene escribirnos directamente." },
    { q: "¿Qué seguridad tiene el recinto?",
      a: "El Barrancón es un recinto cerrado con seguridad 24/7, cerco eléctrico perimetral, cámaras CCTV y PTZ en el exterior y control de acceso. Es el mismo estándar con el que operan los cinco recintos de la red, no un equipamiento opcional de este proyecto." },
  ],
  "bosque-catemito": [
    { q: "¿Se pueden combinar módulos para llegar a una superficie mayor?",
      a: "Sí. Bosque Catemito parte en módulos desde 360 m² que se combinan entre sí hasta alcanzar 14.000 m² bajo un mismo techo. El rango no describe bodegas sueltas: describe una superficie que se arma según lo que pida la operación." },
    { q: "¿Arriendan terreno sin techo para acopio?",
      a: "Sí, y es la particularidad de este recinto. Bosque Catemito cuenta con terreno nivelado y compactado para acopio a cielo abierto, de 2.000 a 40.000 m², dentro del mismo perímetro cerrado y con la misma seguridad. Sirve para contenedores, maquinaria, áridos y materiales que no requieren techo." },
    { q: "¿Se puede construir una bodega a la medida?",
      a: "El terreno de Bosque Catemito tiene capacidad para construir hasta 30.000 m² a medida. Es la modalidad que corresponde cuando la operación tiene requisitos que una nave existente no cubre, y se define sobre la especificación antes de que el arriendo empiece a correr." },
    { q: "¿Sirve para un centro de distribución?",
      a: "Es el recinto de la red pensado para esa escala. Combina superficie techada combinable, terreno de acopio en el mismo predio, energía trifásica, radieres industriales y acceso expedito a la Ruta 5 Sur. Para operaciones logísticas grandes es la alternativa natural en el sur de Santiago." },
  ],
  "alto-las-acacias": [
    { q: "¿Cuál es la superficie más chica que se puede arrendar?",
      a: "Alto Las Acacias parte en 180 m², el tramo más acotado de la red. Está pensado para empresas que necesitan su primer espacio industrial profesional sin comprometer metros que todavía no van a usar. El rango del recinto llega hasta 720 m²." },
    { q: "¿Sirve para una pyme que arrienda bodega por primera vez?",
      a: "Sí, es el perfil para el que fue dimensionado. Las bodegas llegan listas para operar —radier industrial alisado y energía trifásica— dentro de un recinto cerrado con seguridad 24/7. Eso evita el gasto de habilitación, que para una empresa chica es capital de trabajo." },
    { q: "¿Las bodegas tienen energía trifásica?",
      a: "Sí. Todas las bodegas de Alto Las Acacias cuentan con energía trifásica instalada y radier industrial alisado. Son dos condiciones que definen si una bodega soporta maquinaria y tránsito real de carga, y que conviene verificar antes de firmar cualquier arriendo." },
    { q: "¿Hay dónde estacionar camiones?",
      a: "El recinto cuenta con estacionamiento para camión y acceso directo para carga y descarga, dentro de un perímetro con cerco eléctrico, CCTV y control de acceso. Está en el corazón industrial de San Bernardo, con conexión rápida a la Ruta 5 Sur y Américo Vespucio." },
  ],
  "acacias-seis": [
    { q: "¿Qué significa que la nave sea de planta libre?",
      a: "Significa que no tiene columnas interiores: los 1.551 m² son una superficie continua. Importa porque las columnas no se arriendan pero se pagan — si la grilla estructural no calza con el módulo del racking, buena parte del metraje se pierde en pasillos que no se pueden usar." },
    { q: "¿Se puede arrendar solo una parte de la nave?",
      a: "Acacias Seis es una nave única de 1.551 m², pensada para operaciones que necesitan superficie contigua y no fraccionada. Si lo que buscas es un tramo menor, Alto Las Acacias —en la misma dirección— parte en 180 m². Conversemos y vemos cuál calza con tu operación." },
    { q: "¿Sirve para manufactura liviana?",
      a: "Sí. La nave tiene radier industrial, energía trifásica y acceso directo para camiones, de modo que soporta tanto almacenaje como armado, reparación o producción liviana. La planta libre ayuda especialmente cuando hay que disponer líneas de trabajo sin esquivar apoyos estructurales." },
    { q: "¿Está en el mismo recinto que Alto Las Acacias?",
      a: "Comparten ubicación, en Las Acacias 1250, en plena zona industrial de San Bernardo. Eso permite comparar los dos formatos en una misma visita: la nave única y contigua de Acacias Seis, o las superficies acotadas desde 180 m² de Alto Las Acacias." },
  ],
  "inversiones-duramet": [
    { q: "¿Se puede crecer sin cambiar de recinto?",
      a: "Es la razón de ser de Duramet. El recinto cubre de 450 a 1.900 m², así que una operación puede consolidarse y después escalar por tramos sin mudarse. Mudarse cuesta bastante más que arrendar metros de más, y además interrumpe la operación mientras dura." },
    { q: "¿Cómo es el patio de maniobras?",
      a: "Duramet tiene patio de maniobras y acceso directo para camión, de modo que la carga y descarga se hacen a nivel de piso sin sacar el vehículo a la calle. Cuando eso no ocurre, las horas de espera se pagan igual: las cobra el transportista." },
    { q: "¿Para qué tipo de operación está pensado?",
      a: "Para distribución y almacenaje de volumen medio: empresas que ya salieron del tramo chico pero todavía no necesitan un centro de distribución. El rango de superficies lo hace versátil tanto para consolidar una operación como para crecer por etapas dentro del mismo recinto." },
    { q: "¿Qué instalaciones trae la bodega?",
      a: "Radieres industriales alisados, energía trifásica, patio de maniobras y acceso para camiones, dentro de un recinto con seguridad perimetral completa, cámaras CCTV y control de acceso. Es infraestructura lista para operar: no requiere obras de habilitación antes de instalar la operación." },
  ],
};

// ── FAQS ────────────────────────────────────────────────────────────────────
export const FAQ_GENERAL = [
  {
    q: "¿Puedo arrendar si soy una empresa pequeña o pyme?",
    a: "Sí. Tenemos espacios de distintos tamaños, desde superficies acotadas ideales para pymes hasta grandes bodegas para operaciones mayores.",
  },
  {
    q: "¿Qué tipos de empresas pueden arrendar?",
    a: "Empresas de cualquier rubro: logística, distribución, almacenaje, comercio, manufactura liviana y pymes en crecimiento.",
  },
  {
    q: "¿Arriendan terreno o patio para acopio al aire libre?",
    a: "Sí. En nuestro proyecto Bosque Catemito contamos con terreno nivelado y compactado para acopio a cielo abierto, con superficies desde 2.000 hasta 40.000 m² y valores desde 0,02 UF/m² al mes. Ideal para contenedores, maquinaria, áridos o materiales que no requieren techo, dentro de un recinto con seguridad 24/7 y control de acceso.",
  },
  {
    q: "¿Arriendan galpones industriales?",
    a: "Sí. Nuestras bodegas son galpones industriales: naves techadas con radier industrial, energía trifásica y planta libre, aptas para bodegaje, distribución y manufactura liviana.",
  },
  {
    q: "¿En qué comunas tienen bodegas disponibles?",
    a: "Hoy en San Bernardo, en el sector sur de Santiago, con cinco proyectos activos.",
  },
  {
    q: "¿El trato es directo o trabajan con corredores?",
    a: "Directo, sin intermediarios ni comisión de corretaje. Negocias directamente con nosotros.",
  },
  {
    q: "¿Qué plazos de arriendo manejan?",
    a: "Son flexibles y se ajustan a tu operación. Cuéntanos qué necesitas y lo conversamos.",
  },
  {
    q: "¿Las bodegas cuentan con seguridad?",
    a: "Sí: seguridad 24/7, cerco eléctrico perimetral, cámaras CCTV y PTZ en el exterior, y control de acceso.",
  },
  {
    q: "¿Puedo visitar la bodega antes de decidir?",
    a: "Por supuesto. Coordinamos una visita cuando quieras, sin compromiso.",
  },
  {
    q: "¿Cuánto cuesta arrendar una bodega?",
    a: "Nuestros valores de arriendo rondan las 0,13 UF por m² al mes, según proyecto, superficie y plazo. Escríbenos por WhatsApp y te enviamos una cotización a tu medida el mismo día.",
  },
];

export const FAQ_CONTACTO = [
  {
    q: "¿En cuánto tiempo responden?",
    a: "Muy rápido: por WhatsApp te respondemos al instante en horario hábil. Por el formulario, el mismo día.",
  },
  {
    q: "¿Necesito visitar la bodega antes de cotizar?",
    a: "No es obligatorio para recibir una cotización inicial.",
  },
  {
    q: "¿El trato es directo?",
    a: "Sí, sin corredores ni intermediarios.",
  },
  {
    q: "¿Puedo arrendar siendo una empresa pequeña?",
    a: "Sí, tenemos espacios para distintos tamaños de operación, incluidas pymes.",
  },
];

// ── WHY US ──────────────────────────────────────────────────────────────────
export const WHY_US = [
  ["Trato directo", "Negocias directamente con nosotros, sin corredores ni comisión de corretaje."],
  ["Respuesta rápida", "Escríbenos por WhatsApp y te respondemos al instante en horario hábil."],
  ["Listas para operar", "Radieres industriales alisados, patios de maniobra amplios y vías de circulación extra anchas."],
  ["A tu medida", "Desde pymes hasta grandes operaciones: distintos tamaños y plazos flexibles."],
];

// ── PERFIL POR RECINTO ────────────────────────────────────────────────────────
// Contenido propio de cada página de proyecto. Hasta ahora las cinco fichas
// compartían la misma tabla de especificaciones y la misma lista de equipamiento:
// lo único distinto era un párrafo. Esto le da a cada recinto una razón de
// existir dentro de la red, redactada sólo con hechos que ya están en PROJECTS
// (superficie, dirección y las características que su propio texto declara).
// Nada de alturas, muelles ni distancias que nadie midió.
export const PERFIL_PROYECTO = {
  "el-barrancon": {
    resumen: "El recinto de maniobra: lo que lo distingue no es el metraje, es el ancho.",
    parrafos: [
      "En la mayoría de los recintos industriales el cuello de botella no es la bodega, es el patio. Un camión que no puede girar obliga a maniobrar en la calle, y eso cuesta tiempo de transportista, que se paga igual. El Barrancón resuelve ese punto antes que el metraje: vías de circulación extra anchas y patios de maniobra dimensionados para camiones grandes dentro del recinto.",
      "Las bodegas van de 623 a 1.266 m², un rango acotado a propósito. No es el recinto más grande de la red ni el más económico de entrada: es el que está pensado para operaciones donde entran y salen camiones todos los días.",
    ],
    encaja: [
      "Tu operación mueve camiones grandes con frecuencia diaria",
      "Necesitas entre 623 y 1.266 m² en una superficie contigua",
      "Distribución o logística con varias salidas al día",
      "Valoras la conexión rápida a Ruta 5 Sur y Américo Vespucio",
    ],
    conversar: [
      "Si necesitas menos de 623 m², Alto Las Acacias parte en 180",
      "Si necesitas más de 1.266 m², conviene mirar Duramet o Bosque Catemito",
    ],
  },

  "bosque-catemito": {
    resumen: "El único que crece contigo: módulos, construcción a medida y patio a cielo abierto en el mismo terreno.",
    parrafos: [
      "Los otros cuatro recintos te ofrecen un espacio. Bosque Catemito te ofrece un terreno. Las bodegas parten en 360 m² y se combinan en módulos hasta 14.000 m², y el paño tiene capacidad para construir hasta 30.000 m² a la medida de tu operación. Es la diferencia entre arrendar lo que existe y definir lo que se construye.",
      "Además es el único recinto con terreno nivelado y compactado para acopio al aire libre, de 2.000 a 40.000 m². Si tu operación necesita techo para una parte y patio para la otra —contenedores, maquinaria, áridos, madera— acá no tienes que repartirla entre dos direcciones.",
      "Esa flexibilidad tiene una contrapartida honesta: una superficie grande armada por módulos no es lo mismo que una nave única de la misma superficie. Si tu operación necesita continuidad sin divisiones, conviene decirlo desde el principio.",
    ],
    encaja: [
      "No sabes qué tamaño vas a necesitar en dos o tres años",
      "Tu operación necesita techo y patio en la misma dirección",
      "Centro de distribución o logística de gran escala",
      "Te interesa construcción a medida (built-to-suit) más que arrendar lo existente",
    ],
    conversar: [
      "Si necesitas una nave única y continua, Acacias Seis son 1.551 m² sin divisiones",
      "Si sólo necesitas 360 m² y nada más, hay alternativas más simples en la red",
    ],
  },

  "alto-las-acacias": {
    resumen: "El piso de entrada de la red: 180 m² es el metraje más bajo que arrendamos.",
    parrafos: [
      "Hay un salto difícil en la vida de una empresa chica: pasar de operar desde una casa, un subarriendo o una mini-bodega a tener una bodega industrial de verdad. El salto suele ser de precio, pero también de formato: casi nadie arrienda bajo 500 m² con radier industrial, trifásica y seguridad 24/7. Alto Las Acacias parte en 180.",
      "El rango llega a 720 m², así que el crecimiento de los primeros años cabe dentro del mismo recinto. Y si lo superas, Acacias Seis está en la misma dirección: creces sin cambiar de barrio, de recorrido ni de acceso para tus transportistas.",
    ],
    encaja: [
      "Es tu primera bodega industrial formal",
      "Operación de e-commerce que salió de una casa o un subarriendo",
      "Necesitas entre 180 y 720 m²",
      "Prefieres crecer por tramos dentro del mismo recinto",
    ],
    conversar: [
      "Si ya necesitas más de 720 m², Acacias Seis está en Las Acacias 1250, la misma dirección",
      "Si mueves camiones grandes a diario, El Barrancón está dimensionado para eso",
    ],
  },

  "acacias-seis": {
    resumen: "Una sola nave de 1.551 m², en planta libre. No es un rango: es esa superficie.",
    parrafos: [
      "Las otras fichas de la red ofrecen un rango —de tanto a tanto— porque se arman por módulos. Acacias Seis no: son 1.551 m² en una nave única, con planta libre y sin divisiones interiores. Para algunas operaciones eso es indiferente. Para otras es el requisito que descarta todo lo demás.",
      "Una línea de picking que necesita correr de punta a punta, racks largos sin interrupciones, manufactura liviana que necesita circular alrededor de una máquina: todo eso depende de que el espacio sea continuo. Dividir 1.551 m² en tres módulos de 500 no es lo mismo, aunque la suma dé igual.",
      "Comparte dirección con Alto Las Acacias, en Las Acacias 1250, así que una empresa que empezó chica en el recinto puede mudarse a la nave grande sin cambiar de ubicación.",
    ],
    encaja: [
      "Tu operación necesita superficie continua, sin divisiones",
      "Racks largos, líneas de picking o manufactura liviana",
      "1.551 m² es tu metraje, no un punto dentro de un rango",
      "Vienes creciendo desde Alto Las Acacias y quieres quedarte en la misma dirección",
    ],
    conversar: [
      "Si tu operación sube y baja por temporada, los módulos de Bosque Catemito dan más holgura",
      "Si necesitas bastante menos de 1.551 m², Alto Las Acacias parte en 180",
    ],
  },

  "inversiones-duramet": {
    resumen: "El rango más ancho dentro de un solo recinto: de 450 a 1.900 m².",
    parrafos: [
      "Duramet cubre, en una sola dirección, lo que en otras redes exige mudarse dos veces. Parte en 450 m² —tamaño de empresa mediana consolidando— y llega a 1.900, que es el techo de la red fuera de Bosque Catemito. Entre esos dos extremos hay varios escalones posibles sin cambiar de recinto.",
      "Eso importa más de lo que parece. Mudarse cuesta bastante más que arrendar metros de más, y además interrumpe la operación mientras dura. Un recinto donde cabe tu tamaño de hoy y el de dentro de tres años te ahorra esa cuenta completa.",
      "Está en General Urrutia 101, con patio de maniobras y acceso directo para camión: la carga y descarga se hacen a nivel de piso, dentro del recinto.",
    ],
    encaja: [
      "Estás consolidando operaciones hoy repartidas en varias bodegas",
      "Esperas crecer por tramos y no quieres mudarte dos veces",
      "Necesitas entre 450 y 1.900 m²",
      "Cargas y descargas a diario y necesitas patio propio",
    ],
    conversar: [
      "Si vas a superar los 1.900 m², Bosque Catemito llega a 14.000 por módulos",
      "Si necesitas bastante menos de 450 m², Alto Las Acacias parte en 180",
    ],
  },
};

// Filas de ficha técnica propias de cada recinto, que se suman a PROJECT_SPECS.
// Sólo características que el texto del propio proyecto ya declara.
export const SPECS_PROYECTO = {
  "el-barrancon": [["Circulación", "Vías extra anchas para camión grande"]],
  "bosque-catemito": [
    ["Acopio", "Terreno a cielo abierto, 2.000 a 40.000 m²"],
    ["Ampliación", "Hasta 30.000 m² construibles a medida"],
  ],
  "alto-las-acacias": [["Formato", "Bodegas chicas, desde 180 m²"]],
  "acacias-seis": [["Planta", "Libre, sin divisiones interiores"]],
  "inversiones-duramet": [["Rango", "De 450 a 1.900 m² en el mismo recinto"]],
};
