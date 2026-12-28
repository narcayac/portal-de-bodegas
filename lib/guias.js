// ── GUÍAS (SEO content hub) ──────────────────────────────────────────────────
// Each guide is a static article targeting a non-brand search query.
// Content blocks: h2 | p | list | table | note | cta
// Written for BOTH audiences: pymes (180–500 m²) and mid/large operations
// (500–14.000 m², built-to-suit).

export const GUIAS = [
  {
    slug: "precio-arriendo-bodega-san-bernardo",
    proyectos: ["alto-las-acacias", "inversiones-duramet", "bosque-catemito"],
    eyebrow: "Guía de precios",
    title: "¿Cuánto cuesta arrendar una bodega en San Bernardo? Guía 2026",
    metaTitle: "Precio de Arriendo de Bodegas San Bernardo",
    metaDescription:
      "¿Cuánto cuesta arrendar una bodega industrial en San Bernardo? Desde 0,13 UF/m² al mes con trifásica, radier industrial y seguridad 24/7. Guía completa de precios y costos.",
    excerpt:
      "Nuestro valor de referencia (0,13 UF/m²), qué incluye, qué factores mueven el precio y los costos adicionales que nadie te cuenta.",
    date: "2026-07-27",
    readMin: 6,
    related: ["cuantos-metros-cuadrados-necesita-tu-bodega", "mercado-bodegas-santiago-agosto-2026", "checklist-arrendar-bodega-industrial", "mercado-bodegas-santiago-balance-2026"],
    faq: [
      {
        q: "¿Cuánto cuesta arrendar una bodega pequeña para una pyme?",
        a: "En nuestros proyectos el valor ronda las 0,13 UF/m² al mes: una bodega de 180 m² queda en torno a las 23 UF y una de 500 m² cerca de 65 UF, con equipamiento incluido. Escríbenos por WhatsApp con la superficie que necesitas y te cotizamos el mismo día.",
      },
      {
        q: "¿El precio por m² baja si arriendo una superficie grande?",
        a: "Sí. En superficies sobre 2.000 m² el valor unitario por m² tiende a bajar, y con plazos largos hay espacio adicional de negociación. En proyectos ampliables como Bosque Catemito también se puede construir a la medida.",
      },
      {
        q: "¿El arriendo de bodegas paga IVA?",
        a: "Depende de si la bodega se arrienda con instalaciones que permitan el ejercicio de una actividad comercial o industrial: en ese caso suele estar afecto a IVA. Confírmalo con tu contador según tu caso específico.",
      },
      {
        q: "¿Qué incluye el arriendo a 0,13 UF/m² en Portal de Bodegas?",
        a: "Bodega lista para operar: energía trifásica, radier industrial alisado, seguridad 24/7, CCTV, control de acceso, patio de maniobras, estacionamientos y acceso para camiones. Sin comisión de corretaje, porque el trato es directo.",
      },
    ],
    blocks: [
      {
        t: "p",
        x: "Si estás cotizando bodegas en la zona sur de Santiago, la primera pregunta es siempre la misma: ¿cuánto vale el m²? La respuesta corta: en San Bernardo, menos que en los polos industriales del norte de la capital, con la misma conectividad logística. Aquí te dejamos los valores de referencia y — más importante — los factores que hacen que dos bodegas del mismo tamaño tengan precios muy distintos.",
      },
      { t: "h2", x: "Cómo se cobra el arriendo industrial en Chile" },
      {
        t: "p",
        x: "El arriendo de bodegas se expresa casi siempre en UF por m² al mes. Ese formato permite comparar proyectos de distinto tamaño: multiplicas el valor unitario por la superficie y obtienes el canon mensual. Por ejemplo, una bodega de 500 m² a 0,13 UF/m² son 65 UF mensuales.",
      },
      { t: "h2", x: "¿Cuánto cuesta en San Bernardo? Nuestro valor de referencia" },
      {
        t: "p",
        x: "En nuestros cinco proyectos en San Bernardo, el arriendo ronda las 0,13 UF por m² al mes — y ese valor incluye la bodega equipada y lista para operar: energía trifásica, radieres industriales alisados, seguridad 24/7 con CCTV, control de acceso, patio de maniobras, estacionamientos y acceso directo para camiones.",
      },
      {
        t: "table",
        head: ["Superficie", "Canon mensual aproximado (a 0,13 UF/m²)", "Perfil típico"],
        rows: [
          ["180 m²", "≈ 23 UF", "Pymes y bodegaje inicial"],
          ["500 m²", "≈ 65 UF", "Empresas en crecimiento"],
          ["1.500 m²", "≈ 195 UF", "Distribución y manufactura liviana"],
          ["Sobre 2.000 m²", "Valor unitario negociable según plazo", "Centros de distribución y logística"],
          ["Built-to-suit (construcción a medida)", "Según proyecto y plazo", "Empresas medianas y grandes"],
        ],
      },
      {
        t: "note",
        x: "Valores referenciales de nuestros proyectos; el canon final depende de la superficie, el plazo y el proyecto específico. En el mercado de la Región Metropolitana, bodegas con este nivel de equipamiento suelen transarse entre 0,12 y 0,18 UF/m²/mes — nuestro valor es competitivo justamente por el trato directo.",
      },
      { t: "h2", x: "Los 5 factores que mueven el precio" },
      {
        t: "list",
        items: [
          "Superficie y escala — a mayor metraje, menor valor unitario. Una pyme de 200 m² paga proporcionalmente más por m² que una operación de 5.000 m².",
          "Plazo del contrato — contratos largos dan estabilidad al propietario y abren espacio para negociar el canon.",
          "Equipamiento — radieres industriales alisados, energía trifásica, altura útil y patios de maniobra suman valor real a la operación (y al precio).",
          "Seguridad — cerco eléctrico perimetral, CCTV y guardias 24/7 reducen tu costo de seguros y pérdidas: se pagan solos.",
          "Intermediarios — una corredora suele cobrar comisión equivalente a medio mes o un mes de arriendo, más un recargo implícito. En trato directo, ese costo no existe.",
        ],
      },
      { t: "h2", x: "Los costos adicionales que debes presupuestar" },
      {
        t: "list",
        items: [
          "Garantía — habitualmente 1 a 2 meses de arriendo.",
          "Gastos comunes — en condominios industriales cubren seguridad y mantención de áreas comunes; pregunta siempre el monto antes de firmar.",
          "Seguros — de contenido e incendio; tu operación los necesita esté donde esté.",
          "Habilitación — racks, oficinas interiores, iluminación adicional. Si la bodega entrega radier alisado y trifásica instalada, esta partida baja considerablemente.",
        ],
      },
      { t: "h2", x: "Pyme vs. gran empresa: cómo optimizar en cada escala" },
      {
        t: "p",
        x: "Si eres pyme: prioriza superficies exactas (no pagues m² que no usas), plazos flexibles y bodegas listas para operar — cada peso que no inviertes en habilitación es capital de trabajo. Proyectos como Alto Las Acacias parten en 180 m² justamente para ese perfil.",
      },
      {
        t: "p",
        x: "Si manejas una operación mediana o grande: mira el costo total por posición logística, no solo el canon. Conectividad a Ruta 5 y Vespucio, patios para camiones y posibilidad de crecer sin mudarte (en Bosque Catemito se puede llegar hasta 30.000 m² construidos a medida) pesan más que una décima de UF en el valor unitario.",
      },
      {
        t: "cta",
        x: "¿Quieres el número exacto para tu caso? Cuéntanos superficie y uso, y te cotizamos hoy mismo.",
        wa: "Hola, quiero cotizar el arriendo de una bodega en San Bernardo",
      },
    ],
  },
  {
    slug: "checklist-arrendar-bodega-industrial",
    proyectos: ["acacias-seis", "el-barrancon", "inversiones-duramet"],
    eyebrow: "Checklist",
    title: "Qué revisar antes de arrendar una bodega industrial: checklist completo",
    metaTitle: "Checklist: Arrendar Bodega Industrial",
    metaDescription:
      "Los 10 puntos que debes revisar antes de firmar el arriendo de una bodega industrial: radier, altura, energía, accesos, seguridad, contrato y más.",
    excerpt:
      "Los 10 puntos que separan un buen arriendo de un dolor de cabeza: radier, energía, accesos, seguridad, contrato y la pregunta que casi nadie hace.",
    date: "2026-07-27",
    readMin: 7,
    related: ["contrato-arriendo-bodega-industrial", "galpon-en-arriendo-san-bernardo", "precio-arriendo-bodega-san-bernardo", "cuantos-metros-cuadrados-necesita-tu-bodega"],
    faq: [
      {
        q: "¿Qué es lo más importante al arrendar una bodega?",
        a: "Que la infraestructura calce con tu operación real: capacidad del radier, altura útil, energía disponible y accesos para el tipo de vehículos que usarás. Un canon barato sale caro si la bodega no soporta tu operación.",
      },
      {
        q: "¿Puedo visitar la bodega antes de firmar?",
        a: "Siempre deberías. En Portal de Bodegas coordinamos visitas sin compromiso a cualquiera de nuestros cinco proyectos en San Bernardo — se agenda directo por WhatsApp.",
      },
      {
        q: "¿Qué plazo de contrato conviene?",
        a: "Depende de tu proyección: si tu operación crece rápido, prioriza flexibilidad o proyectos donde puedas ampliar superficie sin mudarte; si es estable, un plazo largo te da mejor precio.",
      },
    ],
    blocks: [
      {
        t: "p",
        x: "Cambiar de bodega es caro: mudanza, detención de operación, rehabilitación. Por eso la decisión correcta se toma antes de firmar, no después. Esta es la checklist que usamos nosotros mismos para evaluar infraestructura industrial — sirve igual para una pyme que busca sus primeros 200 m² que para un gerente de operaciones evaluando 10.000.",
      },
      { t: "h2", x: "1. Radier: la base de todo (literalmente)" },
      {
        t: "p",
        x: "Pregunta por la capacidad de carga y la terminación. Un radier industrial alisado permite grúas horquilla, racks altos y tránsito intenso sin levantar polvo ni agrietarse. Si el piso es deficiente, ningún otro atributo lo compensa.",
      },
      { t: "h2", x: "2. Altura útil" },
      {
        t: "p",
        x: "La altura libre bajo cercha define cuántas posiciones de rack puedes montar. Para bodegaje simple bastan 4–6 m; para logística con racks selectivos, busca 8 m o más. Más altura = más capacidad sin pagar más suelo.",
      },
      { t: "h2", x: "3. Accesos y patio de maniobras" },
      {
        t: "p",
        x: "¿Entra un camión con rampla? ¿Puede girar sin bloquear a otros? Vías de circulación extra anchas, portones amplios y estacionamiento de camiones marcan la diferencia entre una descarga de 20 minutos y una de 2 horas — todos los días.",
      },
      { t: "h2", x: "4. Energía eléctrica" },
      {
        t: "p",
        x: "Verifica que exista empalme trifásico y qué potencia tiene contratada o disponible. Compresores, frío, maquinaria y cargadores de grúas eléctricas lo exigen. Ampliar potencia después es posible, pero toma tiempo y dinero.",
      },
      { t: "h2", x: "5. Seguridad del recinto" },
      {
        t: "list",
        items: [
          "Cerco perimetral (idealmente eléctrico) en todo el deslinde",
          "CCTV con cámaras exteriores y PTZ operativas — pide verlas funcionando",
          "Control de acceso: quién entra, cómo se registra, guardias 24/7",
          "Historial del sector: pregunta a otros arrendatarios del recinto",
        ],
      },
      { t: "h2", x: "6. Uso de suelo y permisos" },
      {
        t: "p",
        x: "Confirma que el destino del inmueble sea compatible con tu actividad (bodegaje, distribución, manufactura liviana) y que el recinto tenga su recepción municipal en regla. Es la diferencia entre operar tranquilo y una clausura.",
      },
      { t: "h2", x: "7. Conectividad" },
      {
        t: "p",
        x: "Minutos a la autopista importan más que kilómetros al centro. Una bodega a 5 minutos de Ruta 5 o Américo Vespucio ahorra horas-camión todas las semanas. San Bernardo es fuerte justo en esto.",
      },
      { t: "h2", x: "8. Contrato: plazo, reajuste y salida" },
      {
        t: "list",
        items: [
          "Plazo y renovación: ¿qué pasa al vencimiento?",
          "Reajuste: en UF queda indexado automáticamente — verifica la periodicidad",
          "Garantía y condiciones de devolución",
          "Cláusulas de término anticipado para ambas partes",
        ],
      },
      { t: "h2", x: "9. Costos totales, no solo el canon" },
      {
        t: "p",
        x: "Suma gastos comunes, seguros y habilitación. Una bodega entregada con radier alisado, trifásica y seguridad operativa puede ser más conveniente que otra 'más barata' que exige inversión antes de mover la primera caja.",
      },
      { t: "h2", x: "10. La pregunta que casi nadie hace: ¿puedo crecer aquí?" },
      {
        t: "p",
        x: "Si tu operación se duplica en dos años, ¿tendrás que mudarte? Los proyectos con superficie ampliable — como Bosque Catemito, que permite crecer hasta 30.000 m² construidos a medida — convierten el arriendo en una decisión de largo plazo, no en un parche.",
      },
      {
        t: "cta",
        x: "¿Quieres recorrer una bodega con esta checklist en mano? Agenda una visita sin compromiso a cualquiera de nuestros 5 proyectos.",
        wa: "Hola, quiero agendar una visita a una bodega en San Bernardo",
      },
    ],
  },
  {
    slug: "bodegas-san-bernardo-hub-logistico",
    proyectos: ["el-barrancon", "bosque-catemito", "inversiones-duramet"],
    eyebrow: "Ubicación",
    title: "San Bernardo: por qué es el hub logístico del sur de Santiago",
    metaTitle: "Bodegas en San Bernardo: Hub Logístico",
    metaDescription:
      "Ruta 5, Américo Vespucio y suelo industrial disponible: por qué San Bernardo se consolidó como el polo logístico del sur de la Región Metropolitana.",
    excerpt:
      "Ruta 5 Sur, Vespucio y suelo industrial disponible: las razones por las que la logística está mirando al sur — y lo que significa para tu operación.",
    date: "2026-07-27",
    readMin: 5,
    related: ["galpon-en-arriendo-san-bernardo", "precio-arriendo-bodega-san-bernardo", "bodega-para-ecommerce-san-bernardo"],
    faq: [
      {
        q: "¿Qué conectividad tiene San Bernardo para camiones?",
        a: "Acceso directo a Ruta 5 Sur (eje norte–sur del país), conexión rápida con Américo Vespucio para distribuir dentro de Santiago, y salida expedita hacia la Ruta 78 en dirección al puerto de San Antonio.",
      },
      {
        q: "¿San Bernardo es más barato que los polos industriales del norte?",
        a: "En general, el valor por m² en la zona sur es más competitivo que en polos consolidados como Quilicura o Pudahuel, con conectividad comparable para distribución nacional.",
      },
      {
        q: "¿Hay bodegas grandes disponibles en San Bernardo?",
        a: "Sí. En nuestra red hay superficies desde 180 m² para pymes hasta 14.000 m² en Bosque Catemito, con posibilidad de construir a medida hasta 30.000 m².",
      },
    ],
    blocks: [
      {
        t: "p",
        x: "Durante años, hablar de bodegas en Santiago era hablar del norte: Quilicura, Pudahuel, Lampa. Pero la logística se mueve hacia donde hay suelo disponible, buenos accesos y costos razonables — y ese mapa hoy apunta al sur. San Bernardo reúne las tres condiciones, y no es casualidad que cada vez más operaciones estén instalándose aquí.",
      },
      { t: "h2", x: "La ecuación de conectividad" },
      {
        t: "list",
        items: [
          "Ruta 5 Sur — el eje troncal del país pasa por la comuna: distribución nacional hacia el norte y el sur sin cruzar la ciudad.",
          "Américo Vespucio — el anillo de circunvalación conecta con toda la capital: última milla urbana eficiente.",
          "Ruta 78 (Autopista del Sol) — salida expedita hacia el puerto de San Antonio, el principal puerto de carga del país.",
          "Acceso Sur — alternativa directa para el flujo de carga que entra y sale de la capital.",
        ],
      },
      {
        t: "p",
        x: "Para una operación de distribución, esto se traduce en algo muy concreto: menos horas-camión por despacho. La bodega mejor ubicada no es la más cercana a tu oficina — es la más cercana a la autopista.",
      },
      { t: "h2", x: "Suelo industrial disponible (y lo que eso permite)" },
      {
        t: "p",
        x: "A diferencia de los polos del norte, donde el suelo industrial escasea y los precios lo reflejan, el sector sur aún ofrece superficie para crecer. Eso permite dos cosas que en otras comunas son casi imposibles: arrendar superficies grandes de una vez, y ampliar sin mudarse. En Bosque Catemito, por ejemplo, una empresa puede partir con una superficie acotada y crecer hasta 30.000 m² construidos a la medida de su operación.",
      },
      { t: "h2", x: "Para pymes: entrar al barrio industrial sin pagar de más" },
      {
        t: "p",
        x: "El mismo factor — disponibilidad de suelo — hace que el valor por m² sea más competitivo que en el norte de la capital. Para una pyme, eso significa acceder a infraestructura industrial real (radieres, trifásica, seguridad 24/7) desde superficies de 180 m², a un costo que no ahoga el flujo de caja.",
      },
      { t: "h2", x: "Para operaciones medianas y grandes: escala y proyección" },
      {
        t: "p",
        x: "Centros de distribución y operaciones logísticas necesitan tres cosas que San Bernardo entrega: superficies sobre 2.000 m² disponibles, patios de maniobra reales para flotas de camiones, y proyección de crecimiento en el mismo recinto. Sumado al ahorro en el canon frente a los polos del norte, la ecuación de costo total por posición logística suele favorecer al sur.",
      },
      { t: "h2", x: "El factor barrio: un polo que se consolida" },
      {
        t: "p",
        x: "Los polos industriales generan externalidades positivas: proveedores cerca, transportistas que conocen la zona, mano de obra local con experiencia en bodegaje y logística. San Bernardo lleva años consolidando ese ecosistema — quien se instala hoy no llega a un experimento, llega a un barrio industrial funcionando.",
      },
      {
        t: "cta",
        x: "Tenemos 5 proyectos en San Bernardo, desde 180 hasta 14.000 m². Cuéntanos qué necesita tu operación.",
        wa: "Hola, quiero información sobre bodegas en San Bernardo",
      },
    ],
  },
];

