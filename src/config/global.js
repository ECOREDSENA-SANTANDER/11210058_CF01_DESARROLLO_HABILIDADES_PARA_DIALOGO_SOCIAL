export default {
  global: {
    Name: 'Herramientas para el diálogo social',
    Description:
      'Este componente desarrolla fundamentos, herramientas socioemocionales y metodologías aplicadas para analizar conflictos sociolaborales, fortalecer la comunicación y la negociación, y formular propuestas viables de concertación. Integra estudio de casos, brújula del diálogo, modelos comparados, autorreflexión, simulaciones y construcción de pactos con mecanismos de seguimiento.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo:
          'El diálogo social y la transformación constructiva del conflicto',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo:
              'Conflicto sociolaboral: comprensión y lectura del contexto',
            hash: 't_1_1',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo:
          'Brújula del diálogo: cinco focos para orientar la concertación',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Generar confianza y focalizar el conflicto',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Liberar tensiones y decantar el diálogo',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Habilidades blandas para la concertación',
            hash: 't_2_3',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Marco institucional, normativo y modelos comparados',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo:
              'Actores, referentes normativos e institucionales del diálogo social',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Modelos comparados de relaciones laborales',
            hash: 't_3_2',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Habilidades para conversar, negociar y gestionar tensiones',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo:
              'Inteligencia emocional, autorregulación y comunicación asertiva',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo:
              'Comunicación no violenta y negociación basada en intereses',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Estilos conductuales como herramienta de autorreflexión',
            hash: 't_4_3',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Del análisis a la concertación: formulación de propuestas',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Mapeo de actores, intereses y construcción de compromisos',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo: 'Viabilidad, corresponsabilidad y seguimiento de acuerdos',
            hash: 't_5_2',
          },
        ],
      },
      {
        nombreRuta: 'tema6',
        numero: '6',
        titulo: 'Caso integrador: el bloqueo en el campo La Esperanza',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '6.1',
            titulo:
              'Lectura del conflicto y aplicación de la brújula del diálogo',
            hash: 't_6_1',
          },
          {
            numero: '6.2',
            titulo: 'Construcción y valoración de alternativas de concertación',
            hash: 't_6_2',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/11210058_CF01_CFA.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Asertividad',
      significado:
        'capacidad para expresar ideas, necesidades y límites con claridad, firmeza y respeto.',
    },
    {
      termino: 'Autorregulación',
      significado:
        'capacidad para reconocer emociones y elegir respuestas que favorezcan una interacción constructiva.',
    },
    {
      termino: 'Brújula del diálogo',
      significado:
        'herramienta pedagógica que orienta la gestión constructiva de los conflictos mediante la generación de confianza, la focalización del conflicto, la liberación de tensiones, la decantación del diálogo y el desarrollo de habilidades blandas.',
    },
    {
      termino: 'Comunicación no violenta',
      significado:
        'enfoque comunicativo basado en observaciones, sentimientos, necesidades y peticiones claras y respetuosas.',
    },
    {
      termino: 'Concertación',
      significado:
        'proceso mediante el cual actores con intereses diversos construyen acuerdos sobre asuntos comunes.',
    },
    {
      termino: 'Conflicto sociolaboral',
      significado:
        'tensión o desacuerdo relacionado con condiciones, decisiones, derechos, intereses o impactos del trabajo.',
    },
    {
      termino: 'Corresponsabilidad',
      significado:
        'distribución compartida de compromisos y responsabilidades para alcanzar y sostener un acuerdo.',
    },
    {
      termino: 'Diálogo social',
      significado:
        'proceso de intercambio de información, consulta, negociación o concertación entre gobiernos, empleadores y trabajadores, sobre asuntos de interés común de carácter laboral, económico o social, que puede involucrar a otros actores territoriales e institucionales según el contexto.',
    },
    {
      termino: 'Escucha activa',
      significado:
        'práctica de atención y verificación de comprensión mediante preguntas, parafraseo y reconocimiento del mensaje.',
    },
    {
      termino: 'Gestión de riesgos',
      significado:
        'conjunto de actividades coordinadas para identificar, analizar, evaluar, tratar y realizar seguimiento a los riesgos que pueden afectar el cumplimiento de los objetivos establecidos (ISO, 2018).',
    },
    {
      termino: 'Gobernanza del acuerdo',
      significado:
        'organización de responsabilidades, decisiones y mecanismos para implementar, revisar y ajustar un acuerdo.',
    },
    {
      termino: 'Indicador',
      significado:
        'medida que permite valorar el avance o cumplimiento de una acción, compromiso o resultado.',
    },
    {
      termino: 'Inteligencia emocional',
      significado:
        'capacidad para percibir, comprender y regular las emociones propias y ajenas, así como utilizar la información emocional para facilitar el pensamiento y orientar el comportamiento (Mayer et al., 2004).',
    },
    {
      termino: 'Interés',
      significado:
        'necesidad, preocupación o propósito de fondo que explica la importancia de una posición.',
    },
    {
      termino: 'Mapeo de actores',
      significado:
        'identificación y análisis de actores, intereses, capacidades, relaciones y aportes frente al conflicto.',
    },
    {
      termino: 'Negociación basada en intereses',
      significado:
        'enfoque que identifica necesidades de fondo para construir opciones mediante criterios objetivos.',
    },
    {
      termino: 'Pacto de convivencia y concertación',
      significado:
        'instrumento de construcción colectiva mediante el cual los actores establecen acuerdos, compromisos, responsabilidades y mecanismos de seguimiento para favorecer la convivencia y la gestión constructiva de los conflictos.',
    },
    {
      termino: 'Percepción',
      significado:
        'interpretación que un actor construye sobre los hechos, relaciones o circunstancias de una situación.',
    },
    {
      termino: 'Posición',
      significado:
        'demanda, propuesta o respuesta explícita que una parte presenta frente al conflicto.',
    },
    {
      termino: 'Tripartismo',
      significado:
        'forma de interacción y cooperación entre gobiernos, organizaciones de empleadores y organizaciones de trabajadores, como interlocutores independientes y en condiciones de igualdad, para abordar asuntos de interés común (OIT, 2017).',
    },
  ],
  referencias: [
    {
      referencia:
        'Cascón Soriano, P. (2001). Educar en y para el conflicto. Cátedra UNESCO sobre Paz y Derechos Humanos, Universidad Autónoma de Barcelona.',
      link: '',
    },
    {
      referencia: 'Constitución Política de Colombia [Const.]. (1991).',
      link: '',
    },
    {
      referencia:
        'Decreto 243 de 2024. Por el cual se modifica el capítulo 4 del título 2 de la parte 2 del libro 2 del Decreto 1072 de 2015, Único Reglamentario del Sector Trabajo, en lo relativo a los procedimientos de negociación y solución de controversias con las organizaciones de empleados públicos. 29 de febrero de 2024.',
      link: '',
    },
    {
      referencia:
        'Decreto 2663 de 1950. Código Sustantivo del Trabajo. 5 de agosto de 1950.',
      link: '',
    },
    {
      referencia:
        'Fisher, R., Ury, W., & Patton, B. (1991). Getting to yes: Negotiating agreement without giving in (2nd ed.). Penguin Books.',
      link: '',
    },
    {
      referencia:
        'Fundación Ideas para la Paz. (2024). Cooperación en el lugar de trabajo: Encontrando soluciones prácticas en el contexto colombiano. Swedish Workplace Programme.',
      link: '',
    },
    {
      referencia:
        'Heron, R., & Vandenabeele, C. (1999). Workplace cooperation: A practical guide. International Labour Organization.',
      link: '',
    },
    {
      referencia:
        'International Finance Corporation. (2007). Stakeholder engagement: A good practice handbook for companies doing business in emerging markets.',
      link: '',
    },
    {
      referencia:
        'International Labour Organization. (2013). National tripartite social dialogue: An ILO guide for improved governance.',
      link: '',
    },
    {
      referencia:
        'International Labour Organization. (2015). The application of collective agreements.',
      link: '',
    },
    {
      referencia:
        'International Organization for Standardization. (2018). Gestión del riesgo – Directrices (Norma ISO 31000:2018).',
      link: '',
    },
    {
      referencia:
        'Jares, X. R. (1999). Educación para la paz: Su teoría y su práctica (2.ª ed.). Editorial Popular.',
      link: '',
    },
    {
      referencia:
        'John Wiley & Sons, Inc. (2013). Everything DiSC® research report.',
      link: '',
    },
    {
      referencia:
        'Ley 278 de 1996. Comisión Permanente de Concertación de Políticas Salariales y Laborales creada por el artículo 56 de la Constitución Política. 30 de abril de 1996.',
      link: '',
    },
    {
      referencia:
        'Ley 1610 de 2013. Por la cual se regulan algunos aspectos sobre las inspecciones del trabajo y los acuerdos de formalización laboral. 2 de enero de 2013.',
      link: '',
    },
    {
      referencia:
        'Ley 2220 de 2022. Por medio de la cual se expide el Estatuto de Conciliación y se dictan otras disposiciones. 30 de junio de 2022.',
      link: '',
    },
    {
      referencia:
        'Ley 2466 de 2025. Por medio de la cual se modifican parcialmente normas laborales y se adopta una reforma laboral para el trabajo decente y digno en Colombia. 25 de junio de 2025.',
      link: '',
    },
    {
      referencia:
        'Mayer, J. D., Salovey, P., & Caruso, D. R. (2004). Emotional intelligence: Theory, findings, and implications. Psychological Inquiry, 15(3), 197–215.',
      link: '',
    },
    {
      referencia:
        'Ministerio del Interior. (s. f.). Despacho del Viceministro para el Diálogo Social, la Igualdad y los Derechos Humanos.',
      link: '',
    },
    {
      referencia:
        'Ministerio del Trabajo. (2025). Informe de actividades al Congreso de la República 2024–2025: Sector Trabajo.',
      link: '',
    },
    {
      referencia:
        'Observatorio Laboral de la Pontificia Universidad Javeriana. (2025). Construyendo puentes: Mejores prácticas y recomendaciones para promover el diálogo social en los entornos laborales colombianos. Swedish Workplace Programme.',
      link: '',
    },
    {
      referencia:
        'Organización Internacional del Trabajo. (1948). Convenio sobre la libertad sindical y la protección del derecho de sindicación, 1948 (núm. 87).',
      link: '',
    },
    {
      referencia:
        'Organización Internacional del Trabajo. (1949). Convenio sobre el derecho de sindicación y de negociación colectiva, 1949 (núm. 98).',
      link: '',
    },
    {
      referencia:
        'Organización Internacional del Trabajo. (1976). Convenio sobre la consulta tripartita (normas internacionales del trabajo), 1976 (núm. 144).',
      link: '',
    },
    {
      referencia:
        'Organización Internacional del Trabajo. (1978). Convenio sobre las relaciones de trabajo en la administración pública, 1978 (núm. 151).',
      link: '',
    },
    {
      referencia:
        'Organización Internacional del Trabajo. (1981). Convenio sobre la negociación colectiva, 1981 (núm. 154).',
      link: '',
    },
    {
      referencia:
        'Organización Internacional del Trabajo. (2010, 1 de septiembre). Preguntas y respuestas sobre relaciones laborales y negociación colectiva.',
      link: '',
    },
    {
      referencia:
        'Organización Internacional del Trabajo. (2017). Diálogo social tripartito de ámbito nacional: Una guía de la OIT para una mejor gobernanza.',
      link: '',
    },
    {
      referencia:
        'Organización Internacional del Trabajo. (2025). Informe sobre el diálogo social 2024: El diálogo social en el más alto nivel para el desarrollo económico y el progreso social.',
      link: '',
    },
    {
      referencia:
        'Rosenberg, M. B. (2006). Comunicación no violenta: Un lenguaje de vida. Gran Aldea Editores.',
      link: '',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Edison Eduardo Mantilla Cuadros',
          cargo: 'Responsable de línea de producción',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Beatriz Adriana Briceño Bautista',
          cargo: 'Experta temática',
          centro:
            'Centro de Formación del Talento Humano en Salud – Regional Distrito Capital',
        },
        {
          nombre: 'Angélica Varón Quintero',
          cargo: 'Evaluadora instruccional',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Julián Fernando Vanegas Vega',
          cargo: 'Diseñador de contenidos',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Pedro Alonso Bolivar González',
          cargo: 'Desarrollador <em>full stack</em>',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Johann Teran Carvajal',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Laura Paola Gelvez Manosalva',
          cargo: 'Validadora de recursos educativos digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Sandra Liliana Cristancho Cruz',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
