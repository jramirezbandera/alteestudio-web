// Datos generales del estudio. Todo lo que aparece en la web sale de aquí
// y de proyectos.js: para cambiar un teléfono o un texto basta editar este archivo.

export const estudio = {
  nombre: 'ALTE Estudio',
  fundado: 1992,
  lema: 'Estudio de arquitectura y consultoría técnica en Málaga: proyecto, estructura, periciales y gestión de inmuebles en un mismo equipo.',
  descripcion:
    'ALTE es un estudio de Málaga que proyecta y dirige obra nueva, reformas y rehabilitaciones, y que reúne en un mismo equipo el cálculo de estructuras, el peritaje y la gestión de inmuebles. Más de treinta años de oficio, del primer croquis a la escritura.',
  direccion: ['C/ Cuarteles 47, 1.º A', '29002 Málaga'],
  oficinas: 'Málaga y Vélez-Málaga',
  telefono: '+34 662 085 367',
  email: 'ramirezbandera@coamalaga.es',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Calle+Cuarteles+47+29002+M%C3%A1laga',
  titular: 'Javier Ramírez Bandera',
  nif: '44654007J',
  emailLegal: 'ramirezbandera@coamalaga.es',
};

export const tel = (t) => 'tel:' + t.replace(/\s/g, '');
export const wa = (t) => 'https://wa.me/' + t.replace(/[^\d]/g, '');

export const menu = [
  { texto: 'Estudio', href: '/el-estudio/' },
  { texto: 'Servicios', href: '/servicios/' },
  { texto: 'Proyectos', href: '/proyectos/' },
  { texto: 'Equipo', href: '/el-estudio/#equipo' },
  { texto: 'Contacto', href: '/contacto/' },
];

export const claves = [
  {
    t: 'Proyecto y obra',
    d: 'Vivienda unifamiliar y colectiva, locales y equipamientos, del anteproyecto a la dirección de obra y la entrega.',
  },
  {
    t: 'Estructura y obra existente',
    d: 'Cálculo propio, diagnóstico de patologías, refuerzos y rehabilitación, sin depender de terceros.',
  },
  {
    t: 'Legalización y pericial',
    d: 'Licencias, catastro y registro, legalizaciones e informes periciales defendibles ante juzgado y aseguradoras.',
  },
];

export const servicios = [
  {
    n: '01',
    id: 'arquitectura',
    titulo: 'Arquitectura',
    corto: 'Arquitectura',
    desc: 'Proyectos de obra nueva, rehabilitación, reformas y cambios de uso. Dirección facultativa integral desde el anteproyecto hasta la entrega.',
    texto:
      'Partimos de las necesidades concretas de cada cliente para hacer una arquitectura que funcione y emocione. El encargo incluye el control técnico y la gestión de la obra, coordinando los trámites que exige cada fase.',
    puntos: [
      'Anteproyectos',
      'Proyectos básicos y de ejecución de obra nueva',
      'Reforma, rehabilitación y ampliación',
      'Cambios de uso',
      'Dirección facultativa y de ejecución',
      'Licencias y legalizaciones',
    ],
  },
  {
    n: '02',
    id: 'estructuras',
    titulo: 'Cálculo de estructuras',
    corto: 'Estructuras',
    desc: 'Cálculo, comprobación y refuerzo de estructuras de hormigón, acero, madera y fábrica. Especialistas en patologías estructurales.',
    texto:
      'Damos apoyo a otros profesionales de la construcción con asistencia técnica en cálculo de estructuras y en obra, tanto en edificios nuevos como en estructura existente.',
    puntos: [
      'Estructuras de hormigón, acero, madera y fábrica',
      'Peritación y comprobación de estructuras existentes',
      'Refuerzo y recalce',
      'Diagnóstico de patologías',
      'Asistencia técnica en obra',
    ],
  },
  {
    n: '03',
    id: 'pericial',
    titulo: 'Informes periciales',
    corto: 'Pericial',
    desc: 'Informes técnicos y periciales para procedimientos judiciales y mediación civil y mercantil. Hemos mediado en conflictos con cuantía litigiosa superior a un millón de euros.',
    texto:
      'Redactamos, gestionamos y defendemos peritaciones judiciales. Estamos inscritos en el Registro de Mediadores del Ministerio de Justicia y en los listados de peritos judiciales.',
    puntos: [
      'Informes periciales sobre defectos constructivos',
      'Mediación civil y mercantil',
      'Tasación pericial y valoración inmobiliaria',
      'Vicios ocultos y patologías',
      'Ratificación en sala',
    ],
  },
  {
    n: '04',
    id: 'inmuebles',
    titulo: 'Gestión de inmuebles',
    corto: 'Inmuebles',
    desc: 'Tramitación de escrituras, catastro y registro. Legalizaciones, expedientes de antigüedad, segregaciones y agrupaciones.',
    texto:
      'Acompañamos al cliente desde la compra y las comprobaciones registrales hasta la inscripción de la construcción en el Registro de la Propiedad. El trabajo no termina cuando acaba la obra.',
    puntos: [
      'Inscripción en el Registro de la Propiedad',
      'Discrepancias entre catastro, registro y títulos',
      'Legalización de obras',
      'Segregaciones, agrupaciones y parcelaciones',
      'Deslindes y georreferenciación',
    ],
  },
  {
    n: '05',
    id: 'topografia',
    titulo: 'Topografía',
    corto: 'Topografía',
    desc: 'Levantamientos topográficos, deslindes, replanteos y mediciones de precisión con equipo propio de medición por GPS.',
    texto:
      'Medimos con equipo propio, de modo que el levantamiento, el proyecto y la documentación registral salen del mismo estudio y con los mismos datos.',
    puntos: [
      'Levantamientos topográficos',
      'Medición de fincas rústicas y urbanas',
      'Medición y delimitación de linderos',
      'Proyectos de parcelación y reparcelación',
      'Superposición topográfica',
    ],
  },
];

export const equipo = [
  {
    nombre: 'Francisco Javier Ramírez Castro',
    cargo: 'Arquitecto técnico · Ingeniero de edificación · Técnico en topografía',
    telefono: '+34 657 511 325',
    email: 'franciscoramirez@coaat.es',
    iniciales: 'FR',
    foto: '/img/equipo/03.webp',
  },
  {
    nombre: 'Javier Ramírez Bandera',
    cargo: 'Arquitecto · Máster en estructuras de la edificación · Mediador civil y mercantil',
    telefono: '+34 662 085 367',
    email: 'ramirezbandera@coamalaga.es',
    iniciales: 'JR',
    foto: '/img/equipo/02.webp',
  },
  {
    nombre: 'José Ramírez Castro',
    cargo: 'Director de proyecto · Gestor de inmuebles',
    telefono: '+34 629 805 087',
    email: 'jramirez@alteestudio.com',
    iniciales: 'JC',
    foto: '/img/equipo/01.webp',
  },
];