GUIAS.push({
  slug: "galpon-en-arriendo-san-bernardo",
    proyectos: ["acacias-seis", "el-barrancon", "bosque-catemito"],
  eyebrow: "Galpones",
  title: "Galpón en arriendo en San Bernardo: qué buscar (y en qué se diferencia de una bodega)",
  metaTitle: "Galpón en Arriendo en San Bernardo",
  metaDescription:
    "¿Buscas galpón en arriendo en San Bernardo? Galpones industriales desde 180 hasta 14.000 m² con radier, trifásica y seguridad 24/7. Qué revisar antes de arrendar.",
  excerpt:
    "¿Galpón o bodega? En Chile se usan como sinónimos, pero hay matices que importan al arrendar. Qué revisar y qué hay disponible en San Bernardo.",
  date: "2026-07-27",
  readMin: 5,
  related: ["precio-arriendo-bodega-san-bernardo", "checklist-arrendar-bodega-industrial", "terreno-de-acopio-en-arriendo"],
  faq: [
    {
      q: "¿Es lo mismo un galpón que una bodega?",
      a: "En la práctica chilena, sí: se usan como sinónimos. En rigor, 'galpón' describe la construcción (una nave industrial techada) y 'bodega' el uso (almacenamiento). Un galpón puede usarse como bodega, taller o planta de producción liviana.",
    },
    {
      q: "¿Tienen galpones en arriendo en San Bernardo?",
      a: "Sí. Nuestros cinco proyectos son galpones industriales en arriendo, con superficies desde 180 hasta 14.000 m², radier industrial, energía trifásica y seguridad 24/7. El trato es directo, sin corredores.",
    },
    {
      q: "¿Cuánto cuesta arrendar un galpón industrial?",
      a: "En nuestros proyectos el valor ronda las 0,13 UF por m² al mes, con el galpón equipado y listo para operar. Una superficie de 500 m² queda en torno a las 65 UF mensuales.",
    },
    {
      q: "¿Puedo usar el galpón como taller o planta de producción?",
      a: "Depende de la actividad. Nuestros espacios admiten bodegaje, distribución y manufactura liviana; cuéntanos tu rubro por WhatsApp y te confirmamos al instante si calza.",
    },
  ],
  blocks: [
    {
      t: "p",
      x: "Si llegaste buscando 'galpón en arriendo', estás en el lugar correcto: en Chile, galpón y bodega se usan como sinónimos, y lo que encontrarás en nuestros proyectos son exactamente eso — naves industriales techadas, con radier, energía y seguridad, listas para operar. Pero el matiz entre ambos términos esconde una pregunta útil: ¿qué necesita realmente tu operación?",
    },
    { t: "h2", x: "Galpón y bodega: el matiz que importa" },
    {
      t: "p",
      x: "'Galpón' describe la construcción: una estructura industrial techada, generalmente metálica, de planta libre. 'Bodega' describe el uso: almacenar. Por eso todo depende de lo que harás adentro: si solo guardas mercadería, buscas una bodega; si además produces, armas o reparas, buscas un galpón con las instalaciones para hacerlo. La buena noticia: un galpón bien equipado sirve para ambas cosas.",
    },
    { t: "h2", x: "Qué debe tener un galpón industrial para operar bien" },
    {
      t: "list",
      items: [
        "Radier industrial alisado — soporta grúas horquilla, racks y tránsito pesado sin deteriorarse.",
        "Planta libre — sin pilares intermedios que estorben la maniobra o el layout de racks.",
        "Energía trifásica — imprescindible para maquinaria, compresores o equipos de frío.",
        "Altura útil — más altura es más capacidad de almacenamiento sin pagar más suelo.",
        "Accesos para camiones — portones amplios, vías de circulación anchas y patio de maniobras.",
        "Seguridad — cerco perimetral, CCTV y control de acceso: tu mercadería y tus equipos protegidos.",
      ],
    },
    {
      t: "note",
      x: "Todos nuestros galpones en San Bernardo incluyen este equipamiento de serie: radier industrial alisado, energía trifásica, seguridad 24/7 con CCTV, control de acceso, patio de maniobras y estacionamiento para camiones.",
    },
    { t: "h2", x: "Galpones chicos y grandes: qué hay disponible en San Bernardo" },
    {
      t: "p",
      x: "Nuestra red parte en 180 m² — ideal para pymes, talleres y bodegaje inicial — y llega hasta 14.000 m² en Bosque Catemito, donde además se puede construir a la medida hasta 30.000 m². Entre medio hay superficies intermedias en cada proyecto (360, 450, 623, 720, 1.266, 1.551 y 1.900 m², entre otras), todas con el mismo estándar de equipamiento.",
    },
    { t: "h2", x: "¿Por qué arrendar tu galpón en San Bernardo?" },
    {
      t: "p",
      x: "Conectividad directa a Ruta 5 Sur y Américo Vespucio, salida expedita hacia el puerto de San Antonio por la Ruta 78, y valores más competitivos que los polos industriales del norte de Santiago. Si tu operación mueve camiones, la zona sur juega a tu favor.",
    },
    {
      t: "cta",
      x: "Cuéntanos qué necesitas — superficie, uso y plazo — y te mostramos los galpones disponibles que calzan con tu operación.",
      wa: "Hola, busco un galpón en arriendo en San Bernardo",
    },
  ],
});


GUIAS.push({
  slug: "contrato-arriendo-bodega-industrial",
    proyectos: ["alto-las-acacias", "inversiones-duramet", "acacias-seis"],
  eyebrow: "Contrato",
  title: "Contrato de arriendo de bodega industrial: qué revisar antes de firmar",
  metaTitle: "Contrato de Arriendo de Bodega",
  metaDescription:
    "Plazo, reajuste en UF, garantía, mantenciones, seguros y término anticipado: las cláusulas que debes revisar antes de firmar el arriendo de una bodega o galpón.",
  excerpt:
    "Plazo, reajuste, garantía, mantenciones y las cláusulas que definen si un arriendo es un buen negocio o un problema — explicadas sin jerga legal.",
  date: "2026-08-05",
  readMin: 7,
  related: ["checklist-arrendar-bodega-industrial", "precio-arriendo-bodega-san-bernardo", "galpon-en-arriendo-san-bernardo", "construccion-a-medida-built-to-suit"],
  faq: [
    {
      q: "¿Qué plazo de contrato es habitual para una bodega industrial?",
      a: "Lo común va de 1 a 5 años. Operaciones estables prefieren plazos largos (mejor precio y estabilidad); empresas en crecimiento suelen preferir plazos cortos con renovación o proyectos donde puedan ampliar superficie sin mudarse.",
    },
    {
      q: "¿Cuánto se pide de garantía?",
      a: "Habitualmente entre 1 y 2 meses de arriendo, que se devuelven al restituir la bodega en buen estado según lo pactado en el contrato.",
    },
    {
      q: "¿Quién paga las mantenciones y reparaciones?",
      a: "La regla general: el propietario responde por la estructura (techumbre, muros, instalaciones de origen) y el arrendatario por el uso diario y los daños que cause su operación. Lo importante es que el contrato lo diga explícitamente.",
    },
    {
      q: "¿Necesito un abogado para firmar?",
      a: "Para superficies y plazos importantes, la revisión de un abogado se paga sola. Para arriendos más simples, esta guía te ayuda a hacer las preguntas correctas — y en Portal de Bodegas trabajamos con contratos claros y sin letra chica.",
    },
  ],
  blocks: [
    {
      t: "p",
      x: "El contrato es la parte menos entretenida de arrendar una bodega — y la más importante cuando algo sale distinto a lo esperado. La buena noticia: no necesitas ser abogado para revisarlo bien. Necesitas saber qué cláusulas mirar y qué preguntar antes de firmar. Esta es la lista, sin jerga legal.",
    },
    { t: "h2", x: "1. Plazo, renovación y salida" },
    {
      t: "list",
      items: [
        "Plazo inicial — ¿1, 3, 5 años? Más plazo suele significar mejor canon, pero menos flexibilidad.",
        "Renovación — ¿es automática? ¿Con cuánta anticipación hay que avisar si no se renueva?",
        "Término anticipado — ¿puedes salir antes? ¿Con qué aviso y qué costo? Esta cláusula es tu seguro si el negocio cambia.",
      ],
    },
    { t: "h2", x: "2. Canon y reajuste" },
    {
      t: "p",
      x: "En Chile el arriendo industrial se pacta casi siempre en UF, lo que indexa el valor automáticamente a la inflación — sin sorpresas de reajuste anual negociado. Verifica: el valor en UF, la fecha de pago, el interés por atraso, y si existe algún período de gracia por habilitación (meses iniciales rebajados mientras instalas tu operación — se puede negociar, sobre todo en contratos largos).",
    },
    { t: "h2", x: "3. Garantía y su devolución" },
    {
      t: "p",
      x: "Lo estándar es 1 a 2 meses de arriendo en garantía. Lo que importa revisar: en qué condiciones se devuelve, en qué plazo, y qué puede descontarse. Exige que el contrato incluya (o referencie) un acta de entrega con el estado inicial de la bodega — es tu respaldo al momento de la restitución.",
    },
    { t: "h2", x: "4. Mantenciones: quién paga qué" },
    {
      t: "list",
      items: [
        "Propietario — estructura: techumbre, muros, radier, instalaciones de origen (eléctrica, sanitaria).",
        "Arrendatario — el desgaste del uso diario, los daños de su operación y las mejoras que instale.",
        "Gastos comunes — si el recinto es un condominio industrial, confirma el monto, qué incluye (seguridad, mantención de áreas comunes) y cómo se reajusta.",
      ],
    },
    { t: "h2", x: "5. Uso, destino y subarriendo" },
    {
      t: "p",
      x: "El contrato define para qué puedes usar la bodega (bodegaje, distribución, manufactura liviana...). Asegúrate de que el destino declarado cubra tu operación real — y la que proyectas tener. Si existe la posibilidad de compartir superficie con un partner o filial, revisa la cláusula de subarriendo y cesión: por defecto suele estar prohibida sin autorización escrita.",
    },
    { t: "h2", x: "6. Seguros" },
    {
      t: "p",
      x: "Lo habitual: el propietario asegura el edificio; el arrendatario asegura su contenido (mercadería, equipos) y contrata responsabilidad civil. Algunos contratos exigen pólizas mínimas — revísalo antes para cotizarlas a tiempo, no después de firmar.",
    },
    { t: "h2", x: "7. Entrega y restitución" },
    {
      t: "p",
      x: "Las dos fotos que evitan el 90% de los conflictos: el acta de entrega (estado inicial, idealmente con fotos) y la cláusula de restitución (en qué estado se devuelve, qué pasa con las mejoras que instalaste — ¿quedan, se retiran, se compensan?). Cinco minutos de acta ahorran meses de discusión.",
    },
    { t: "h2", x: "8. El detalle tributario: IVA" },
    {
      t: "p",
      x: "El arriendo de inmuebles con instalaciones que permiten ejercer una actividad comercial o industrial suele estar afecto a IVA. Para tu empresa ese IVA es generalmente crédito fiscal, así que no es un costo extra real — pero confírmalo con tu contador para presupuestar el flujo correctamente.",
    },
    {
      t: "note",
      x: "Esta guía es orientación práctica, no asesoría legal. Para contratos de superficies y plazos importantes, la revisión de un abogado se paga sola. En Portal de Bodegas trabajamos con contratos claros y estamos disponibles para revisar cada cláusula contigo antes de firmar.",
    },
    {
      t: "cta",
      x: "¿Quieres un arriendo con contrato claro y trato directo con el propietario? Conversemos.",
      wa: "Hola, quiero información sobre las condiciones de arriendo de una bodega",
    },
  ],
});

