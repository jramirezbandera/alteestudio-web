// Fichas de proyecto. El orden de esta lista es el orden en que aparecen en la web
// (los cuatro primeros salen en la portada).
//
// REVISAR: los campos marcados con "revisar" son un borrador redactado a partir
// del nombre de la carpeta y de lo que se ve en las fotos. Corrige año, lugar y
// texto y borra la línea "revisar" cuando esté bien. Ese campo no se publica.
//
// tipo: 'Obra nueva' | 'Reforma y ampliación' | 'Terciario' | 'Equipamiento'
// anio: número, texto ('2015 – 2022') o null si no se quiere mostrar.

import imagenes from './imagenes.json';

const lista = [
  {
    slug: 'viviendas-benahavis',
    titulo: '12 viviendas en Benahavís',
    lugar: 'Benahavís',
    anio: 2026,
    tipo: 'Obra nueva',
    estado: 'Obra terminada',
    servicios: ['Arquitectura', 'Estructuras', 'Dirección de obra'],
    resumen:
      'Edificio plurifamiliar de doce viviendas con aparcamiento en sótano, encajado en la pendiente del casco urbano de Benahavís.',
    texto: [
      'El edificio se asienta en una calle en pendiente y resuelve el desnivel con un sótano de aparcamiento al que se accede desde la cota baja. Sobre él, tres plantas de viviendas se ordenan en torno a un patio interior que lleva luz y ventilación al fondo de la parcela.',
      'La fachada es un plano blanco con huecos grandes de carpintería oscura, una lectura contemporánea de la arquitectura del pueblo que mantiene su escala y su color.',
    ],
    revisar: 'Año, servicios prestados y descripción.',
  },
  {
    slug: 'vivienda-puertosol',
    titulo: 'Vivienda unifamiliar en Puertosol',
    lugar: 'Puerto de la Torre, Málaga',
    anio: 2020,
    tipo: 'Obra nueva',
    estado: 'Obra terminada',
    servicios: ['Arquitectura', 'Estructuras', 'Dirección de obra'],
    resumen:
      'Vivienda en forma de «L» sobre una parcela en ladera, con cuatro niveles, pieza de doble altura y una vivienda de invitados con acceso independiente.',
    texto: [
      'Emplazada en una de las zonas de expansión de Málaga, la vivienda adopta una planta en «L» que le permite adaptarse a la parcela y cumplir la normativa. La topografía se trabaja con escalonamientos que resuelven el acceso y la integran en el entorno.',
      'La parte posterior, orientada al oeste, reúne la piscina y las zonas ajardinadas, acompañadas de dos plataformas a menor cota para una pista de pádel y un huerto.',
      'La casa se desarrolla en cuatro niveles. La planta baja tiene una doble configuración: una vivienda para invitados con acceso independiente y la vivienda principal, caracterizada por una pieza de doble altura.',
    ],
    revisar: 'Año de terminación (el texto viene de la ficha antigua «Calle Cerraja», 2020).',
  },
  {
    slug: 'vivienda-baviera-golf',
    titulo: 'Vivienda adosada en Baviera Golf',
    lugar: 'Caleta de Vélez',
    anio: 2025,
    tipo: 'Obra nueva',
    estado: 'Obra terminada',
    servicios: ['Arquitectura', 'Estructuras', 'Dirección de obra'],
    resumen:
      'Vivienda entre medianeras en tres niveles, con patio trasero escalonado, piscina y una terraza cubierta en la última planta.',
    texto: [
      'La parcela, estrecha y con desnivel hacia el fondo, se aprovecha escalonando el patio trasero: una escalera exterior baja desde la planta principal hasta la piscina.',
      'En la última planta, una terraza cubierta abierta al paisaje funciona como segundo salón durante buena parte del año.',
    ],
    revisar: 'Año, localidad y descripción.',
  },
  {
    slug: 'vivienda-torre-del-mar',
    titulo: 'Vivienda unifamiliar en Torre del Mar',
    lugar: 'Torre del Mar',
    anio: 2024,
    tipo: 'Obra nueva',
    estado: 'Obra terminada',
    servicios: ['Arquitectura', 'Estructuras', 'Dirección de obra'],
    resumen:
      'Vivienda aislada de geometría firme, organizada en tres niveles y abierta a un porche delantero que recoge el acceso y la piscina.',
    texto: [
      'Proyectar una vivienda es un ejercicio medido para unas necesidades concretas y personales. Esta casa, en la zona de Cortijo Giner, se plantea con una geometría firme en planta y unos volúmenes rotundos.',
      'Se organiza en tres niveles que resuelven aparcamiento, bodega y los espacios cotidianos de cocina, baños y dormitorios.',
      'El porche cubierto delantero es la pieza que la define: establece el acceso principal y se abre a la piscina y a la zona ajardinada.',
    ],
    revisar: 'Año (fotos de 2024; el texto viene de la ficha antigua de Torre del Mar, fechada en 2019).',
  },
  {
    slug: 'viviendas-mora-y-cabrera',
    titulo: '9 viviendas en calle Mora y Cabrera',
    lugar: 'Málaga',
    anio: null,
    tipo: 'Obra nueva',
    estado: 'En proyecto',
    servicios: ['Arquitectura', 'Estructuras'],
    resumen:
      'Conjunto de nueve viviendas en esquina, en dos plantas, con un zócalo continuo y terrazas que giran con la calle.',
    texto: [
      'El edificio resuelve la esquina con un chaflán y una banda de terrazas que acompaña el giro de la calle. Un zócalo blanco continuo protege la planta baja y sirve de base al volumen superior.',
    ],
    revisar: 'Localidad, año, estado y descripción.',
  },
  {
    slug: 'apartamentos-turisticos-c36',
    titulo: 'Apartamentos turísticos C36',
    lugar: 'Málaga',
    anio: 2024,
    tipo: 'Terciario',
    estado: 'Obra terminada',
    servicios: ['Arquitectura', 'Estructuras', 'Licencias'],
    resumen:
      'Edificio de apartamentos turísticos entre medianeras, con recepción en doble altura, patio interior y terraza en cubierta.',
    texto: [
      'Un solar estrecho entre medianeras se convierte en un edificio de apartamentos turísticos de siete plantas. La recepción, en doble altura, da paso a un patio interior que ilumina las unidades del fondo.',
      'La cubierta se aprovecha como terraza común y en el interior se conservan a la vista paños de la fábrica de piedra original.',
    ],
    revisar: 'Dirección/localidad, año y descripción.',
  },
  {
    slug: 'vivienda-velez-malaga',
    titulo: 'Vivienda adosada en Vélez-Málaga',
    lugar: 'Vélez-Málaga',
    anio: 2025,
    tipo: 'Obra nueva',
    estado: 'Obra terminada',
    servicios: ['Arquitectura', 'Estructuras', 'Dirección de obra'],
    resumen:
      'Vivienda adosada en una de las zonas de expansión de Vélez-Málaga, con terrazas en ambas fachadas, piscina y cubierta transitable.',
    texto: [
      'Proyectada en una de las zonas de expansión del núcleo de Vélez-Málaga, la vivienda configura terrazas tanto en la fachada principal como en la posterior, que dan respuesta al uso de la casa y a la normativa y consiguen espacios exteriores de mayor calidad.',
      'En el interior, una escalera metálica ligera comunica las plantas sin interrumpir el espacio de estar. La cubierta es transitable y tiene vistas sobre el caserío.',
    ],
    revisar: 'Año y descripción (parte del texto viene de la ficha antigua de 2021).',
  },
  {
    slug: 'reforma-rincon-de-la-victoria',
    titulo: 'Reforma y ampliación de vivienda unifamiliar',
    lugar: 'Rincón de la Victoria',
    anio: 2020,
    tipo: 'Reforma y ampliación',
    estado: 'Obra terminada',
    servicios: ['Arquitectura', 'Legalización', 'Dirección de obra'],
    resumen:
      'Ampliación, terminación y legalización de una vivienda existente, con nuevo acceso, aparcamiento pergolado y muro de contención.',
    texto: [
      'La ampliación y reforma de una vivienda exige controlar la relación entre lo existente y lo nuevo. Aquí, a la vez que se ejecutan nuevos espacios, se realizan las actuaciones necesarias para terminar y legalizar la vivienda.',
      'Se proyecta una nueva zona exterior de aparcamiento, acompañada de una pérgola de perfiles metálicos, y un nuevo acceso que mejora la conexión de la casa con la calle.',
      'El desnivel entre la calle, la entrada y la edificación se salva con un muro de contención coherente con el proyecto de partida.',
    ],
  },
  {
    slug: 'vivienda-monteazul',
    titulo: 'Legalización y terminación de vivienda en Monteazul',
    lugar: 'Almayate',
    anio: 2020,
    tipo: 'Reforma y ampliación',
    estado: 'Obra terminada',
    servicios: ['Arquitectura', 'Legalización', 'Dirección de obra'],
    resumen:
      'Ampliación y reordenación de una vivienda de los años setenta: nuevo aparcamiento con pérgola de madera, sala de yoga y baños individuales.',
    texto: [
      'En Almayate, una de las poblaciones con mayor expansión del litoral este de Málaga, se amplía una vivienda unifamiliar de los años setenta.',
      'El cliente pedía un espacio exterior de aparcamiento y varios cambios de uso en el interior: una sala de yoga y la reordenación de los baños para dotar a cada dormitorio de baño propio en ambas plantas.',
      'En el exterior se modifica la escalera que comunica con la piscina y se crea un aparcamiento descubierto al noreste, con una zona pergolada de estructura de madera. Un nuevo hueco en el cerramiento de la parcela resuelve el acceso rodado.',
    ],
  },
  {
    slug: 'ampliacion-caleta-de-velez',
    titulo: 'Ampliación de vivienda unifamiliar',
    lugar: 'Caleta de Vélez',
    anio: 2017,
    tipo: 'Reforma y ampliación',
    estado: 'Obra terminada',
    servicios: ['Arquitectura', 'Estructuras', 'Dirección de obra'],
    resumen:
      'Nuevo pabellón acristalado con cubierta vegetal y piscina en el jardín de una vivienda existente.',
    texto: [
      'La ampliación da una nueva imagen a la vivienda a la vez que responde a lo que pedía el promotor.',
      'Un nuevo volumen exterior incorpora una estancia más a la casa. Su cubierta se resuelve como cubierta vegetal, visible desde las plantas altas, y se complementa con una piscina en el jardín.',
    ],
    revisar: 'Confirmar que esta obra es la de la ficha antigua «Ampliación vivienda unifamiliar» (2017).',
  },
  {
    slug: 'restaurante-pedregalejo',
    titulo: 'Restaurante en Pedregalejo',
    lugar: 'Pedregalejo, Málaga',
    anio: null,
    tipo: 'Terciario',
    estado: 'En proyecto',
    servicios: ['Arquitectura', 'Estructuras'],
    resumen:
      'Restaurante en esquina de tres niveles, con terrazas en vuelo de borde curvo y azotea abierta al paseo.',
    texto: [
      'El edificio ocupa una esquina del barrio de Pedregalejo y se abre a la calle con una planta baja acristalada. Las plantas superiores vuelan en terrazas de borde curvo que amplían la superficie de mesas hacia el exterior.',
    ],
    revisar: 'Año, estado y descripción.',
  },
  {
    slug: 'restaurante-primera-linea',
    titulo: 'Terminación de obra de restaurante en primera línea de playa',
    lugar: 'Costa de Málaga',
    anio: 2019,
    tipo: 'Terciario',
    estado: 'Obra terminada',
    servicios: ['Arquitectura', 'Dirección de obra', 'Legalización'],
    resumen:
      'Terminación de una obra inacabada frente al mar: terrazas acristaladas en vuelo sobre el restaurante de planta baja.',
    texto: [
      'El encargo parte de una obra paralizada que había que terminar y poner en uso. Las plantas superiores se abren al mar con terrazas de vidrio en todo el frente, sobre el restaurante que ocupa la planta baja.',
    ],
    revisar: 'Localidad, año y descripción.',
  },
  {
    slug: 'academia-kids-and-us',
    titulo: 'Academias Kids & Us',
    lugar: 'Málaga',
    anio: '2015 – 2022',
    tipo: 'Terciario',
    estado: 'Obra terminada',
    servicios: ['Arquitectura', 'Licencia de actividad', 'Dirección de obra'],
    resumen:
      'Adecuación de locales para una de las principales franquicias de enseñanza de inglés infantil, empezando por Pinos de Limonar.',
    texto: [
      'Una de las franquicias más importantes de España en el aprendizaje de inglés infantil encarga el desarrollo de sus locales en Málaga, el primero en Pinos de Limonar.',
      'La adaptación del espacio existente se proyecta de manera clara, con recorridos rápidos y sencillos para alumnado y profesorado y la versatilidad que requiere este tipo de academias.',
      'La identidad corporativa de la marca se lleva al exterior con una fachada limpia que da presencia al negocio y deja interiores luminosos.',
    ],
  },
  {
    slug: 'modulos-cuevas-de-nerja',
    titulo: 'Módulos de madera para las Cuevas de Nerja',
    lugar: 'Nerja',
    anio: 2025,
    tipo: 'Equipamiento',
    estado: 'Obra terminada',
    servicios: ['Arquitectura', 'Estructuras', 'Dirección de obra'],
    resumen:
      'Adecuación de los módulos y pérgolas de madera del recinto exterior de las Cuevas de Nerja.',
    texto: [
      'Actuación sobre las construcciones ligeras de madera que dan servicio a los visitantes en el recinto exterior de las Cuevas de Nerja, bajo el pinar: pérgolas, módulos de servicio y pavimentos.',
    ],
    revisar: 'Año, alcance del encargo y descripción.',
  },
  {
    slug: 'mercado-ciudad-jardin',
    titulo: 'Adecuación de puestos en el Mercado de Ciudad Jardín',
    lugar: 'Ciudad Jardín, Málaga',
    anio: 2016,
    tipo: 'Equipamiento',
    estado: 'Obra terminada',
    servicios: ['Arquitectura', 'Dirección de obra'],
    resumen:
      'Adecuación de puestos en el mercado municipal de Ciudad Jardín, con frentes y mostradores de acero inoxidable.',
    texto: [
      'El encargo se limitó a los puestos interiores del mercado municipal: se adecuaron los puestos de venta con frentes, cierres y mostradores de acero inoxidable adaptados a la normativa sanitaria. El edificio del mercado no formó parte de la intervención.',
    ],
    revisar: 'Descripción.',
  },
];

// Referencia AE·NNN: se numera sola, del proyecto más antiguo de la lista al más nuevo.
const total = lista.length;

export const proyectos = lista.map((p, i) => {
  const fotos = imagenes[p.slug] ?? [];
  return {
    ...p,
    ref: 'AE·' + String(total - i).padStart(3, '0'),
    fotos,
    portada: fotos[0],
    url: `/proyectos/${p.slug}/`,
  };
});

export const tipos = [...new Set(proyectos.map((p) => p.tipo))];

export const meta = (p) => [p.lugar, p.anio, p.tipo].filter(Boolean).join(' · ');