GUIAS.push({
  slug: "cuantos-metros-cuadrados-necesita-tu-bodega",
    proyectos: ["alto-las-acacias", "inversiones-duramet", "bosque-catemito"],
  eyebrow: "Cálculo",
  title: "¿Cuántos metros cuadrados necesita tu bodega? Guía práctica de cálculo",
  metaTitle: "¿Cuántos m² de Bodega Necesitas?",
  metaDescription:
    "Calcula cuántos m² de bodega necesitas según pallets, racks, pasillos y crecimiento. Método paso a paso con ejemplos reales para no arrendar de más.",
  excerpt:
    "El método práctico para dimensionar tu bodega: pallets, pasillos, zonas de trabajo y el margen de crecimiento que casi todos olvidan.",
  date: "2026-08-05",
  readMin: 6,
  related: ["precio-arriendo-bodega-san-bernardo", "checklist-arrendar-bodega-industrial", "bodega-para-ecommerce-san-bernardo"],
  faq: [
    {
      q: "¿Cuántos m² necesito para 100 pallets?",
      a: "Como referencia, 100 posiciones de pallet a piso requieren en torno a 250–350 m² considerando pasillos y zonas de maniobra. Con racks en altura, la misma capacidad puede caber en bastante menos superficie.",
    },
    {
      q: "¿Qué porcentaje de la bodega se usa realmente para almacenar?",
      a: "En una operación típica, el almacenaje ocupa el 60–70% de la superficie. El resto se reparte entre pasillos, recepción/despacho, picking y áreas de trabajo u oficina.",
    },
    {
      q: "¿Cuánto margen de crecimiento conviene dejar?",
      a: "Entre 20% y 30% sobre tu necesidad actual. Quedarse corto obliga a mudarse (caro y disruptivo); por eso también convienen proyectos con superficies ampliables, donde puedes crecer sin cambiar de dirección.",
    },
    {
      q: "¿Qué superficie tienen las bodegas de Portal de Bodegas?",
      a: "Desde 180 m² para pymes hasta 14.000 m² en Bosque Catemito, con posibilidad de construir a medida hasta 30.000 m². Cuéntanos tu operación y te ayudamos a dimensionar sin costo.",
    },
  ],
  blocks: [
    {
      t: "p",
      x: "Arrendar de más es pagar m² que no usas; arrendar de menos es mudarse en un año. Dimensionar bien la bodega es la decisión que más impacta tu costo logístico — y se puede calcular con un método simple. Aquí va, con números de referencia reales.",
    },
    { t: "h2", x: "Paso 1: parte por los pallets (o su equivalente)" },
    {
      t: "p",
      x: "La unidad de cálculo del bodegaje es la posición de pallet (≈ 1,0 × 1,2 m). Un pallet a piso ocupa ~1,2 m², pero una bodega no es solo pallets pegados: sumando pasillos de circulación y maniobra, la regla práctica es 2,5 a 3,5 m² por posición a piso. Si tu mercadería no va en pallets, convierte a volumen: ¿cuántos m² de piso ocupan tus racks, estanterías o maquinaria, más el espacio para circular entre ellos?",
    },
    {
      t: "table",
      head: ["Posiciones de pallet (a piso)", "Superficie aproximada", "Perfil típico"],
      rows: [
        ["30 – 60", "≈ 100 – 200 m²", "Pyme, e-commerce en crecimiento"],
        ["100 – 150", "≈ 250 – 450 m²", "Distribuidor regional"],
        ["300 – 500", "≈ 750 – 1.500 m²", "Operación logística media"],
        ["Sobre 1.000", "Sobre 2.500 m² (o racks en altura)", "Centro de distribución"],
      ],
    },
    { t: "h2", x: "Paso 2: la altura vale oro" },
    {
      t: "p",
      x: "Si la bodega tiene buena altura útil y montas racks selectivos, multiplicas la capacidad sin pagar más suelo: 3 niveles de rack triplican las posiciones en la misma superficie. Por eso una bodega de 500 m² con 8 m de altura puede almacenar más que una de 900 m² baja. Al comparar opciones, compara metros cúbicos útiles, no solo metros cuadrados.",
    },
    { t: "h2", x: "Paso 3: suma las zonas que no son almacenaje" },
    {
      t: "list",
      items: [
        "Recepción y despacho — zona de carga/descarga y control: 10–15% de la superficie.",
        "Picking y preparación de pedidos — si armas pedidos, mesa y circulación: 5–15% según el rubro.",
        "Oficina y servicios — administración, baños: 5–10%.",
        "Regla de bolsillo: el almacenaje puro debería quedar en torno al 60–70% del total. Si tu cálculo da 300 m² de almacenaje, busca una bodega de 420–500 m².",
      ],
    },
    { t: "h2", x: "Paso 4: el margen que casi todos olvidan — crecimiento" },
    {
      t: "p",
      x: "La mayoría dimensiona para su operación de hoy. Pero mudar una bodega cuesta caro: flete, detención, rehabilitación, cambio de dirección ante clientes y proveedores. Agrega un 20–30% de holgura sobre tu necesidad actual — o mejor: elige un proyecto donde puedas ampliar superficie sin mudarte. En Bosque Catemito, por ejemplo, una operación puede partir acotada y crecer hasta 30.000 m² construidos a medida en el mismo recinto.",
    },
    { t: "h2", x: "Ejemplo completo: distribuidor pyme" },
    {
      t: "p",
      x: "Una distribuidora que maneja 80 posiciones de pallet a piso: 80 × 3 m² = 240 m² de almacenaje. Sumando recepción/despacho (35 m²), picking (25 m²) y oficina (15 m²): ~315 m². Con 25% de crecimiento: ~400 m². Veredicto: una bodega de 400–500 m² — y a 0,13 UF/m², un canon en torno a las 52–65 UF mensuales. Así de concreto sale el cálculo.",
    },
    {
      t: "cta",
      x: "¿Prefieres que lo calculemos contigo? Cuéntanos qué mueves y cuánto, y te sugerimos la superficie y el proyecto que calzan — sin costo y sin compromiso.",
      wa: "Hola, quiero ayuda para calcular cuantos m2 de bodega necesito",
    },
  ],
});

export const getGuia = (slug) => GUIAS.find((g) => g.slug === slug);


GUIAS.push({
  slug: "mercado-bodegas-santiago-agosto-2026",
    proyectos: ["bosque-catemito", "el-barrancon", "acacias-seis"],
  eyebrow: "Informe de mercado",
  title: "Mercado de bodegas en Santiago — Agosto 2026: vacancia, precios y tendencias",
  metaTitle: "Mercado de Bodegas en Santiago — Agosto 2026",
  metaTitleSinMarca: true,
  metaDescription:
    "Vacancia de 4–5%, precios promedio pedidos en torno a 0,15 UF/m²/mes y el sector sur ganando protagonismo: el estado del mercado de bodegas industriales en Santiago, con fuentes.",
  excerpt:
    "La vacancia volvió a niveles saludables, los precios se diferencian por calidad y el sur concentra una parte creciente de la nueva oferta. Las cifras, con fuentes.",
  date: "2026-08-17",
  readMin: 6,
  related: ["mercado-bodegas-santiago-balance-2026", "mercado-bodegas-santiago-septiembre-2026", "precio-arriendo-bodega-san-bernardo"],
  faq: [
    {
      q: "¿Cuál es la vacancia de bodegas en Santiago en 2026?",
      a: "Según los últimos informes de las consultoras (CBRE, Colliers, Cushman & Wakefield), la vacancia del mercado de bodegas de Santiago se sitúa entre 4% y 5% en 2026, tras un peak cercano al 7% durante 2025. Es un nivel considerado saludable: hay demanda activa y menos espacio disponible.",
    },
    {
      q: "¿Cuánto cuesta arrendar una bodega en Santiago en 2026?",
      a: "El precio promedio pedido ronda las 0,15 UF/m² al mes, con una brecha creciente según calidad: bodegas clase B cierran en torno a 0,12 UF/m², mientras proyectos clase A nuevos alcanzan hasta 0,20 UF/m². En nuestros proyectos de San Bernardo el valor parte en 0,13 UF/m² con la bodega equipada.",
    },
    {
      q: "¿Es buen momento para arrendar una bodega?",
      a: "Con la vacancia bajando, las buenas opciones se arriendan más rápido que en 2024-2025. Si tu operación necesita espacio en los próximos meses, conviene cotizar con anticipación: los precios se mantienen estables, pero la disponibilidad en superficies específicas ya no sobra.",
    },
    {
      q: "¿Qué zona de Santiago conviene para una operación logística?",
      a: "Depende de tus rutas, pero el sector sur (San Bernardo, Calera de Tango, Paine) concentra una parte creciente de la nueva oferta por su conectividad con Ruta 5, Autopista Central y Vespucio, y por valores más competitivos que los polos del norte. Nuestra guía del hub logístico de San Bernardo profundiza en esto.",
    },
  ],
  blocks: [
    {
      t: "p",
      x: "En Portal de Bodegas seguimos la evolución del mercado industrial de la Región Metropolitana para que empresas y propietarios decidan con información, no con intuición. Esta es la fotografía del mercado de bodegas de Santiago a agosto de 2026, construida a partir de los informes públicos de CBRE, Colliers y Cushman & Wakefield, y de la prensa especializada del rubro.",
    },
    { t: "h2", x: "La vacancia vuelve a niveles saludables" },
    {
      t: "p",
      x: "Tras el aumento de oferta de 2024-2025 — que llevó la vacancia a un peak cercano al 7% — el mercado entró en fase de recuperación: la absorción se mantuvo positiva y el espacio disponible se redujo de forma sostenida. Los últimos reportes sitúan la vacancia del mercado entre 4% y 5%, con el segmento clase A operando prácticamente sin espacios disponibles.",
    },
    {
      t: "table",
      head: ["Período", "Vacancia", "Fuente"],
      rows: [
        ["1er semestre 2025 (peak)", "≈ 6,9%", "Estudios de mercado 2025"],
        ["Cierre 2025", "5,15% – 6,37%", "CBRE / Colliers (universos distintos)"],
        ["1er semestre 2026", "4,2% – 5,2%", "Cushman & Wakefield / CBRE"],
      ],
    },
    {
      t: "note",
      x: "¿Por qué los rangos? Cada consultora mide un universo distinto de propiedades (solo centros clase A/B, con o sin condominios menores), por eso sus cifras difieren. La tendencia, en cambio, es idéntica en todas: la vacancia baja.",
    },
    { t: "h2", x: "Precios: promedio estable, brecha creciente por calidad" },
    {
      t: "p",
      x: "El precio promedio pedido en Santiago ronda las 0,15 UF/m² al mes (0,147 UF/m² según el Marketbeat del primer trimestre 2026 de Cushman & Wakefield). Pero el promedio esconde lo importante: la brecha entre calidades se está abriendo.",
    },
    {
      t: "list",
      items: [
        "Bodegas clase B — cierres en torno a 0,12 UF/m², con vacancia cercana al 7% y concesiones comerciales para evitar espacios vacíos.",
        "Promedio de mercado — ≈ 0,15 UF/m²/mes pedido.",
        "Proyectos clase A nuevos — valores efectivos de hasta 0,20 UF/m², con disponibilidad casi nula.",
      ],
    },
    {
      t: "p",
      x: "La lectura de fondo: el mercado ya no paga solo metros cuadrados. Ubicación, accesos para camiones, potencia eléctrica, altura útil, seguridad y posibilidad de expansión inciden cada vez más en el valor — y en la velocidad con que se arrienda un espacio.",
    },
    { t: "h2", x: "La oferta: construcción acelerando" },
    {
      t: "p",
      x: "La superficie en construcción creció 30% en el último trimestre reportado, superando los 460.000 m² en desarrollo en la Región Metropolitana, con entregas proyectadas mayoritariamente entre fines de 2026 y 2027. Es un pipeline alineado con la demanda real: los desarrolladores están construyendo prácticamente en paralelo a la absorción, sin generar sobreoferta como en el ciclo anterior.",
    },
    { t: "h2", x: "El sector sur se abre paso" },
    {
      t: "p",
      x: "San Bernardo, Calera de Tango y Paine concentran una parte creciente de la nueva oferta industrial — un fenómeno que la prensa del rubro ya bautizó: \"el sur se abre paso en el mercado de bodegaje de la Región Metropolitana\" (Revista Logistec). Las razones son estructurales: conectividad directa con Ruta 5 Sur, Autopista Central y Américo Vespucio, disponibilidad de suelo industrial y valores más competitivos que los polos consolidados del norte y poniente.",
    },
    { t: "h2", x: "Qué significa esto si estás buscando bodega" },
    {
      t: "list",
      items: [
        "Menos vacancia = menos opciones. Las buenas superficies se arriendan más rápido que hace un año; conviene cotizar con anticipación y decidir con agilidad.",
        "Compara equipamiento, no solo m². Con la brecha de calidades abriéndose, dos bodegas al mismo precio pueden soportar operaciones muy distintas.",
        "Los precios están estables. Es un buen momento para presupuestar y firmar plazos con confianza, antes de que el ciclo de menor vacancia presione los valores.",
        "El sur combina conectividad y valor. La zona con más desarrollo nuevo sigue siendo más conveniente por m² que los polos del norte.",
      ],
    },
    { t: "h2", x: "¿Y nuestros valores?" },
    {
      t: "p",
      x: "En Portal de Bodegas publicamos los precios — algo que en este mercado sigue siendo la excepción. Nuestras bodegas en San Bernardo parten en 0,13 UF/m² al mes, bajo el promedio pedido de mercado, con la bodega equipada y lista para operar y trato directo con el propietario, sin comisión de corretaje. Y para operaciones que no requieren techo, tenemos terreno de acopio a cielo abierto desde 0,02 UF/m² al mes en superficies de 2.000 a 40.000 m².",
    },
    {
      t: "note",
      x: "Fuentes: CBRE (Latam Market Figures, informes de cierre 2025), Colliers, Cushman & Wakefield (Marketbeat Industrial Q1 2026) y Revista Logistec. Elaboración: Portal de Bodegas, agosto 2026. Actualizamos este informe periódicamente con cada nueva entrega de las consultoras.",
    },
    {
      t: "cta",
      x: "¿Buscas bodega en la zona con más proyección de Santiago? Cuéntanos superficie y uso, y te cotizamos hoy mismo.",
      wa: "Hola, quiero cotizar una bodega en San Bernardo",
    },
  ],
});

GUIAS.push({
  slug: "terreno-de-acopio-en-arriendo",
    proyectos: ["bosque-catemito", "el-barrancon", "inversiones-duramet"],
  eyebrow: "Acopio",
  title: "Terreno de acopio en arriendo: qué es, cuánto cuesta y qué revisar",
  metaTitle: "Terreno de Acopio en Arriendo San Bernardo",
  metaDescription:
    "Arrienda terreno de acopio a cielo abierto en San Bernardo: superficies de 2.000 a 40.000 m² desde 0,02 UF/m² al mes, nivelado, compactado y con seguridad 24/7. Qué revisar antes de firmar.",
  excerpt:
    "No toda operación necesita techo. Qué es un terreno de acopio, cuándo conviene frente a una bodega techada y los 6 puntos que hay que revisar antes de arrendar.",
  date: "2026-08-18",
  readMin: 5,
  related: ["cuantos-metros-cuadrados-necesita-tu-bodega", "mercado-bodegas-santiago-agosto-2026", "precio-arriendo-bodega-san-bernardo", "construccion-a-medida-built-to-suit"],
  faq: [
    {
      q: "¿Cuánto cuesta arrendar un terreno de acopio?",
      a: "En nuestro proyecto Bosque Catemito, en San Bernardo, el terreno de acopio parte en 0,02 UF/m² al mes — una fracción del valor de una bodega techada. Un patio de 5.000 m² queda en torno a las 100 UF mensuales, con el recinto cerrado y seguridad 24/7 incluidos.",
    },
    {
      q: "¿Qué se puede almacenar en un terreno de acopio a cielo abierto?",
      a: "Todo lo que resiste intemperie: contenedores, maquinaria y equipos, áridos, madera, fierro, materiales de construcción, vehículos y estructuras. Si tu carga necesita protección del clima o control de temperatura, corresponde una bodega techada — y ambas pueden combinarse en el mismo recinto.",
    },
    {
      q: "¿Cuándo conviene acopio en vez de bodega techada?",
      a: "Cuando el techo no le agrega valor a tu carga. Si almacenas contenedores o áridos, pagar bodega techada es pagar techo que no usas: el acopio cuesta cerca de un séptimo del valor por m². La pregunta clave es qué porcentaje de tu mercadería realmente necesita protección.",
    },
    {
      q: "¿El terreno de acopio incluye seguridad?",
      a: "En nuestro caso sí: el terreno está dentro del mismo recinto que las bodegas, con cerco perimetral, CCTV y control de acceso 24/7. Es una diferencia importante frente a arrendar un sitio eriazo aislado, donde la seguridad corre completa por tu cuenta.",
    },
  ],
  blocks: [
    {
      t: "p",
      x: "No toda operación logística necesita techo. Contenedores, maquinaria, áridos, madera, fierro: buena parte de lo que se almacena en Chile resiste intemperie sin problema — y pagarle techo a esa carga es pagar por algo que no usa. Para eso existe el terreno de acopio: superficie a cielo abierto, nivelada y compactada, dentro de un recinto seguro, a una fracción del costo de una bodega.",
    },
    { t: "h2", x: "Qué es un terreno de acopio (y quién lo usa)" },
    {
      t: "p",
      x: "Un terreno de acopio — también llamado patio de acopio, cancha de acopio o zona de almacenamiento a cielo abierto — es superficie industrial preparada para depositar carga directamente sobre el suelo: aplanada, compactada y con acceso para camiones y maquinaria. Lo usan empresas de transporte que necesitan estacionar flota y contenedores, constructoras que acopian materiales entre obras, importadores con carga rodada o voluminosa, y operaciones de áridos, madera o acero.",
    },
    { t: "h2", x: "Cuánto cuesta: la matemática del cielo abierto" },
    {
      t: "p",
      x: "La razón de ser del acopio es económica. Mientras una bodega techada equipada parte en torno a 0,13 UF/m² al mes, el terreno de acopio parte en 0,02 UF/m² — cerca de un séptimo del valor. A igual presupuesto, consigues 6 a 7 veces más superficie.",
    },
    {
      t: "table",
      head: ["Superficie", "Terreno de acopio (0,02 UF/m²)", "Bodega techada (0,13 UF/m²)"],
      rows: [
        ["2.000 m²", "≈ 40 UF/mes", "≈ 260 UF/mes"],
        ["5.000 m²", "≈ 100 UF/mes", "≈ 650 UF/mes"],
        ["10.000 m²", "≈ 200 UF/mes", "≈ 1.300 UF/mes"],
        ["40.000 m²", "≈ 800 UF/mes", "—"],
      ],
    },
    {
      t: "note",
      x: "Valores referenciales de nuestro proyecto Bosque Catemito; el canon final depende de superficie, plazo y habilitación requerida. La comparación no es 'cuál es más barato' sino 'qué necesita realmente tu carga': muchas operaciones combinan una bodega techada chica con un patio de acopio grande.",
    },
    { t: "h2", x: "Los 6 puntos que hay que revisar antes de arrendar" },
    {
      t: "list",
      items: [
        "Nivelación y compactado — un terreno sin preparar se convierte en barrial en invierno y las grúas se entierran. Exige superficie aplanada y compactada, y pregunta qué mantención tiene.",
        "Drenaje — ¿dónde va el agua cuando llueve? Un patio que se inunda inutiliza la carga que está a nivel de piso.",
        "Seguridad del recinto — cerco perimetral, CCTV, control de acceso y guardias. Un sitio eriazo barato sin seguridad termina costando más en pérdidas y seguros.",
        "Acceso y circulación para camiones — el camión (y la grúa u horquilla) deben entrar, circular y operar sin maniobras imposibles. Recorre el acceso pensando en tu vehículo más grande.",
        "Uso de suelo y permisos — verifica que la comuna y el rol del terreno permitan tu actividad, especialmente para acopio de áridos, residuos o sustancias con normativa especial.",
        "Módulos y plazo — ¿puedes partir con 2.000 m² y crecer? ¿El módulo es exclusivo o compartido? La flexibilidad vale tanto como el precio.",
      ],
    },
    { t: "h2", x: "Nuestro terreno de acopio en Bosque Catemito" },
    {
      t: "p",
      x: "En Bosque Catemito (Camino Catemito 1990, San Bernardo) tenemos terreno nivelado y compactado para acopio a cielo abierto en superficies de 2.000 a 40.000 m², desde 0,02 UF/m² al mes, con posibilidad de módulos exclusivos. Está dentro del mismo recinto que nuestras bodegas: cerco perimetral, CCTV, control de acceso y circulación para camiones — y a minutos de la Ruta 5 Sur. Si tu operación mezcla carga techada y a la intemperie, puedes combinar bodega y patio en un solo lugar, con un solo contrato y trato directo.",
    },
    {
      t: "cta",
      x: "Cuéntanos qué necesitas acopiar y cuántos m², y te cotizamos hoy mismo — respuesta al instante por WhatsApp.",
      wa: "Hola, quiero información sobre el arriendo de terreno para acopio en Bosque Catemito",
    },
  ],
});

GUIAS.push({
  slug: "bodega-industrial-vs-self-storage",
    proyectos: ["alto-las-acacias", "acacias-seis", "inversiones-duramet"],
  eyebrow: "Comparativa",
  title: "Bodega industrial vs. mini-bodega (self-storage): ¿cuál necesitas?",
  metaTitle: "Bodega Industrial vs. Self-Storage",
  metaDescription:
    "¿Bodega industrial o mini-bodega self-storage? Diferencias en tamaño, acceso para camiones, uso permitido y precio — para elegir el espacio correcto para tu empresa en San Bernardo.",
  excerpt:
    "Se buscan casi con las mismas palabras, pero resuelven problemas distintos. Tamaño, acceso, uso permitido y precio: las diferencias que importan antes de cotizar.",
  date: "2026-08-27",
  readMin: 5,
  related: ["mercado-bodegas-santiago-octubre-2026", "precio-arriendo-bodega-san-bernardo", "cuantos-metros-cuadrados-necesita-tu-bodega"],
  faq: [
    {
      q: "¿Puedo guardar la mercadería de mi empresa en un self-storage?",
      a: "Para volúmenes chicos y ocasionales, sí. Pero un self-storage no está pensado para operar: los boxes van de 1 a unos 30 m², no tienen acceso para camiones ni horario de carga industrial, y los contratos suelen prohibir actividad comercial dentro del box. Si recibes o despachas mercadería con regularidad, necesitas una bodega industrial.",
    },
    {
      q: "¿Cuál es la diferencia de precio entre una bodega industrial y un self-storage?",
      a: "El self-storage cobra caro por m² porque vende conveniencia y formato chico — un box de 10 m² puede costar, por metro, varias veces más que una bodega. La bodega industrial se arrienda por superficie completa, desde 0,13 UF/m² en nuestros proyectos: sale mucho más conveniente por metro cuadrado en cuanto tu volumen crece.",
    },
    {
      q: "¿Los self-storage tienen acceso para camiones?",
      a: "En general no están diseñados para eso: pasillos angostos, ascensores o accesos pensados para autos y camionetas, no para un camión operando con carga y descarga regular. Una bodega industrial sí tiene acceso y circulación pensados para camiones desde el diseño.",
    },
    {
      q: "¿Desde qué tamaño conviene pasar de self-storage a bodega industrial?",
      a: "No es solo tamaño, es frecuencia de uso: si ya estás arrendando 2 o 3 boxes, o necesitas recibir proveedores y despachar pedidos de forma regular, ya te conviene una bodega — aunque el metraje total sea similar al de varios boxes juntos. Nuestro proyecto más chico parte en 180 m², pensado justamente para ese salto.",
    },
  ],
  blocks: [
    {
      t: "p",
      x: "\"Arriendo de bodega\" y \"self-storage\" se buscan casi con las mismas palabras, y Google a veces los mezcla en los mismos resultados. Pero resuelven problemas distintos: uno es para guardar cosas, el otro es para operar un negocio. Confundirlos sale caro — ya sea porque pagas de más por m² en un self-storage, o porque arriendas una bodega industrial para guardar cuatro cajas.",
    },
    { t: "h2", x: "Qué es un self-storage (mini-bodega)" },
    {
      t: "p",
      x: "Un self-storage es un box individual dentro de un edificio de bodegaje personal, típicamente de 1 a 30 m², con acceso propio (a veces con clave o app) y horario acotado. Está pensado para almacenar objetos personales, archivo de oficina, inventario chico de e-commerce o mudanzas temporales — no para operar una empresa desde ahí. No tiene acceso para camiones, energía trifásica ni radier industrial, y los reglamentos internos suelen prohibir actividad comercial dentro del box.",
    },
    { t: "h2", x: "Qué es una bodega industrial" },
    {
      t: "p",
      x: "Una bodega industrial es una nave completa — desde 180 m² en nuestros proyectos — con radier industrial alisado, energía trifásica, altura útil y acceso directo para camiones. Está construida para que una empresa opere de verdad: recibir y despachar mercadería, almacenar inventario a escala, hacer manufactura liviana o distribución. Se arrienda directo con el propietario, por la nave completa, no por box.",
    },
    { t: "h2", x: "Las diferencias, lado a lado" },
    {
      t: "table",
      head: ["", "Self-storage (mini-bodega)", "Bodega industrial"],
      rows: [
        ["Superficie típica", "1 – 30 m²", "180 m² en adelante"],
        ["Acceso", "Personas, sin camiones", "Camiones y maquinaria"],
        ["Uso permitido", "Guardar objetos, sin operar", "Operación completa de la empresa"],
        ["Energía y radier", "No incluidos", "Trifásica + radier industrial"],
        ["Precio de referencia", "Alto por m², bajo en total", "Desde 0,13 UF/m² al mes"],
        ["Perfil típico", "Personas y microemprendimientos", "Pymes en crecimiento y empresas logísticas"],
      ],
    },
    {
      t: "note",
      x: "No es que uno sea \"mejor\" que el otro — resuelven necesidades distintas. La pregunta correcta no es cuál es más barato, sino: ¿estoy guardando cosas, u operando un negocio?",
    },
    { t: "h2", x: "Cuándo conviene cada uno" },
    {
      t: "list",
      items: [
        "Self-storage: guardar objetos personales, archivo, temporadas de mudanza, o inventario muy chico de un emprendimiento que recién parte.",
        "Bodega industrial: recibir y despachar mercadería con regularidad, necesitar acceso para camiones, almacenar a escala, o hacer manufactura liviana y distribución.",
        "Señal de que ya es hora de cambiar: estás arrendando más de un box, o cualquier proveedor o cliente necesita llegar en camión a buscar o dejar carga.",
      ],
    },
    { t: "h2", x: "Nuestras bodegas industriales en San Bernardo" },
    {
      t: "p",
      x: "En Portal de Bodegas arrendamos bodegas industriales en cinco proyectos en San Bernardo, desde 180 m² hasta 14.000 m² y ampliables hasta 30.000 m² construidos a medida. Todas con radier industrial alisado, energía trifásica, seguridad 24/7 y acceso directo para camiones — trato directo con el propietario, sin comisión de corretaje.",
    },
    {
      t: "cta",
      x: "¿Tu operación ya necesita más que un box? Cuéntanos qué necesitas y te cotizamos hoy mismo.",
      wa: "Hola, quiero cotizar una bodega industrial (vengo de la guía de self-storage vs. bodega)",
    },
  ],
});

GUIAS.push({
  slug: "construccion-a-medida-built-to-suit",
    proyectos: ["bosque-catemito", "el-barrancon", "inversiones-duramet"],
  eyebrow: "Built-to-suit",
  title: "Construcción a medida (built-to-suit): cómo funciona en San Bernardo",
  metaTitle: "Construcción a Medida (Built-to-Suit)",
  metaDescription:
    "¿Qué es el built-to-suit y cómo funciona? Diseña tu bodega industrial a medida en San Bernardo, ampliable hasta 30.000 m² en Bosque Catemito. Proceso y qué definir antes de partir.",
  excerpt:
    "Cuando ninguna bodega estándar te queda bien, se construye una que sí. Qué es el built-to-suit, cómo funciona el proceso y qué necesitas tener claro antes de partir.",
  date: "2026-09-02",
  readMin: 6,
  related: ["mercado-bodegas-santiago-septiembre-2026", "cuantos-metros-cuadrados-necesita-tu-bodega", "terreno-de-acopio-en-arriendo"],
  faq: [
    {
      q: "¿Qué es una bodega built-to-suit?",
      a: "Es una nave industrial diseñada y construida específicamente para tu operación, en vez de arrendar un espacio estándar y adaptarte tú a él. Se define la superficie, la altura útil, los accesos, las oficinas interiores y la distribución según cómo trabajas — no según lo que ya existe construido.",
    },
    {
      q: "¿Cuánto tiempo toma construir una bodega a medida?",
      a: "Depende del tamaño y la complejidad del proyecto — varía de semanas a varios meses. Lo primero es levantar contigo los requerimientos exactos (superficie, plazos, presupuesto) para poder darte un cronograma real, no una cifra genérica.",
    },
    {
      q: "¿Cuál es la superficie máxima que se puede construir?",
      a: "En Bosque Catemito, nuestro proyecto con más terreno disponible, se puede construir hasta 30.000 m² a medida. Para proyectos de esa escala, el built-to-suit deja de ser una opción y pasa a ser prácticamente la única forma de conseguir ese metraje en un solo recinto.",
    },
    {
      q: "¿Qué debo definir antes de empezar un proyecto built-to-suit?",
      a: "Como mínimo: superficie total y posibilidad de crecer por etapas, altura útil que necesita tu operación (racks, maquinaria, grúas), número y tipo de accesos para camiones, si necesitas oficinas u otros espacios interiores, y tu horizonte de plazo del contrato. Con eso ya se puede armar una propuesta concreta.",
    },
  ],
  blocks: [
    {
      t: "p",
      x: "Hay operaciones que no caben en una bodega estándar — porque necesitan más altura de la que ofrece el mercado, una combinación específica de oficinas y nave, accesos para un tipo de camión particular, o simplemente más metros de los que hay disponibles hoy en arriendo. Para esos casos existe el built-to-suit: construir la bodega a la medida exacta de la operación, en vez de forzar la operación a caber en un espacio que no fue pensado para ella.",
    },
    { t: "h2", x: "Qué es el built-to-suit" },
    {
      t: "p",
      x: "Built-to-suit (\"construido a medida\") es un modelo donde el propietario del terreno construye la nave industrial según las especificaciones del arrendatario, antes de que el contrato empiece a operar. La empresa define qué necesita — superficie, altura, accesos, oficinas, energía — y el proyecto se construye en función de eso, no al revés. Es distinto de arrendar una bodega ya construida y adaptarla con obras menores: acá el diseño parte desde cero pensando en tu operación.",
    },
    { t: "h2", x: "Cuándo conviene built-to-suit en vez de una bodega estándar" },
    {
      t: "list",
      items: [
        "Necesitas más superficie de la que hay disponible en arriendo hoy en la zona — proyectos grandes o centros de distribución de gran escala.",
        "Tu operación requiere una altura útil, un tipo de piso o una configuración de accesos que las bodegas estándar no ofrecen.",
        "Quieres crecer por etapas dentro de un mismo terreno, sin tener que mudarte cada vez que tu operación aumenta de tamaño.",
        "Necesitas una combinación específica de nave y oficinas, o instalaciones especiales según tu rubro.",
        "Tu horizonte de contrato es largo (varios años), lo que justifica invertir tiempo en un diseño a medida en vez de adaptarte a lo que ya existe.",
      ],
    },
    { t: "h2", x: "Cómo funciona el proceso, en términos generales" },
    {
      t: "list",
      items: [
        "Levantamiento de requerimientos — superficie, altura útil, accesos para camiones, oficinas, energía y cualquier instalación especial de tu operación.",
        "Propuesta de diseño y plazo — con esos requerimientos, se define la solución concreta: superficie final, distribución y un cronograma real de construcción.",
        "Definición de condiciones comerciales — canon de arriendo, plazo del contrato y condiciones de entrega, acordes al tamaño de la inversión que se está construyendo.",
        "Construcción — la nave se construye según lo acordado, con seguimiento del avance.",
        "Entrega e inicio de operación — recibes la bodega lista para operar, construida específicamente para tu forma de trabajar.",
      ],
    },
    { t: "h2", x: "Nuestra capacidad en Bosque Catemito" },
    {
      t: "p",
      x: "Bosque Catemito, en Camino Catemito 1990, San Bernardo, es nuestro proyecto con más terreno disponible: hoy tiene bodegas desde 360 m² combinables en módulos hasta 14.000 m², y el terreno permite construir hasta 30.000 m² a medida. Además cuenta con espacio para acopio a cielo abierto dentro del mismo recinto, por si tu operación combina superficie techada y descubierta. Está a minutos de la Ruta 5 Sur, con seguridad 24/7 y trato directo con el propietario, sin comisión de corretaje.",
    },
    {
      t: "note",
      x: "El built-to-suit no reemplaza a nuestros proyectos ya construidos — si tu necesidad cabe en una bodega estándar disponible hoy, esa sigue siendo la opción más rápida. El built-to-suit tiene sentido cuando el metraje, la altura o la configuración que necesitas simplemente no existen todavía.",
    },
    {
      t: "cta",
      x: "Cuéntanos qué necesita tu operación — superficie, altura, plazos — y vemos si conviene un proyecto a medida o si ya tenemos algo disponible que te sirve.",
      wa: "Hola, quiero información sobre construcción a medida (built-to-suit) en Bosque Catemito",
    },
  ],
});

GUIAS.push({
  slug: "mercado-bodegas-santiago-septiembre-2026",
    proyectos: ["inversiones-duramet", "acacias-seis", "alto-las-acacias"],
  eyebrow: "Informe de mercado",
  title: "Mercado de bodegas en Santiago — Septiembre 2026: vacancia, precios y tendencias",
  metaTitle: "Mercado de Bodegas en Santiago — Septiembre 2026",
  metaTitleSinMarca: true,
  metaDescription:
    "Vacancia en 3,83% (0,29% en clase A), precios en 0,148 UF/m²/mes y 61,5% de la construcción prearrendada: el mercado de bodegas en Santiago, con fuentes.",
  excerpt:
    "La vacancia toca mínimos históricos en clase A, los precios se mantienen estables y el mercado gira hacia contratos prearrendados en vez de construcción especulativa. Las cifras, con fuentes.",
  date: "2026-09-25",
  readMin: 6,
  related: ["mercado-bodegas-santiago-balance-2026", "mercado-bodegas-santiago-octubre-2026", "mercado-bodegas-santiago-agosto-2026", "construccion-a-medida-built-to-suit"],
  faq: [
    {
      q: "¿Cuál es la vacancia de bodegas en Santiago en septiembre de 2026?",
      a: "Según el reporte del segundo trimestre 2026 (abril-junio) de Cushman & Wakefield, el más reciente disponible a septiembre, la vacancia total del mercado de bodegas de Santiago bajó a 3,83%, con la clase A operando en un mínimo histórico de solo 0,29%. Es una caída sostenida desde el peak cercano al 7% de 2025.",
    },
    {
      q: "¿Cuánto cuesta arrendar una bodega en Santiago en septiembre de 2026?",
      a: "El precio promedio pedido se mantiene en 0,148 UF/m² al mes, con 0,154 UF/m² en proyectos clase A y 0,148 UF/m² en clase B, según Cushman & Wakefield. En nuestros proyectos de San Bernardo el valor parte en 0,13 UF/m² con la bodega equipada.",
    },
    {
      q: "¿Es buen momento para arrendar una bodega?",
      a: "Con la clase A prácticamente sin disponibilidad (0,29% de vacancia), las superficies de mejor estándar se están arrendando casi al instante. Si tu operación necesita espacio pronto, cotizar con anticipación dejó de ser una recomendación genérica y pasó a ser necesario.",
    },
    {
      q: "¿Qué zona de Santiago conviene para una operación logística?",
      a: "Según Cushman & Wakefield, los submercados más buscados para clase A son el poniente/noroeste y el sur de Santiago — este último, además, es el preferido por el retail para abastecer la Región Metropolitana. San Bernardo mantiene su ventaja de conectividad con Ruta 5 Sur y Acceso Sur con valores más competitivos que los polos del norte.",
    },
    {
      q: "¿Qué es el aumento del built-to-suit en el mercado de bodegas?",
      a: "Es el cambio de estrategia que muestra el informe de septiembre: de los 681.932 m² en construcción en la Región Metropolitana, un 61,5% (419.632 m²) ya tiene contrato de arriendo firmado antes de terminarse. Los desarrolladores están priorizando construir a medida de un arrendatario confirmado en vez de construir de forma especulativa. Es exactamente el modelo que ofrecemos en Bosque Catemito.",
    },
  ],
  blocks: [
    {
      t: "p",
      x: "En Portal de Bodegas seguimos la evolución del mercado industrial de la Región Metropolitana para que empresas y propietarios decidan con información, no con intuición. Esta es la actualización de nuestro informe de mercado a septiembre de 2026, a partir del reporte del segundo trimestre de Cushman & Wakefield —el más reciente publicado, ya que el tercer trimestre cierra recién a fines de septiembre— y de la prensa especializada del rubro.",
    },
    { t: "h2", x: "La vacancia toca mínimos históricos en clase A" },
    {
      t: "p",
      x: "La tendencia que veníamos reportando se profundizó: la vacancia total del mercado bajó a 3,83% en el segundo trimestre de 2026, y el segmento clase A —el más demandado— quedó en apenas 0,29%, un nivel que en la práctica significa que no hay superficie de primer nivel disponible para arrendar de inmediato.",
    },
    {
      t: "table",
      head: ["Período", "Vacancia", "Fuente"],
      rows: [
        ["1er semestre 2025 (peak)", "≈ 6,9%", "Estudios de mercado 2025"],
        ["Cierre 2025", "5,15% – 6,37%", "CBRE / Colliers (universos distintos)"],
        ["1er semestre 2026", "4,2% – 5,2%", "Cushman & Wakefield / CBRE"],
        ["2º trimestre 2026", "3,83% (0,29% clase A)", "Cushman & Wakefield"],
      ],
    },
    {
      t: "note",
      x: "¿Por qué los rangos en los períodos anteriores? Cada consultora mide un universo distinto de propiedades (solo centros clase A/B, con o sin condominios menores), por eso sus cifras difieren entre sí. La tendencia, en todas, es la misma: la vacancia sigue bajando trimestre a trimestre.",
    },
    { t: "h2", x: "Precios: estables en el promedio, con la clase A defendiendo su valor" },
    {
      t: "p",
      x: "El precio promedio pedido en Santiago se mantiene en 0,148 UF/m² al mes según el Marketbeat del segundo trimestre 2026 de Cushman & Wakefield —un leve aumento respecto a las 0,147 UF/m² del primer trimestre—. La diferencia por calidad, eso sí, sigue firme.",
    },
    {
      t: "list",
      items: [
        "Bodegas clase B — en torno a 0,148 UF/m² pedido, muy cerca del promedio de mercado.",
        "Promedio de mercado — 0,148 UF/m²/mes pedido.",
        "Proyectos clase A — 0,154 UF/m²/mes, sostenidos por una disponibilidad casi nula.",
      ],
    },
    {
      t: "p",
      x: "Con una vacancia de clase A tan ajustada, cabría esperar presión al alza en los precios de ese segmento — algo que todavía no se refleja con fuerza en el promedio pedido, pero que vale la pena monitorear en los próximos reportes.",
    },
    { t: "h2", x: "El giro hacia el built-to-suit: menos especulación, más contratos firmados" },
    {
      t: "p",
      x: "El dato más relevante del trimestre no es de precio ni de vacancia, sino de estrategia: de los 681.932 m² en construcción en la Región Metropolitana, un 61,5% (419.632 m²) ya tiene contrato de arriendo firmado antes de estar terminado. El equipo de Market Research de Cushman & Wakefield —liderado por Rosario Meneses— atribuye esto a que la menor velocidad de absorción está llevando a los inversionistas a priorizar proyectos respaldados por demanda concreta, reduciendo su exposición a desarrollos especulativos.",
    },
    {
      t: "note",
      x: "Es, en la práctica, el modelo built-to-suit funcionando a escala de mercado: se construye para un arrendatario confirmado, no para ver quién llega. Profundizamos en cómo funciona este modelo —y en nuestra propia capacidad de hacerlo en Bosque Catemito— en nuestra guía de construcción a medida.",
    },
    { t: "h2", x: "El sur y el poniente concentran la demanda de clase A" },
    {
      t: "p",
      x: "Según Cushman & Wakefield, los submercados más buscados para bodegas clase A son el poniente/noroeste y el sur de Santiago. El sector sur, además, es el elegido por el segmento retail para abastecer la Región Metropolitana — una demanda que se suma a la industrial y logística que ya lo caracterizaba. San Bernardo sigue siendo un punto estratégico para operar hacia el sur o conectar con Ruta 5 Sur y Acceso Sur, con valores más competitivos que los polos del norte y la misma conectividad.",
    },
    { t: "h2", x: "Qué significa esto si estás buscando bodega" },
    {
      t: "list",
      items: [
        "Clase A casi sin disponibilidad. Si tu operación necesita estándar premium, cotiza ahora — la vacancia de 0,29% deja muy poco margen de espera.",
        "Los precios todavía no reflejan la presión de vacancia. Es un buen momento para cerrar plazos largos antes de que eso cambie.",
        "El built-to-suit ya no es una alternativa marginal. Si tu metraje o tu plazo lo justifican, construir a medida con contrato firmado de antemano es hoy la estrategia dominante del mercado, no la excepción.",
        "El sur combina demanda y valor. Sigue siendo uno de los submercados más buscados y, a la vez, más competitivo por m² que el norte.",
      ],
    },
    { t: "h2", x: "¿Y nuestros valores?" },
    {
      t: "p",
      x: "En Portal de Bodegas publicamos los precios — algo que en este mercado sigue siendo la excepción. Nuestras bodegas en San Bernardo parten en 0,13 UF/m² al mes, bajo el promedio pedido de mercado, con la bodega equipada y lista para operar y trato directo con el propietario, sin comisión de corretaje. Y si tu operación necesita algo que no existe hoy en el mercado —más metraje, más altura, una configuración distinta— en Bosque Catemito construimos a medida, con capacidad para hasta 30.000 m².",
    },
    {
      t: "note",
      x: "Fuentes: Cushman & Wakefield (Marketbeat Industrial Q2 2026, el más reciente disponible a septiembre) y prensa especializada del rubro. Elaboración: Portal de Bodegas, septiembre 2026. Actualizamos este informe periódicamente con cada nueva entrega de las consultoras.",
    },
    {
      t: "cta",
      x: "¿Buscas bodega en un mercado cada vez más ajustado? Cuéntanos superficie y uso, y te cotizamos hoy mismo.",
      wa: "Hola, quiero cotizar una bodega en San Bernardo",
    },
  ],
});

GUIAS.push({
  slug: "bodega-para-ecommerce-san-bernardo",
    proyectos: ["inversiones-duramet", "alto-las-acacias", "acacias-seis"],
  eyebrow: "E-commerce",
  title: "Bodega para e-commerce en San Bernardo: picking, despacho y última milla",
  metaTitle: "Bodega para E-commerce en San Bernardo",
  metaDescription:
    "Bodega para e-commerce en San Bernardo: picking, despacho, tamaño según tu volumen y flexibilidad en temporada alta. Trato directo, sin comisión.",
  excerpt:
    "Guardar mercadería no es lo mismo que operar un e-commerce. Las zonas, el tamaño y la flexibilidad que necesita tu operación de picking y despacho.",
  date: "2026-10-06",
  readMin: 6,
  related: [
    "cuantos-metros-cuadrados-necesita-tu-bodega",
    "bodegas-san-bernardo-hub-logistico",
    "bodega-industrial-vs-self-storage",
  ],
  faq: [
    {
      q: "¿Qué tamaño de bodega necesito para partir con e-commerce?",
      a: "Depende del volumen de pedidos, pero el perfil típico de un e-commerce en crecimiento parte entre 100 y 200 m² (30 a 60 posiciones de pallet). Nuestro proyecto más chico parte en 180 m² — justo el salto que necesita una operación que ya dejó atrás el self-storage.",
    },
    {
      q: "¿Necesito oficina dentro de la bodega?",
      a: "Si gestionas pedidos, atención al cliente o devoluciones desde el mismo lugar, conviene reservar un espacio administrativo — en general 5 a 10% de la superficie. No es obligatorio: muchas operaciones de e-commerce funcionan con la bodega 100% operativa y la gestión en remoto.",
    },
    {
      q: "¿Qué pasa si mi operación crece en temporada alta (CyberDay, Navidad)?",
      a: "Es la pregunta correcta antes de firmar, no después del primer peak. En Bosque Catemito las superficies son ampliables en el mismo recinto, así que puedes partir acotado y crecer sin cambiar de dirección cuando el volumen lo pida.",
    },
    {
      q: "¿Cuándo conviene pasar de un self-storage a una bodega para e-commerce?",
      a: "Cuando ya despachas pedidos con regularidad, necesitas que un furgón o camión cargue seguido, o estás arrendando más de un box para separar inventario de zona de embalaje. Ojo además: muchos self-storage prohíben expresamente actividad comercial dentro del box — letra chica que conviene revisar antes de que tu operación dependa de ahí.",
    },
  ],
  blocks: [
    {
      t: "p",
      x: "El comercio electrónico en Chile sigue creciendo — y cada pedido que se vende online termina, en algún momento, en un lugar físico donde alguien lo saca de una estantería, lo embala y lo despacha. Ese lugar no es un detalle operativo menor: es, muchas veces, el cuello de botella que define si una operación de e-commerce escala bien o mal. Esta guía es para quien ya superó la etapa del clóset o el self-storage y necesita una bodega pensada para el flujo real de picking y despacho.",
    },
    { t: "h2", x: "Por qué una bodega de e-commerce no es solo \"guardar cosas\"" },
    {
      t: "p",
      x: "Una bodega tradicional de almacenaje recibe mercadería y la mueve poco. Una bodega de e-commerce es lo contrario: entra inventario, pero sobre todo sale — en unidades sueltas, pedido por pedido, todos los días. Eso cambia lo que necesitas del espacio: no solo metros para guardar, sino un flujo ordenado de recepción, almacenaje, picking, embalaje y despacho que no se transforme en caos cuando el volumen sube.",
    },
    { t: "h2", x: "Las zonas que necesita tu operación" },
    {
      t: "list",
      items: [
        "Recepción — donde llega la mercadería de tus proveedores y se registra antes de guardarla.",
        "Almacenaje y picking — racks o estanterías organizadas para que armar un pedido no signifique recorrer toda la bodega.",
        "Packing — mesa de embalaje, insumos (cajas, cinta, etiquetas) y espacio para preparar varios pedidos a la vez.",
        "Despacho — zona de salida con acceso directo para furgones o camiones de última milla, separada del flujo de entrada si el volumen lo justifica.",
        "Devoluciones — un espacio aparte para lo que vuelve, así no se mezcla con el inventario que sí está listo para vender.",
      ],
    },
    { t: "h2", x: "Tamaño: un punto de partida, no una camisa de fuerza" },
    {
      t: "p",
      x: "Como referencia, 30 a 60 posiciones de pallet a piso — el perfil típico de un e-commerce en crecimiento — ocupan entre 100 y 200 m² considerando pasillos y zonas de trabajo (el cálculo completo, con más perfiles y ejemplos, está en nuestra guía de cuántos m² necesita tu bodega). Lo importante acá no es llegar al número exacto el primer día, sino no quedarte corto en seis meses.",
    },
    { t: "h2", x: "Temporada alta: por qué la flexibilidad pesa más que el precio" },
    {
      t: "p",
      x: "El comercio electrónico chileno es estacional de verdad: CyberDay, Black Friday y Navidad pueden multiplicar el volumen de despacho varias veces en pocas semanas. Dimensionar la bodega solo para el día a día deja a la operación corriendo detrás del inventario justo cuando más vende. Por eso, para una operación de e-commerce, la posibilidad de ampliar superficie sin mudarse de dirección vale más que ahorrarse unas UF por m² en una bodega que se queda chica en el primer peak.",
    },
    { t: "h2", x: "San Bernardo y la última milla" },
    {
      t: "p",
      x: "Para despachar rápido dentro de Santiago, la ubicación importa tanto como el layout interno. San Bernardo conecta directo con Américo Vespucio para distribución urbana y con Ruta 5 Sur para envíos fuera de la Región Metropolitana — la ecuación de conectividad completa está en nuestra guía del hub logístico del sur de Santiago.",
    },
    {
      t: "note",
      x: "El comercio electrónico en Chile sigue en expansión, según estimaciones de ventas online citadas por la Cámara de Comercio de Santiago y recogidas en prensa especializada del rubro — un contexto de mercado, no una proyección propia de Portal de Bodegas.",
    },
    {
      t: "cta",
      x: "¿Tu e-commerce ya necesita más que un box? Cuéntanos tu volumen de pedidos y te ayudamos a dimensionar la bodega, sin costo.",
      wa: "Hola, quiero cotizar una bodega para mi operación de e-commerce",
    },
  ],
});

GUIAS.push({
  slug: "mercado-bodegas-santiago-octubre-2026",
    proyectos: ["acacias-seis", "bosque-catemito", "alto-las-acacias"],
  eyebrow: "Informe de mercado",
  title: "Mercado de bodegas en Santiago — Octubre 2026: dos mercados en direcciones opuestas",
  metaTitle: "Mercado de Bodegas en Santiago — Octubre 2026",
  metaTitleSinMarca: true,
  metaDescription:
    "Vacancia industrial en 3,59% (1,21% clase A) y minibodegas en 31,7% a 0,356 UF/m². El mercado de bodegas en Santiago en octubre, con fuentes.",
  excerpt:
    "La bodega industrial escasea y la minibodega sobra. Dos mercados que comparten la palabra \"bodega\", van en direcciones opuestas — y se llevan más del doble de diferencia por m².",
  date: "2026-10-27",
  readMin: 8,
  related: ["mercado-bodegas-santiago-balance-2026", "mercado-bodegas-santiago-septiembre-2026", "bodega-industrial-vs-self-storage", "checklist-arrendar-bodega-industrial", "construccion-a-medida-built-to-suit"],
  faq: [
    {
      q: "¿Cuál es la vacancia de bodegas en Santiago en octubre de 2026?",
      a: "La medición más reciente corresponde al primer semestre de 2026: según NAI Sarrà, la vacancia general de los centros de bodegaje de la Región Metropolitana bajó de 3,69% a 3,59%, con la clase A en 1,21% y la clase B en 5,95%. Cushman & Wakefield, que mide un universo distinto, había reportado 3,83% al cierre del segundo trimestre. Todas las mediciones coinciden en lo mismo: la vacancia sigue cediendo y la clase A es donde más escasea el espacio.",
    },
    {
      q: "¿Es más barata una minibodega que una bodega industrial?",
      a: "Por metro cuadrado, no: es bastante más cara. Según el reporte de minibodegas de Colliers difundido a comienzos de octubre de 2026, el arriendo promedio de minibodega en la Región Metropolitana es de 0,356 UF/m² al mes, frente a un promedio pedido de bodega industrial en torno a 0,148 UF/m² según Cushman & Wakefield. Hay que comparar con cuidado: el precio de minibodega suele venir con gastos comunes y seguridad incluidos, mientras que el valor industrial es precio pedido y normalmente deja los gastos comunes y los consumos aparte. Aun ajustando por eso, la diferencia por m² sigue siendo de más del doble — que es lo esperable: los metros chicos siempre se pagan más caros por unidad que los metros a granel.",
    },
    {
      q: "¿Con cuánta anticipación hay que buscar bodega en Santiago?",
      a: "Con más que antes. El 61,5% de la superficie en construcción en la Región Metropolitana ya tiene contrato firmado antes de terminarse, y CBRE estima que conseguir terreno, obtener permisos y construir toma entre cuatro y cinco años. La prensa del rubro recoge recomendaciones de planificar una operación nueva con 18 a 24 meses de anticipación. Si tu plazo es más corto que eso, hay que buscar superficie ya construida y disponible.",
    },
    {
      q: "¿Cuánto cuesta arrendar una bodega en Santiago en octubre de 2026?",
      a: "El promedio de mercado se ha mantenido en torno a 0,148 UF/m² al mes durante 2026, con la clase A algo por encima y sostenida por una disponibilidad casi nula. En nuestros proyectos de San Bernardo el valor parte en 0,13 UF/m² con la bodega equipada y lista para operar.",
    },
  ],
  blocks: [
    {
      t: "p",
      x: "En Portal de Bodegas seguimos la evolución del mercado industrial de la Región Metropolitana para que empresas y propietarios decidan con información y no con intuición. Esta es la actualización a octubre de 2026. Y el dato más interesante del mes no está en la bodega industrial: está en el contraste con el mercado de minibodegas, que acaba de publicar cifras y va justo en la dirección contraria.",
    },
    { t: "h2", x: "La bodega industrial: la vacancia sigue cediendo" },
    {
      t: "p",
      x: "Según el reporte de NAI Sarrà correspondiente al primer semestre de 2026, la vacancia general de los centros de bodegaje de la Región Metropolitana bajó de 3,69% a 3,59%. La brecha por calidad es lo que más dice: la clase A quedó en 1,21% y la clase B en 5,95% — casi cinco veces más vacancia en el segmento de menor estándar, pese a tener arriendos más bajos.",
    },
    {
      t: "table",
      head: ["Medición", "Vacancia general", "Clase A"],
      rows: [
        ["NAI Sarrà — 1er semestre 2026", "3,59%", "1,21%"],
        ["Cushman & Wakefield — 2º trimestre 2026", "3,83%", "0,29%"],
        ["CBRE — cierre 2025", "5,15%", "—"],
      ],
    },
    {
      t: "note",
      x: "¿Por qué las cifras no calzan entre consultoras? Cada una mide un universo distinto de propiedades: algunas consideran solo centros de bodegaje clase A y B sobre cierta superficie, otras incluyen condominios menores, y los cortes de período no coinciden. No sirve comparar un número con otro, pero sí comparar la tendencia — y en las tres la vacancia viene bajando.",
    },
    {
      t: "note",
      x: "Una advertencia para quien viene siguiendo este informe: el mes pasado publicamos una vacancia de clase A de 0,29% y este mes aparece 1,21%. La clase A no se cuadruplicó. Son dos mediciones distintas —0,29% es de Cushman & Wakefield al cierre del segundo trimestre, 1,21% es de NAI Sarrà al cierre del primer semestre— y cada una parte de un universo de propiedades distinto. Las dos dicen lo mismo en lo que importa: en clase A prácticamente no queda espacio disponible.",
    },
    {
      t: "p",
      x: "La lectura práctica es la misma que veníamos reportando: no es que no haya bodegas, es que no hay bodegas buenas disponibles. Quien busca estándar alto compite por un stock mínimo; quien transa en calidad todavía encuentra opciones.",
    },
    { t: "h2", x: "Un paréntesis necesario: ¿qué es clase A y qué es clase B?" },
    {
      t: "p",
      x: "Los informes de mercado hablan todo el tiempo de clase A y clase B, y casi nunca explican qué significa. Lo primero, que es lo que nadie dice: clase A es el estándar alto y clase B es todo lo demás. Las dos son bodega industrial — es una clasificación por estándar dentro del mismo mercado, no dos mercados distintos. La minibodega, que comparamos más abajo, no entra en esta clasificación: es otro mercado, con otros operadores y otro reporte. Y no hay clase C: lo que no califica simplemente queda fuera del universo que miden las consultoras.",
    },
    {
      t: "p",
      x: "Lo segundo: no es una norma oficial ni una certificación. Es una convención de mercado que usan las consultoras para clasificar centros de bodegaje, y cada una la pondera a su manera. Estos son los criterios que pesan.",
    },
    {
      t: "table",
      head: ["Criterio", "Clase A", "Clase B"],
      rows: [
        ["Altura libre", "En torno a 10 a 12 m al hombro", "Bastante menor"],
        ["Andenes de carga", "Muelles elevados con niveladores hidráulicos", "Pocos o ninguno"],
        ["Protección contra incendios", "Redes húmeda y seca, con rociadores o factibilidad de instalarlos", "Estándar menor"],
        ["Radier y patio de maniobras", "Resiste grúas y racks; el patio permite girar un camión completo", "Más acotado"],
        ["Certificaciones", "Cada vez más frecuentes, sobre todo de sustentabilidad", "Poco habituales"],
      ],
    },
    {
      t: "note",
      x: "Ojo con leer la tabla como un checklist: la clasificación se pondera, no se aplica con una regla fija. Un centro con menos altura puede seguir siendo clase A si compensa en seguridad, resistencia al fuego o sistema constructivo, y uno antiguo bien reacondicionado también. Por eso dos consultoras pueden clasificar el mismo galpón distinto — y por eso sus cifras de vacancia por clase no son intercambiables.",
    },
    {
      t: "p",
      x: "¿Y nuestras bodegas? Nuestros proyectos en San Bernardo no son centros logísticos clase A de 12 metros al hombro, y no tiene sentido decir lo contrario. Son bodegas y galpones industriales equipados —radier industrial alisado, energía trifásica, seguridad 24/7, patio de maniobras— para operaciones que necesitan infraestructura real sin pagar el premium de un condominio clase A. Qué revisar para saber si una bodega sirve para tu operación está en nuestra checklist técnica.",
    },
    { t: "h2", x: "El contraste del mes: la minibodega va al revés" },
    {
      t: "p",
      x: "A comienzos de octubre se difundió el reporte de minibodegas de Colliers para la Región Metropolitana, y el comportamiento del segmento es casi el espejo del industrial: mientras la bodega industrial se aprieta, la minibodega acumula espacio sin arrendar.",
    },
    {
      t: "list",
      items: [
        "Inventario — 396.035 m² acumulados en la Región Metropolitana.",
        "Vacancia — subió de 28,5% a 31,7%, equivalente a 125.639 m² sin arrendar.",
        "Precio promedio — 0,356 UF/m² al mes.",
        "Nueva oferta — solo dos centros nuevos durante 2026, ambos en la zona oriente.",
        "Distribución — zona centro 44,6%, norte 31,6% y oriente 18,8% del total.",
      ],
    },
    {
      t: "p",
      x: "Puestos uno al lado del otro, los números son difíciles de ignorar: 31,7% de vacancia contra 3,59%, y 0,356 UF/m² contra unas 0,148 UF/m² de promedio industrial.",
    },
    {
      t: "p",
      x: "Antes de sacar conclusiones, hay que comparar con cuidado, porque los dos precios no incluyen lo mismo. El valor de minibodega suele venir con gastos comunes, seguridad y acceso incluidos, y varios operadores no cobran garantía. El valor industrial de 0,148 UF/m² es precio pedido —lo que se publica, no necesariamente lo que se firma— y normalmente deja fuera gastos comunes y consumos. Aun ajustando por eso, la brecha por metro cuadrado sigue siendo de más del doble.",
    },
    {
      t: "p",
      x: "Que así sea no tiene nada de raro, y conviene decirlo en vez de presentarlo como escándalo: los metros chicos siempre se pagan más caros por unidad que los metros a granel, igual que en cualquier otro mercado. Lo que la minibodega vende no es superficie, es conveniencia —plazo corto, sin contrato largo, puerta abierta un sábado—. El punto práctico es que esa conveniencia tiene un costo por m² que crece con el volumen, y que a partir de cierta superficie deja de tener sentido financiero. Dónde está ese límite lo desarrollamos en nuestra comparación entre bodega industrial y self-storage.",
    },
    { t: "h2", x: "Dónde se está absorbiendo la superficie" },
    {
      t: "p",
      x: "En el primer semestre, el submercado de Ruta 5 Norte concentró la mayor absorción de la Región Metropolitana con 44.818 m² — cerca del 73% de toda la superficie absorbida en el período, según NAI Sarrà. Hacia adelante el mapa se reparte: CBRE proyecta el ingreso de unos 388.000 m² durante 2026, concentrados en los submercados norte y sur.",
    },
    {
      t: "p",
      x: "Es un matiz que vale la pena anotar frente a nuestro informe anterior: la absorción del semestre se cargó al norte, mientras que la nueva oferta que viene se reparte entre norte y sur. El eje sur sigue siendo, en las mediciones de Cushman & Wakefield, uno de los submercados más buscados para clase A y el preferido por el retail para abastecer la Región Metropolitana.",
    },
    { t: "h2", x: "El dato que cambia cómo hay que buscar: el tiempo" },
    {
      t: "p",
      x: "Si hay una sola conclusión que sacar del trimestre, no es de precio ni de vacancia: es de plazos. El mercado se está comprometiendo antes de existir.",
    },
    {
      t: "list",
      items: [
        "El 61,5% de la superficie en construcción en la Región Metropolitana ya tiene contrato de arriendo firmado antes de estar terminada (Cushman & Wakefield).",
        "Conseguir terreno, obtener permisos y construir toma entre cuatro y cinco años, según CBRE — la oferta no puede reaccionar rápido aunque la demanda apriete.",
        "La prensa especializada recoge recomendaciones de planificar una operación nueva con 18 a 24 meses de anticipación.",
      ],
    },
    {
      t: "p",
      x: "Para una empresa que necesita espacio, eso cambia el orden de las cosas. Si tu plazo es de años, el camino es el built-to-suit con contrato firmado de antemano. Si tu plazo es de meses, la única vía realista es superficie ya construida y disponible — y ahí la diferencia la hace cotizar temprano, no negociar duro.",
    },
    { t: "h2", x: "Qué significa esto si estás buscando bodega" },
    {
      t: "list",
      items: [
        "La clase A sigue sin holgura. Si necesitas estándar alto, cotiza antes de tener el plazo encima: la vacancia de 1,21% deja poco margen de espera.",
        "Compara el costo por m², no la cuota mensual. Una minibodega se ve barata al mes porque es chica; por metro cuadrado cuesta más del doble que una bodega industrial.",
        "Los precios industriales siguen estables. Es buen momento para cerrar plazos largos antes de que la vacancia ajustada se traslade al canon.",
        "Si tu horizonte es de años, el built-to-suit ya es la estrategia dominante del mercado, no la excepción.",
      ],
    },
    { t: "h2", x: "¿Y nuestros valores?" },
    {
      t: "p",
      x: "En Portal de Bodegas publicamos los precios, algo que en este mercado sigue siendo la excepción. Nuestras bodegas en San Bernardo parten en 0,13 UF/m² al mes, bajo el promedio pedido de mercado, con la bodega equipada y lista para operar y trato directo con el propietario, sin comisión de corretaje. Y si tu operación necesita algo que hoy no existe en el mercado —más metraje, más altura, una configuración distinta— en Bosque Catemito construimos a medida, con capacidad para hasta 30.000 m².",
    },
    {
      t: "note",
      x: "Fuentes, dato por dato. Vacancia industrial 3,59% general, 1,21% clase A y 5,95% clase B, y absorción de 44.818 m² en Ruta 5 Norte: reporte de NAI Sarrà del 1er semestre de 2026. Minibodegas —inventario de 396.035 m², vacancia de 28,5% a 31,7%, 125.639 m² vacantes, 0,356 UF/m² promedio y distribución por zonas—: reporte de Colliers difundido a comienzos de octubre de 2026. Precio pedido industrial de 0,148 UF/m², vacancia de 3,83% y 61,5% de la superficie en construcción prearrendada: Marketbeat Industrial de Cushman & Wakefield, 2º trimestre de 2026. Vacancia de 5,15% a cierre de 2025, proyección de 388.000 m² para 2026 y plazo de cuatro a cinco años para desarrollar: CBRE. Recomendación de planificar con 18 a 24 meses de anticipación: prensa especializada del rubro. Criterios de clase A y clase B: descripciones de CBRE y Cushman & Wakefield recogidas en prensa del rubro y en fichas técnicas de proyectos chilenos.",
    },
    {
      t: "note",
      x: "Cómo leer estas cifras. Accedimos a los reportes a través de su cobertura en prensa especializada, no a los documentos originales de cada consultora. Cada consultora mide un universo distinto de propiedades y con cortes de período distintos, así que las cifras no son comparables una contra otra: lo comparable es la tendencia. A la fecha de este informe no hay publicado un reporte de bodegas industriales del tercer trimestre de 2026, y no extrapolamos uno. Elaboración: Portal de Bodegas, octubre 2026. Actualizamos este informe con cada nueva entrega de las consultoras.",
    },
    {
      t: "cta",
      x: "¿Necesitas superficie industrial con plazos reales? Cuéntanos metraje y uso, y te cotizamos hoy mismo.",
      wa: "Hola, quiero cotizar una bodega en San Bernardo",
    },
  ],
});

GUIAS.push({
  slug: "mercado-bodegas-santiago-balance-2026",
  eyebrow: "Informe de mercado",
  title: "Mercado de bodegas en Santiago — Balance 2026: el año en que se arrendó antes de construir",
  metaTitle: "Balance 2026: Mercado de Bodegas en Santiago",
  metaTitleSinMarca: true,
  metaDescription:
    "El precio no se movió, la demanda se frenó, pero el 61,5% de la superficie en obra ya tenía contrato firmado: el balance 2026 del mercado de bodegas en Santiago, con fuentes.",
  excerpt:
    "El precio promedio no se movió todo el año, la demanda se desaceleró y aun así los desarrolladores no dejaron de construir, porque ya no construyen a ciegas. El balance del mercado de bodegas en Santiago en 2026, con las cifras y sus fuentes.",
  date: "2026-12-09",
  readMin: 8,
  related: ["por-que-no-sube-el-precio-bodegas-santiago", "mercado-bodegas-santiago-octubre-2026", "mercado-bodegas-santiago-septiembre-2026", "mercado-bodegas-santiago-agosto-2026", "construccion-a-medida-built-to-suit", "bodega-industrial-vs-self-storage"],
  proyectos: ["el-barrancon", "acacias-seis", "alto-las-acacias"],
  faq: [
    {
      q: "¿Cómo cerró el mercado de bodegas en Santiago en 2026?",
      a: "Con el precio prácticamente plano durante todo el año (0,148 UF/m² al mes en promedio) y la demanda desacelerándose, pero con un giro de fondo: de los 681.932 m² en construcción en la Región Metropolitana, un 61,5% (419.632 m²) ya tenía contrato de arriendo firmado antes de terminarse, según Cushman & Wakefield. Los desarrolladores dejaron de construir especulativamente.",
    },
    {
      q: "¿Subieron los precios de arriendo de bodegas en 2026?",
      a: "No de forma relevante. El precio promedio pedido se mantuvo en 0,148 UF/m² al mes durante todo el año, el mismo nivel que reportamos en nuestros informes de agosto y septiembre. La excepción es la clase A, con disponibilidad casi nula y valores efectivos de hasta 0,20 UF/m².",
    },
    {
      q: "¿Qué son las bodegas flex y por qué crecieron tanto en 2026?",
      a: "Son espacios híbridos entre bodega y oficina u showroom, pensados para operaciones que combinan almacenaje con atención o trabajo administrativo en el mismo recinto. Según Cushman & Wakefield, absorbieron más de 80.000 m² en el primer semestre de 2026 —un alza de 244% respecto al año anterior— con la vacancia del formato bajando 38% hasta 9,05%. Es el segmento que más creció en todo el mercado durante el año.",
    },
    {
      q: "¿Es lo mismo una minibodega que una bodega industrial?",
      a: "No, y los números del año lo muestran: según NAI Sarrà, las minibodegas (self-storage) cerraron 2026 con 31,7% de vacancia y 0,356 UF/m² al mes, frente a 3,59% y 0,148 UF/m² en bodegas industriales. Son mercados distintos, para necesidades distintas — profundizamos en cuándo conviene cada uno en nuestra guía de bodega industrial vs. self-storage.",
    },
    {
      q: "¿Por qué hay tan poca oferta de terreno industrial en Santiago?",
      a: "El alto valor y la escasez de suelo industrial en las comunas consolidadas de la Región Metropolitana, según un análisis de Portal Innova. Es la razón de fondo detrás de nuevos polos industriales que están ganando terreno —Noviciado, La Farfana, Acceso Sur— a medida que el suelo tradicional se agota y encarece.",
    },
  ],
  blocks: [
    {
      t: "p",
      x: "En Portal de Bodegas seguimos la evolución del mercado industrial de la Región Metropolitana informe a informe: en agosto reportamos el regreso de la vacancia a niveles saludables, en septiembre el giro hacia el built-to-suit, y en octubre, el contraste entre la bodega industrial y la minibodega. Este es el balance de todo 2026, construido sobre el desglose completo más reciente que alcanzamos a verificar — el segundo trimestre. La fotografía completa del año: el precio no se movió, la demanda se desaceleró, y el mercado igual no dejó de construir, porque dejó de construir a ciegas.",
    },
    { t: "h2", x: "El precio no se movió en todo el año" },
    {
      t: "p",
      x: "El precio promedio pedido se mantuvo en 0,148 UF/m² al mes durante 2026, el mismo nivel que reportamos en agosto y en septiembre. Es un mercado que, a pesar de la vacancia ajustada en clase A, no trasladó presión al valor promedio — la excepción sigue siendo la superficie de mejor estándar, con valores efectivos de hasta 0,20 UF/m² y disponibilidad casi nula.",
    },
    { t: "h2", x: "La demanda se frenó, pero los contratos no" },
    {
      t: "p",
      x: "El dato menos cómodo del año es la absorción: Cushman & Wakefield registró −29.070 m² en el primer trimestre y una recuperación de +27.804 m² en el segundo, con el acumulado del semestre cerrando prácticamente en cero (−1.266 m²). Dicho simple: la demanda neta por espacio nuevo se estancó.",
    },
    {
      t: "note",
      x: "Esto no contradice lo reportado en nuestros informes anteriores — septiembre describió la tendencia de recuperación desde el peak de vacancia de 2025 hasta el segundo trimestre de 2026, que sigue siendo positiva en ese tramo. El freno que describimos acá es más fino: la absorción trimestre a trimestre perdió fuerza durante el primer semestre, después de ese tramo de recuperación.",
    },
    {
      t: "p",
      x: "Y sin embargo, la construcción no se detuvo: de los 681.932 m² en obra en la Región Metropolitana, un 61,5% (419.632 m²) ya tenía contrato de arriendo firmado antes de terminarse — la misma cifra que reportamos en nuestro informe de septiembre, confirmada directamente en el Marketbeat del segundo trimestre de Cushman & Wakefield. Es la explicación de por qué el mercado siguió construyendo con la demanda desacelerando: ya no se construye para ver quién llega, se construye para quien ya firmó.",
    },
    { t: "h2", x: "El formato que más creció: bodegas flex" },
    {
      t: "p",
      x: "El dato nuevo del año, que no alcanzamos a reportar en informes anteriores: las bodegas flex —espacios híbridos entre almacenaje y oficina o showroom— fueron el segmento de mejor desempeño de 2026. Según el informe de bodegas flex de Cushman & Wakefield para el primer semestre, absorbieron más de 80.000 m², un alza de 244% respecto al año anterior, con su vacancia cayendo 38% hasta 9,05%. Mientras el resto del mercado se desaceleraba, este formato aceleró.",
    },
    { t: "h2", x: "Minibodegas vs. bodega industrial: dos mercados que no se deben comparar" },
    {
      t: "p",
      x: "NAI Sarrà, consultora que sigue específicamente los centros de bodegaje de la Región Metropolitana, cerró el primer semestre con una vacancia industrial de 3,59% (1,21% en clase A y 5,95% en clase B) y un precio promedio de 0,148 UF/m² — cifras consistentes con la tendencia que venimos reportando, aunque de un universo más acotado que el de CBRE, Colliers y Cushman & Wakefield que citamos en nuestros informes de agosto (4-5% de vacancia) y septiembre (3,83%, 0,29% en clase A). Profundizamos en este contraste, con la tabla completa de criterios de clase A y clase B, en nuestro informe de octubre.",
    },
    {
      t: "note",
      x: "¿Por qué las cifras difieren? Cada consultora mide un universo distinto de propiedades. No es que una esté mal — por eso evitamos poner estos números uno junto al otro como si fueran comparables, y preferimos la serie de Cushman & Wakefield para la continuidad de nuestros informes mensuales.",
    },
    {
      t: "p",
      x: "Donde sí hay un contraste real y útil es dentro del propio reporte de NAI Sarrà: las minibodegas (self-storage) cerraron el semestre con 31,7% de vacancia y 0,356 UF/m² al mes, frente al 3,59% y 0,148 UF/m² de la bodega industrial. Son productos para necesidades distintas, no versiones del mismo negocio a distinta escala — si estás evaluando cuál te conviene, lo profundizamos en nuestra guía de bodega industrial vs. self-storage.",
    },
    { t: "h2", x: "Dónde se concentró la demanda" },
    {
      t: "p",
      x: "Según NAI Sarrà, el submercado Ruta 5 Norte concentró 44.818 m² de absorción en el primer semestre — cerca del 73% de toda la superficie absorbida en ese período. Es una concentración geográfica fuerte, que contrasta con la lectura de nuestros propios informes, donde el sur de Santiago (San Bernardo, Calera de Tango, Paine) sigue siendo la zona con mejor relación entre conectividad y valor para quien no está atado a un polo específico.",
    },
    { t: "h2", x: "Por qué cuesta encontrar terreno" },
    {
      t: "p",
      x: "La razón de fondo detrás de la escasez no es falta de demanda: es el alto valor y la escasez de suelo industrial habilitado en las comunas consolidadas de la Región Metropolitana, según un análisis de Portal Innova. Es lo que está empujando el desarrollo hacia nuevos polos industriales —Noviciado, La Farfana, Acceso Sur— a medida que el suelo tradicional se agota y encarece. CBRE, en su informe de cierre de 2025, reportaba 388.000 m² en construcción con entrega proyectada mayoritariamente durante 2026 — una cifra que, con el suelo disponible cada vez más escaso, fue más una meta que una certeza.",
    },
    { t: "h2", x: "Qué significa esto si estás buscando bodega para 2027" },
    {
      t: "list",
      items: [
        "El precio no subió, pero la paciencia del mercado sí se agotó. Si tu operación necesita espacio, cotizar con anticipación dejó de ser opcional — sobre todo en clase A.",
        "El built-to-suit ya es la norma, no la excepción. Si tu metraje o tu plazo lo justifican, construir a medida con contrato firmado de antemano es hoy la estrategia dominante del mercado.",
        "Minibodega y bodega industrial no son sustitutos. Antes de comparar precios entre ambos, confirma que estás comparando el mismo tipo de operación.",
        "El suelo industrial seguirá escaso. La oferta nueva seguirá llegando más lenta de lo que la demanda querría — otra razón para no dejar la decisión para el último trimestre.",
      ],
    },
    { t: "h2", x: "¿Y nuestros valores?" },
    {
      t: "p",
      x: "En Portal de Bodegas publicamos los precios — algo que en este mercado sigue siendo la excepción. Nuestras bodegas en San Bernardo parten en 0,13 UF/m² al mes, bajo el promedio pedido de mercado, con la bodega equipada y lista para operar y trato directo con el propietario, sin comisión de corretaje. Y si tu operación necesita algo que no existe hoy en el mercado, en Bosque Catemito construimos a medida, con capacidad para hasta 30.000 m².",
    },
    {
      t: "note",
      x: "Fuentes: Cushman & Wakefield (Marketbeat Industrial Q1 y Q2 2026, e informe de bodegas flex Santiago 1S 2026), NAI Sarrà —consultora inmobiliaria chilena afiliada a NAI Global— (informe de mercado de centros de bodegaje, primer semestre 2026) y Portal Innova (análisis sobre escasez de suelo industrial). Accedimos a estos reportes a través de su cobertura en prensa especializada (Diario Estrategia, Agenda Logística, La Tercera, América Retail), no de los documentos originales de cada consultora. Elaboración: Portal de Bodegas, diciembre 2026. Los datos duros disponibles a la fecha de este balance llegan hasta el segundo trimestre de 2026 — el Marketbeat del tercer trimestre ya está publicado, pero no accedimos a su desglose completo, así que no lo citamos acá. No seguimos una cadencia mensual fija: publicamos informes de mercado cuando las consultoras entregan información nueva, siempre con las fuentes a la vista.",
    },
    {
      t: "cta",
      x: "¿Vas a necesitar bodega en 2027? Cuéntanos superficie y uso, y te cotizamos hoy mismo.",
      wa: "Hola, quiero cotizar una bodega en San Bernardo",
    },
  ],
});

GUIAS.push({
  slug: "por-que-no-sube-el-precio-bodegas-santiago",
  eyebrow: "Análisis de mercado",
  title: "Por qué el precio de las bodegas en Santiago no sube pese a la escasez",
  metaTitle: "Por qué no sube el precio de las bodegas en Santiago",
  metaDescription:
    "Vacancia de clase A en 1,21% y precio plano en 0,148 UF/m² durante doce meses: cuando la oferta se arrienda antes de construirse, el mercado deja de asignar por precio y empieza a asignar por orden.",
  excerpt:
    "Escasez severa y precio que no se mueve no debería pasar junto, pero está pasando. La explicación es que el mercado dejó de asignar bodegas por precio y empezó a asignarlas por orden de llegada — y esa diferencia cambia qué palanca le sirve a quien planifica.",
  date: "2026-12-28",
  readMin: 5,
  related: [
    "mercado-bodegas-santiago-balance-2026",
    "construccion-a-medida-built-to-suit",
    "terreno-de-acopio-en-arriendo",
    "precio-arriendo-bodega-san-bernardo",
  ],
  proyectos: ["el-barrancon", "acacias-seis", "alto-las-acacias"],
  faq: [
    {
      q: "¿Por qué no sube el precio de las bodegas en Santiago si hay tanta escasez?",
      a: "Porque buena parte de la oferta nueva ya está comprometida antes de terminarse de construir: según Cushman & Wakefield, un 61,5% de los metros cuadrados en obra en la Región Metropolitana tenía contrato de arriendo firmado durante 2026. Cuando la oferta futura se arrienda antes de existir, el mercado deja de competir por precio entre quienes buscan espacio disponible — ya no queda tanto espacio disponible por el cual competir.",
    },
    {
      q: "¿Qué significa que el mercado 'asigna por orden y no por precio'?",
      a: "Que la variable que define quién consigue la bodega no es cuánto se está dispuesto a pagar, sino cuándo se empezó a buscar. En un mercado que asigna por precio, un presupuesto mayor compra una posición mejor. En uno que asigna por orden, una empresa con el doble de capacidad financiera no le gana a otra que inició la búsqueda un trimestre antes — el tiempo no se negocia.",
    },
    {
      q: "¿Por qué hay tan poco suelo industrial disponible en Santiago?",
      a: "Por el alto valor y la escasez de suelo industrial habilitado en las comunas consolidadas de la Región Metropolitana, según un análisis de Portal Innova. Construir a riesgo —sin contrato previo— dejó de tener sentido donde está la demanda, así que el desarrollo nuevo se trasladó a polos como Noviciado, La Farfana y Acceso Sur, mientras que en el sector consolidado prácticamente solo se construye con contrato en mano.",
    },
    {
      q: "¿Qué significa esto para quien va a buscar bodega en 2027?",
      a: "Que el tiempo de búsqueda dejó de ser un trámite previo al plan y pasó a ser una variable del plan. Si la operación puede moverse a un polo industrial nuevo, hoy hay más espacio y mejor precio. Si necesita estar en el sector consolidado, la oferta es la que ya está construida, y hay una fila — por lo que partir la búsqueda con anticipación importa más que el presupuesto disponible.",
    },
  ],
  blocks: [
    {
      t: "p",
      x: "La cifra más comentada del año fue que seis de cada diez metros cuadrados en construcción ya tienen contrato firmado. Pero la cifra interesante es otra, y es la que no cuadra.",
    },
    {
      t: "p",
      x: "La vacancia de clase A cerró el primer semestre en 1,21%. El precio promedio pedido se mantuvo en 0,148 UF/m² al mes durante los doce meses.",
    },
    { t: "p", x: "Escasez severa sin presión sobre el precio. En cualquier manual eso no debería pasar." },
    { t: "h2", x: "El mercado dejó de asignar por precio" },
    {
      t: "p",
      x: "La explicación está en qué se está transando. Cuando la oferta futura se compromete antes de existir, el mercado deja de asignar por precio y empieza a asignar por orden. No es un remate: es una fila.",
    },
    {
      t: "p",
      x: "Y esa distinción no es semántica, cambia la palanca de quien planifica.",
    },
    { t: "h2", x: "Presupuesto versus tiempo: dos palancas distintas" },
    {
      t: "p",
      x: "En un mercado que asigna por precio, el presupuesto es la variable que te saca del apuro: pagas más y accedes antes. En un mercado que asigna por orden, el presupuesto no compra posición. Una empresa con el doble de capacidad financiera no le gana a una que inició la búsqueda un trimestre antes. Lo único que compra posición es el tiempo, y el tiempo no se consigue en una negociación.",
    },
    { t: "h2", x: "La causa de fondo está en el suelo" },
    {
      t: "p",
      x: "El alto valor y la falta de suelo industrial habilitado en las comunas consolidadas de la Región Metropolitana hacen que construir a riesgo deje de tener sentido donde está la demanda. El desarrollo nuevo se fue a Noviciado, La Farfana y Acceso Sur. Donde la demanda sigue estando, solo se construye con contrato en mano.",
    },
    {
      t: "note",
      x: "La cifra del 61,5% de la superficie en construcción con contrato firmado durante 2026 es de Cushman & Wakefield — la misma que detallamos, con su desglose trimestral, en nuestro balance de mercado 2026.",
    },
    { t: "h2", x: "Dos caminos reales para 2027" },
    {
      t: "p",
      x: "Lo cual deja dos caminos reales, y conviene decir los dos aunque uno no nos convenga.",
    },
    {
      t: "list",
      items: [
        "Si tu operación puede moverse a un polo nuevo (Noviciado, La Farfana, Acceso Sur), vas a encontrar más espacio y probablemente mejor precio.",
        "Si necesitas estar en el sector consolidado, lo que hay es lo que ya está construido, y la fila es la de más arriba — cotizar con anticipación importa más que el presupuesto.",
      ],
    },
    { t: "h2", x: "La consecuencia práctica para 2027" },
    {
      t: "p",
      x: "El tiempo de búsqueda dejó de ser un trámite previo al plan. Es una variable del plan.",
    },
    { t: "h2", x: "¿Y nuestros valores?" },
    {
      t: "p",
      x: "En Portal de Bodegas seguimos en el sector consolidado de San Bernardo, con precios publicados —0,13 UF/m² al mes— y trato directo con el propietario, sin comisión de corretaje. Si tu operación necesita algo que no existe hoy en el mercado, en Bosque Catemito construimos a medida, con capacidad para hasta 30.000 m².",
    },
    {
      t: "note",
      x: "Fuentes: NAI Sarrà —consultora inmobiliaria chilena afiliada a NAI Global— (informe de mercado de centros de bodegaje, primer semestre 2026, vacancia de clase A y precio promedio), Cushman & Wakefield (Marketbeat Industrial, superficie en construcción con contrato previo) y Portal Innova (análisis sobre escasez de suelo industrial). El detalle completo de estas cifras, con su desglose trimestral, está en nuestro balance de mercado 2026. Elaboración: Portal de Bodegas, diciembre 2026.",
    },
    {
      t: "cta",
      x: "¿Tu operación necesita bodega en 2027? Entre antes a la fila: cuéntanos superficie y uso, y te cotizamos hoy mismo.",
      wa: "Hola, quiero cotizar una bodega en San Bernardo",
    },
  ],
});
