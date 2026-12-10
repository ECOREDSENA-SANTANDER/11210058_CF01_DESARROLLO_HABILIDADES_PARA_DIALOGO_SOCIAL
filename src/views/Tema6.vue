<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 6
      h1 Caso integrador: el bloqueo en el campo La Esperanza

    .row.mb-5(data-aos="fade-right")
      .col-lg-12
        img(src='@/assets/curso/tema6/1.png')

    p.mb-5(data-aos="fade-left") En un municipio de influencia petrolera, una empresa anuncia la expansión de sus operaciones y contrata una firma externa que incorpora personal técnico de otras regiones. Trabajadores locales y líderes comunitarios manifiestan inconformidad frente a las oportunidades de contratación, el deterioro de una vía y la participación de proveedores locales. La respuesta inicial de la empresa se concentra en aspectos jurídicos y no se concreta oportunamente un espacio presencial de diálogo. La tensión aumenta hasta producirse un bloqueo que interrumpe la operación y genera afectaciones sobre otros actores del territorio.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-8
        p.mb-4 El caso permite reconocer que los conflictos sociolaborales pueden integrar simultáneamente dimensiones laborales, productivas, relacionales y territoriales. Su análisis requiere trascender el hecho visible para identificar antecedentes, actores, intereses, percepciones y necesidades, así como las condiciones que han favorecido la escalada de la tensión (Cascón Soriano, 2001; Ministerio del Trabajo, 2025). Desde esta perspectiva, el diálogo puede contribuir a transformar la controversia cuando existen condiciones de participación, reconocimiento y búsqueda conjunta de alternativas (OIT, 2025; FIP y NIR, 2025).
        p.mb-0 La situación presentada permite integrar las herramientas desarrolladas a lo largo del componente formativo. La lectura del conflicto, el reconocimiento de los actores, la regulación de las tensiones, la negociación basada en intereses y la valoración de alternativas constituyen elementos complementarios para comprender cómo puede avanzarse hacia una propuesta de concertación.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema6/2.png')

    p.mb-0(data-aos="fade-left") El caso no presenta un acuerdo previamente alcanzado ni información suficiente para determinar de manera definitiva las responsabilidades de todos los involucrados. Por esta razón, su análisis debe diferenciar los hechos descritos de las interpretaciones, las necesidades posibles y las alternativas que requieren verificación. Esta distinción evita asumir como demostradas circunstancias que todavía deben examinarse durante el diálogo.

      
    separador
    #t_6_1.titulo-segundo.mb-5
      h2 6.1 Lectura del conflicto y aplicación de la brújula del diálogo
      
    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .bloque-texto-g.bloque-texto-g--inverso.color-tt.p-4.p-lg-5.mb-0
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/tema6/3.png')})`}"
          )
          .bloque-texto-g__texto.p-lg-5.p-4
            p.mb-0 Una primera aproximación permite distinguir entre el problema visible —el bloqueo del acceso y la interrupción de la operación— y los asuntos que pueden encontrarse en el trasfondo de la controversia: deterioro de la confianza, expectativas relacionadas con contratación y proveedores locales, afectaciones territoriales, dificultades de comunicación y ausencia de un espacio oportuno de concertación. Esta diferenciación contribuye a evitar que la intervención se concentre exclusivamente en la manifestación inmediata del conflicto (Cascón Soriano, 2001; Jares, 1999).

    p.mb-5(data-aos="fade-right") El análisis debe considerar a la empresa, la firma contratista, los trabajadores y sus organizaciones y los representantes comunitarios como actores directamente relacionados con la situación; asimismo, puede requerir la participación de autoridades laborales o territoriales, de acuerdo con sus competencias. También deben reconocerse los terceros afectados por la interrupción de la vía o de la actividad. Para profundizar la lectura conviene identificar, respecto de cada actor, hechos, percepciones, posiciones, intereses, recursos o capacidades y posibles aportes a la solución.

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Lectura del contexto y evolución de la controversia

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema6/4.png')
      .col-lg-8
        p.mb-4 El conflicto puede comprenderse mediante el reconocimiento de los acontecimientos que precedieron al bloqueo. La expansión de las operaciones y la contratación de personal externo constituyen elementos del contexto productivo. Las inconformidades expresadas por trabajadores y representantes comunitarios permiten identificar asuntos laborales y territoriales, mientras que las dificultades para concretar un espacio presencial de diálogo forman parte de las condiciones de comunicación entre los actores.
        p.mb-0 La relación entre estos acontecimientos permite comprender que el bloqueo no constituye el único elemento relevante del caso. También deben examinarse las oportunidades de participación, la información disponible, las expectativas de los actores y las condiciones institucionales para gestionar las diferencias. Este análisis contribuye a identificar los asuntos que requieren tratamiento antes de formular alternativas de concertación.
    
    p.mb-4(data-aos="fade-right") La reconstrucción de los acontecimientos no equivale a establecer responsabilidades jurídicas. Para ello sería necesario contar con información adicional, verificar los antecedentes y determinar las competencias de las autoridades correspondientes. En cambio, desde la perspectiva del diálogo social, la lectura inicial permite reconocer las circunstancias que requieren aclaración y los aspectos que pueden incorporarse a una agenda de conversación.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 4.
          | Elementos para la lectura del conflicto en el campo La Esperanza
        .tabla-a.tab4.mb-0
          table
            thead
              tr
                th Elemento de análisis
                th Información identificada en el caso
                th Aspecto que requiere atención
            tbody
              tr
                td Contexto productivo
                td Una empresa anuncia la expansión de sus operaciones y contrata una firma externa.
                td Condiciones de contratación y organización de la operación.
              tr
                td Situación laboral
                td La firma externa incorpora personal técnico de otras regiones.
                td Expectativas de contratación y oportunidades de los trabajadores locales.
              tr
                td Situación territorial
                td Se manifiestan inconformidades relacionadas con el deterioro de una vía.
                td Afectaciones territoriales y competencias para su tratamiento.
              tr
                td Participación económica
                td Se expresan preocupaciones sobre la participación de proveedores locales.
                td Información y criterios relacionados con las oportunidades de participación.
              tr
                td Comunicación
                td La respuesta inicial de la empresa se concentra en aspectos jurídicos y no se concreta oportunamente un espacio presencial de diálogo.
                td Condiciones para el intercambio de información y la participación de los actores.
              tr
                td Manifestación del conflicto
                td Se produce un bloqueo que interrumpe la operación.
                td Escalamiento de la tensión y posibilidades de gestión del conflicto.
              tr
                td Terceros afectados
                td La interrupción genera afectaciones sobre otros actores del territorio.
                td Identificación de impactos y reconocimiento de personas o grupos afectados.

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Hechos, percepciones, posiciones e intereses en el caso

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-8
        p.mb-3 La diferenciación entre hechos, percepciones, posiciones e intereses permite profundizar en la comprensión de la controversia. Los hechos proporcionan información verificable; las percepciones reflejan interpretaciones de los acontecimientos; las posiciones expresan demandas o respuestas concretas; y los intereses permiten reconocer las necesidades que pueden encontrarse detrás de dichas manifestaciones.
        p.mb-0 En el campo La Esperanza, la contratación de una firma externa y la incorporación de personal técnico de otras regiones forman parte de los hechos descritos. En cambio, la preocupación por la reducción de oportunidades laborales corresponde a una interpretación que requiere ser examinada mediante información sobre los procesos de contratación y las condiciones del contexto.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema6/5.png')

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema6/6.png')
      .col-lg-8
        p.mb-3 Las posiciones que puedan manifestar los actores deben analizarse sin asumir que expresan la totalidad de sus intereses. Una exigencia relacionada con contratación local, por ejemplo, puede vincularse con necesidades de empleo, estabilidad, reconocimiento territorial y oportunidades económicas. Sin embargo, estas relaciones deben confirmarse mediante la participación de los interesados y no atribuirse automáticamente a todos los actores.
        p.mb-0 Esta lectura también debe considerar las preocupaciones de la empresa frente a la continuidad de la operación, sus compromisos productivos y las condiciones técnicas de contratación. Identificar intereses diferenciados permite ampliar la comprensión de la controversia y evita reducir el análisis a dos posiciones completamente opuestas.

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Aplicación de la brújula del diálogo

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-8
        p.mb-3 La brújula permite organizar la intervención sin asumir una secuencia rígida. En el caso, generar confianza puede implicar reconocer las afectaciones, establecer reglas para la conversación y acordar qué información será compartida; focalizar el conflicto, diferenciar los asuntos relacionados con contratación, vía y proveedores para construir una agenda manejable; y liberar tensiones, reconocer las emociones presentes y utilizar escucha, parafraseo y autorregulación para reducir la escalada (Cascón Soriano, 2001; Rosenberg, 2006).
        p.mb-0 De manera transversal, las habilidades blandas permiten preguntar, escuchar, expresar desacuerdos y argumentar sin descalificar. Finalmente, decantar el diálogo supone organizar lo conversado, identificar coincidencias y diferencias y registrar alternativas, asuntos pendientes y posibles compromisos. La confianza, la cooperación y la construcción de relaciones de valor constituyen referentes relevantes para orientar este tránsito de la confrontación hacia la búsqueda conjunta de soluciones (FIP y NIR, 2025; Pontificia Universidad Javeriana y NIR, 2024).
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema6/7.png')

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema6/8.png')
      .col-lg-8
        p.mb-4 La aplicación de los cinco focos permite reconocer que el proceso no necesariamente avanza de manera lineal. El deterioro de la confianza puede requerir atención incluso después de identificar alternativas, mientras que las dificultades de comunicación pueden reaparecer durante la valoración de compromisos. La brújula constituye, por tanto, una referencia flexible para revisar las condiciones del diálogo a medida que evoluciona la controversia.
        p.mb-0 Las habilidades comunicativas también cumplen una función transversal. La escucha activa permite comprender las preocupaciones de los actores; la autorregulación contribuye al manejo de las respuestas emocionales; y la comunicación asertiva favorece la expresión de necesidades, desacuerdos y límites sin recurrir a descalificaciones. Estas capacidades permiten sostener conversaciones difíciles sin desconocer los intereses de las partes.

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 La brújula del diálogo en el caso La Esperanza

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        AcordionA.activ(tipo="a" clase-tarjeta="tarjeta tarjeta--azull").mb-0
          .row.justify-content-center.align-items-center(titulo="Generar confianza")
            .col-lg-11
              .row.justify-content-center.align-items-center.mb-0
                .col-lg-6.mb-lg-0.mb-4
                  p.mb-0 En el caso La Esperanza, este foco se relaciona con el reconocimiento de las afectaciones, el establecimiento de reglas para la conversación y la definición de la información que será compartida. La atención a estas condiciones puede contribuir a mejorar la disposición de los actores para participar en el diálogo.
                .col-lg-6.col-md-8.col-10
                  img(src='@/assets/curso/tema6/9.png')
          .row.justify-content-center.align-items-center(titulo="Focalizar el conflicto")
            .col-lg-11
              .row.justify-content-center.align-items-center.mb-0
                .col-lg-6.mb-lg-0.mb-4
                  p.mb-0 Este foco permite diferenciar los asuntos relacionados con contratación, deterioro de la vía y participación de proveedores locales. Su reconocimiento facilita la organización de una agenda que permita examinar cada tema de acuerdo con las necesidades de los actores y las competencias correspondientes.
                .col-lg-6.col-md-8.col-10
                  img(src='@/assets/curso/tema6/10.png')
          .row.justify-content-center.align-items-center(titulo="Liberar tensiones")
            .col-lg-11
              .row.justify-content-center.align-items-center.mb-0
                .col-lg-6.mb-lg-0.mb-4
                  p.mb-0 El reconocimiento de las emociones presentes, la escucha, el parafraseo y la autorregulación contribuyen a reducir respuestas defensivas y condiciones que pueden intensificar la confrontación. En una situación de bloqueo, estas habilidades resultan relevantes para recuperar posibilidades de comunicación.
                .col-lg-6.col-md-8.col-10
                  img(src='@/assets/curso/tema6/11.png')
          .row.justify-content-center.align-items-center(titulo="Decantar el diálogo")
            .col-lg-11
              .row.justify-content-center.align-items-center.mb-0
                .col-lg-6.mb-lg-0.mb-4
                  p.mb-0 La organización de la información permite distinguir coincidencias, diferencias, alternativas y asuntos pendientes. También facilita identificar posibles compromisos y reconocer cuáles aspectos requieren información adicional antes de avanzar hacia acuerdos.
                .col-lg-6.col-md-8.col-10
                  img(src='@/assets/curso/tema6/12.png')
          .row.justify-content-center.align-items-center(titulo="Habilidades blandas")
            .col-lg-11
              .row.justify-content-center.align-items-center.mb-0
                .col-lg-6.mb-lg-0.mb-4
                  p.mb-0 La escucha activa, la comunicación asertiva, la autorregulación y la argumentación respetuosa favorecen la expresión de preocupaciones y desacuerdos sin descalificar a los participantes. Estas habilidades intervienen de manera transversal durante las conversaciones y la construcción de alternativas.
                .col-lg-6.col-md-8.col-10
                  img(src='@/assets/curso/tema6/13.png')
          .row.justify-content-center.align-items-center(titulo="Condiciones para la participación y la gestión de inconformidades")
            .col-lg-11
              .row.justify-content-center.align-items-center.mb-0
                .col-lg-6.mb-lg-0.mb-4
                  p.mb-0 En contextos productivos con participación comunitaria, los mecanismos de relacionamiento permiten reconocer preocupaciones, intercambiar información y dar seguimiento a los asuntos planteados por las personas afectadas. La International Finance Corporation (IFC, 2007) destaca la importancia de la participación de los actores interesados, la divulgación de información y los mecanismos de gestión de reclamaciones como elementos de una relación continua entre proyectos y comunidades
                .col-lg-6.col-md-8.col-10
                  img(src='@/assets/curso/tema6/14.png')

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema6/15.png')
      .col-lg-8
        p.mb-3 En el caso La Esperanza, estos referentes permiten reconocer la necesidad de establecer canales de comunicación que faciliten el tratamiento de las inquietudes relacionadas con contratación, proveedores y afectaciones territoriales. Sin embargo, la existencia o ausencia de mecanismos específicos debe verificarse, porque el escenario presentado no proporciona información suficiente para determinar cuáles se encuentran implementados.
        p.mb-0 La gestión de inconformidades no sustituye los mecanismos legales o institucionales aplicables a las relaciones laborales y a las controversias territoriales. Su utilidad consiste en facilitar la recepción, el análisis y el seguimiento de preocupaciones, respetando las competencias de cada actor y las garantías correspondientes.
    
    p.mb-0(data-aos="fade-left") El fortalecimiento de estos mecanismos puede contribuir a que las preocupaciones sean reconocidas antes de alcanzar niveles mayores de confrontación. Asimismo, favorece la continuidad del relacionamiento entre los participantes, incluso cuando no todas las diferencias se resuelven durante un mismo encuentro.


    separador
    #t_6_2.titulo-segundo.mb-5
      h2 6.2 Construcción y valoración de alternativas de concertación
      
    .row.justify-content-center.align-items-center(data-aos="fade-right").mb-5
      .col-lg-12
        .bloque-texto-g.color-tt.p-3.p-lg-5.p-md-4
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/tema6/16.png')})`}"
          )
          .bloque-texto-g__texto.p-lg-5.p-4
            p.mb-0 La concertación requiere pasar de las posiciones iniciales a la comprensión de los intereses que las sustentan. En este caso, las demandas pueden relacionarse con empleo, estabilidad, oportunidades económicas, reconocimiento territorial, continuidad de la operación y manejo de impactos. Identificar estos intereses permite ampliar el campo de posibilidades y construir alternativas que no se limiten a aceptar o rechazar las demandas iniciales (Cascón Soriano, 2001; FIP y NIR, 2025).

    p.mb-5(data-aos="fade-left") Entre las opciones que podrían ser objeto de análisis y concertación, según su viabilidad, se encuentran mecanismos de acceso a oportunidades laborales para perfiles disponibles, acciones de formación para atender brechas de cualificación, criterios transparentes de participación de proveedores, alternativas institucionales frente a las afectaciones de la vía y mecanismos periódicos de seguimiento. Ninguna opción debe asumirse automáticamente como solución: antes de convertirse en compromiso debe revisarse su viabilidad normativa, técnica, económica, institucional, temporal y social, así como la competencia real de los actores para ejecutarla.

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Del reconocimiento de intereses a la construcción de alternativas

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema6/17.png')
      .col-lg-7
        .row.g-0.mb-4
          .col-lg-auto.d-none.d-lg-block
            img.img-t.d-block(src='@/assets/curso/tema6/18.svg')
          .col.ps-lg-3
            p.mb-0 La construcción de alternativas requiere identificar la relación entre las preocupaciones expresadas y las necesidades que pueden encontrarse detrás de ellas. Esta relación permite reconocer que una misma situación puede involucrar diferentes intereses y que las opciones de solución deben examinarse teniendo en cuenta las posibilidades de participación de los actores.
        p.mb-0 En el campo La Esperanza, la preocupación por la contratación de personal externo se relaciona con las oportunidades laborales disponibles en el territorio. Sin embargo, para valorar posibles alternativas es necesario conocer las características de los perfiles requeridos, las capacidades de los trabajadores interesados y las condiciones aplicables a los procesos de vinculación. Sin esta información, no sería posible determinar qué medidas pueden implementarse.

    p.mb-5(data-aos="fade-left") La participación de proveedores locales constituye otro asunto que requiere análisis. Las posibilidades de concertación dependen de las necesidades de contratación de bienes o servicios, las condiciones técnicas y administrativas y los criterios establecidos para la selección de proveedores. De esta manera, el reconocimiento de las oportunidades económicas del territorio debe articularse con las condiciones reales de la operación.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-8
        p.mb-4 Por otra parte, las inconformidades relacionadas con el deterioro de la vía requieren identificar las afectaciones manifestadas y las responsabilidades institucionales que correspondan. Antes de asumir compromisos sobre mantenimiento, intervención o recuperación de infraestructura, resulta necesario establecer las competencias de los actores involucrados y las condiciones técnicas y normativas aplicables.
        .bg1.p-4.mb-0
          p.mb-4.mx-lg-2 La valoración de estos asuntos permite comprender que una alternativa no debe definirse únicamente por su aceptación inicial. También necesita información suficiente, condiciones de viabilidad, identificación de responsables y mecanismos que permitan verificar los compromisos acordados.
          p.mb-0.mx-lg-2 La negociación basada en intereses contribuye a esta revisión porque permite examinar diferentes opciones antes de adoptar una decisión. Desde el enfoque de Fisher et al. (1991), la generación de alternativas de beneficio mutuo y el empleo de criterios objetivos favorecen la búsqueda de acuerdos que no dependan exclusivamente de las posiciones iniciales de las partes.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema6/19.png')

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Alternativas de concertación en el campo La Esperanza

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-3.d-none.d-lg-block
        img(src='@/assets/curso/tema6/20.png')
      .col-lg-9
        TabsA.color-acento-botones.mb-0
          .tarjeta.color-a.p-4(titulo="Oportunidades laborales")
            .row.justify-content-center.align-items-center
              .col-lg-12 
                p.mb-0 #[b Situación relacionada:] inconformidad por la incorporación de personal técnico de otras regiones.
                p.mb-0 #[b Alternativa para analizar:] mecanismos de acceso a oportunidades laborales para perfiles disponibles.
                p.mb-0 #[b Condiciones de valoración:] disponibilidad de oportunidades, perfiles requeridos, capacidades de los trabajadores interesados, criterios de vinculación y competencias de los responsables.
                p.mb-0 #[b Reflexión:] la posibilidad de incorporar trabajadores locales requiere reconocer tanto los intereses de la población como las condiciones de contratación de la operación.
          .tarjeta.color-a.p-4(titulo="Formación y cualificación")
            .row.justify-content-center.align-items-center
              .col-lg-12 
                p.mb-0 #[b Situación relacionada:] expectativas de contratación y oportunidades de desarrollo laboral.
                p.mb-0 #[b Alternativa para analizar:] acciones de formación para atender brechas de cualificación.
                p.mb-0 #[b Condiciones de valoración:] necesidades de formación, perfiles requeridos, recursos disponibles, posibilidades de articulación institucional y plazos de ejecución.
                p.mb-0 #[b Reflexión:] la formación puede considerarse como una alternativa para fortalecer capacidades, pero su pertinencia depende de las necesidades identificadas y de las condiciones para su implementación.
          .tarjeta.color-a.p-4(titulo="Participación de proveedores locales")
            .row.justify-content-center.align-items-center
              .col-lg-12 
                p.mb-0 #[b Situación relacionada:] inconformidad frente a las oportunidades de participación de proveedores del territorio.
                p.mb-0 #[b Alternativa para analizar:] criterios transparentes de participación de proveedores.
                p.mb-0 #[b Condiciones de valoración:] necesidades de bienes y servicios, requisitos técnicos, procedimientos de selección, capacidades disponibles y disposiciones aplicables.
                p.mb-0 #[b Reflexión:] la transparencia en los criterios de participación permite examinar las oportunidades económicas sin asumir compromisos que desconozcan las condiciones técnicas y normativas de contratación.
          .tarjeta.color-a.p-4(titulo="Afectaciones de la vía")
            .row.justify-content-center.align-items-center
              .col-lg-12 
                p.mb-0 #[b Situación relacionada:] preocupaciones por el deterioro de una vía del territorio.
                p.mb-0 #[b Alternativa para analizar:] alternativas institucionales frente a las afectaciones de la vía.
                p.mb-0 #[b Condiciones de valoración:] identificación de las afectaciones, competencias institucionales, información técnica, disponibilidad de recursos y procedimientos aplicables.
                p.mb-0 #[b Reflexión:] la atención de una afectación territorial requiere establecer responsabilidades antes de formalizar compromisos de intervención.
          .tarjeta.color-a.p-4(titulo="Afectaciones de la vía")
            .row.justify-content-center.align-items-center
              .col-lg-12 
                p.mb-0 #[b Situación relacionada:] deterioro de la confianza y dificultades de comunicación entre los actores.
                p.mb-0 #[b Alternativa para analizar:] mecanismos periódicos de seguimiento.
                p.mb-0 #[b Condiciones de valoración:] representantes participantes, periodicidad, información disponible, responsables del seguimiento y medios de registro de los compromisos.
                p.mb-0 #[b Reflexión:] la continuidad de los espacios de diálogo permite revisar avances y dificultades, incluso cuando algunos asuntos todavía no cuentan con una solución definitiva.

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Valoración de las condiciones de viabilidad

    .row.justify-content-center.align-items-center.mb-4(data-aos="fade-right")
      .col-lg-8
        p.mb-4 Las alternativas identificadas deben examinarse a partir de las dimensiones de viabilidad desarrolladas en el apartado anterior. Esta revisión permite distinguir las opciones que cuentan con condiciones suficientes para su implementación de aquellas que requieren información adicional, ajustes o decisiones de actores con competencias específicas.
        p.mb-4 La viabilidad normativa permite determinar si una medida se ajusta al marco jurídico correspondiente. La viabilidad técnica examina los conocimientos, procedimientos y recursos necesarios; la económica se relaciona con la disponibilidad de financiación; y la institucional permite identificar las competencias de los responsables. Las dimensiones temporal y social consideran, respectivamente, los plazos requeridos y las condiciones de participación y aceptación de los actores involucrados.
        p.mb-0 En el caso La Esperanza, estos criterios deben aplicarse de acuerdo con las características de cada alternativa. Las medidas relacionadas con contratación laboral pueden requerir información diferente de la necesaria para examinar una intervención sobre la vía. Asimismo, las acciones de formación y los mecanismos de seguimiento deben analizarse considerando los recursos, las responsabilidades y los tiempos que correspondan.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema6/21.png')

    p.mb-5(data-aos="fade-left") La valoración no implica descartar automáticamente una propuesta cuando presenta restricciones. También puede permitir reconocer aspectos susceptibles de ajuste, necesidades de articulación institucional o condiciones que deben resolverse antes de formalizar compromisos. Esta perspectiva contribuye a mantener abiertas las posibilidades de concertación sin generar expectativas de cumplimiento que no estén respaldadas por información suficiente.

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Criterios para valorar las alternativas del caso

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        SlyderB.slib(:datos="datosSlyder").bg4.p-lg-5.p-4

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Corresponsabilidad y distribución de compromisos

    .row.justify-content-center.align-items-center.mb-4(data-aos="fade-left")
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema6/28.png')
      .col-lg-8
        p.mb-3 La construcción de acuerdos requiere identificar las responsabilidades que pueden asumir los distintos actores. En el campo La Esperanza, la empresa, la firma contratista, los trabajadores, las organizaciones representativas, los líderes comunitarios y las instituciones competentes pueden desempeñar funciones diferenciadas de acuerdo con su participación en el conflicto.
        p.mb-0 La corresponsabilidad no implica asignar obligaciones idénticas a todos los participantes. Cada compromiso debe corresponder con las competencias, capacidades y posibilidades reales de quien lo asume. Por ejemplo, una medida relacionada con información sobre oportunidades laborales debe diferenciarse de una intervención sobre infraestructura vial, porque ambas pueden involucrar responsables, procedimientos y recursos distintos.
        p.mb-0 Esta distribución permite evitar acuerdos que dependan exclusivamente de un actor o que atribuyan responsabilidades a participantes que no cuentan con facultades para ejecutarlas. También facilita identificar cuáles compromisos pueden adelantarse conjuntamente y cuáles requieren decisiones institucionales independientes.
    
    p.mb-5(data-aos="fade-right") La claridad sobre las responsabilidades constituye una condición importante para la confianza entre las partes. Cuando los compromisos identifican acciones verificables y responsables definidos, resulta más sencillo reconocer avances, comunicar dificultades y establecer ajustes durante la implementación.

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 De la concertación a la formalización del pacto

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-8
        p.mb-3 Una vez analizadas las alternativas, la formulación de una propuesta puede avanzar hacia la organización de un pacto de convivencia y concertación. Este documento permite reunir la situación problemática, los actores participantes, los objetivos, los compromisos, las acciones conjuntas, las condiciones de viabilidad y los mecanismos de seguimiento.
        p.mb-0 En el campo La Esperanza, la estructuración de un pacto requiere reconocer que las preocupaciones laborales, territoriales y productivas no necesariamente se resuelven mediante una única medida. Por ello, una propuesta puede contemplar diferentes compromisos articulados, siempre que sus responsables, plazos y condiciones de cumplimiento se encuentren debidamente definidos.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema6/29.png')
    
    .row.justify-content-center.align-items-center.mb-4(data-aos="fade-right")
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema6/30.png')
      .col-lg-8
        p.mb-3 La formalización debe considerar las posibilidades reales de los participantes para asumir obligaciones. Los compromisos relacionados con información, contratación, formación, proveedores o afectaciones territoriales necesitan sustentarse en las competencias de los responsables y en las condiciones de implementación correspondientes.
        p.mb-0 La identificación de los mecanismos de seguimiento permite establecer cómo se revisarán los avances y cómo se atenderán las dificultades. La Organización Internacional del Trabajo destaca la importancia del seguimiento conjunto y de los procedimientos acordados para resolver problemas relacionados con la aplicación de los acuerdos colectivos. Este referente ofrece orientaciones útiles para estructurar mecanismos de revisión en otros procesos de concertación, respetando sus diferencias jurídicas (ILO, 2015).
    
    p.mb-5(data-aos="fade-left") El pacto también debe permitir registrar los asuntos pendientes y las condiciones que todavía requieren verificación. La existencia de diferencias no resueltas no impide necesariamente mantener espacios de conversación, siempre que los participantes reconozcan los temas por tratar, los responsables de aportar información y los mecanismos para continuar el análisis.

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Integración del análisis: del conflicto al pacto de concertación

    p.mb-5(data-aos="fade-left") El caso La Esperanza permite integrar los aprendizajes del componente mediante una lectura que relaciona la comprensión del conflicto con la formulación de una propuesta viable, corresponsable y susceptible de seguimiento. Los elementos desarrollados a lo largo del proceso permiten reconocer cómo se articulan el análisis de la situación, la participación de los actores, las habilidades comunicativas y la construcción de compromisos.

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Del conflicto al pacto de concertación

    .row.justify-content-center.align-items-center.mb-lg-5.mb-4(data-aos="fade-left")
      .col-lg-8
        AcordionA.press(tipo="b" clase-tarjeta="tarjeta tarjeta--grey")
          .row.align-items-center(titulo="Comprensión del conflicto")
            .col-lg-12
              p.mb-0 La lectura inicial permite diferenciar hechos, percepciones, posiciones e intereses. En el campo La Esperanza, esta distinción contribuye a reconocer la información disponible, las preocupaciones expresadas y los asuntos que requieren verificación antes de formular alternativas.
          .row.align-items-center(titulo="Reconocimiento de los actores")
            .col-lg-12
              p.mb-0 El mapeo permite identificar a los participantes, sus intereses, capacidades, preocupaciones y aportes posibles. La participación de cada actor debe relacionarse con las competencias y responsabilidades que correspondan a la situación.
          .row.align-items-center(titulo="Aplicación de la brújula del diálogo")
            .col-lg-12
              p.mb-0 Los cinco focos permiten reconocer las condiciones que requieren mayor atención durante el proceso de concertación. La confianza, la focalización del conflicto, el manejo de las tensiones, la organización del diálogo y las habilidades blandas pueden combinarse o retomarse según la evolución de la controversia.
          .row.align-items-center(titulo="Construcción y valoración de alternativas")
            .col-lg-12
              p.mb-0 La identificación de intereses permite formular diferentes opciones de solución. Su valoración requiere considerar las condiciones normativas, técnicas, económicas, institucionales, temporales y sociales, así como las posibilidades de ajuste y las responsabilidades de los participantes.
          .row.align-items-center(titulo="Estructuración del pacto")
            .col-lg-12
              p.mb-0 La selección o integración de alternativas permite organizar una propuesta de concertación que establezca objetivos, compromisos, responsables, plazos, indicadores, fuentes de verificación, mecanismos de gobernanza y procedimientos de ajuste.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema6/31.png')

    p.mb-5(data-aos="fade-right") La articulación de estos elementos permite reconocer que una propuesta debe atender los intereses de los distintos actores y prever condiciones para mantener el diálogo cuando alguna alternativa inicialmente considerada resulte inviable.

    .tit.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Criterios para revisar la consistencia de una propuesta

    p.mb-4(data-aos="fade-right") Una propuesta de concertación requiere coherencia entre el problema identificado, los intereses de los actores, las alternativas seleccionadas y los compromisos asumidos. La revisión de estos elementos permite reconocer si existen condiciones suficientes para su implementación o si todavía se necesitan aclaraciones y ajustes.

    p.mb-5(data-aos="fade-left") La verificación no debe limitarse a comprobar la existencia de un documento. También resulta necesario examinar la correspondencia entre las decisiones acordadas y las capacidades de ejecución, la distribución de responsabilidades, las evidencias de cumplimiento y los mecanismos de seguimiento.

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Criterios de consistencia para una propuesta de concertación

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        AcordionA.activ(tipo="a" clase-tarjeta="tarjeta tarjeta--azull").mb-0
          .row.justify-content-center.align-items-center(titulo="Análisis de la situación problemática")
            .col-lg-11
              .row.justify-content-center.align-items-center.mb-0
                .col-lg-6.mb-lg-0.mb-4
                  ul.lista-ul
                    li.d-flex.mb-0 
                      i.lista-ul__vineta
                      p.mb-0 La situación problemática se describe mediante hechos    verificables, evitando juicios o descalificaciones.
                    li.d-flex.mb-0 
                      i.lista-ul__vineta
                      p.mb-0 Se diferencian hechos, percepciones, posiciones e intereses relevantes para el análisis.
                    li.d-flex.mb-0 
                      i.lista-ul__vineta
                      p.mb-0 Los actores se encuentran identificados de acuerdo con sus roles, intereses, necesidades, recursos o capacidades.
                .col-lg-6.col-md-8.col-10
                  img(src='@/assets/curso/tema6/32.png')
          .row.justify-content-center.align-items-center(titulo="Objetivos y alternativas de concertación")
            .col-lg-11
              .row.justify-content-center.align-items-center.mb-0
                .col-lg-6.mb-lg-0.mb-4
                  ul.lista-ul
                    li.d-flex.mb-0 
                      i.lista-ul__vineta
                      p.mb-0 El objetivo de concertación responde al problema y expresa con claridad el resultado que se busca alcanzar.
                    li.d-flex.mb-0 
                      i.lista-ul__vineta
                      p.mb-0 Las alternativas propuestas consideran los intereses legítimos de los actores involucrados.
                    li.d-flex.mb-0 
                      i.lista-ul__vineta
                      p.mb-0 La alternativa seleccionada ha sido revisada desde criterios de viabilidad normativa, técnica, económica, institucional, temporal y social.
                .col-lg-6.col-md-8.col-10
                  img(src='@/assets/curso/tema6/33.png')
          .row.justify-content-center.align-items-center(titulo="Compromisos y corresponsabilidad")
            .col-lg-11
              .row.justify-content-center.align-items-center.mb-0
                .col-lg-6.mb-lg-0.mb-4
                  ul.lista-ul
                    li.d-flex.mb-0 
                      i.lista-ul__vineta
                      p.mb-0 Los compromisos indican acciones concretas, responsables, plazos y evidencias de cumplimiento.
                    li.d-flex.mb-0 
                      i.lista-ul__vineta
                      p.mb-0 Las responsabilidades se distribuyen de acuerdo con las competencias y capacidades de los actores.
                .col-lg-6.col-md-8.col-10
                  img(src='@/assets/curso/tema6/34.png')
          .row.justify-content-center.align-items-center(titulo="Seguimiento y gobernanza")
            .col-lg-11
              .row.justify-content-center.align-items-center.mb-0
                .col-lg-6.mb-lg-0.mb-4
                  ul.lista-ul
                    li.d-flex.mb-0 
                      i.lista-ul__vineta
                      p.mb-0 Se establecen indicadores y fuentes de verificación relacionados con los compromisos.
                    li.d-flex.mb-0 
                      i.lista-ul__vineta
                      p.mb-0 Se define una instancia o mecanismo de gobernanza para realizar el seguimiento del acuerdo.
                    li.d-flex.mb-0 
                      i.lista-ul__vineta
                      p.mb-0 Se establece un procedimiento para revisar dificultades, incumplimientos o ajustes justificados.
                .col-lg-6.col-md-8.col-10
                  img(src='@/assets/curso/tema6/35.png')
          .row.justify-content-center.align-items-center(titulo="Comunicación y referentes normativos")
            .col-lg-11
              .row.justify-content-center.align-items-center.mb-0
                .col-lg-6.mb-lg-0.mb-4
                  ul.lista-ul
                    li.d-flex.mb-0 
                      i.lista-ul__vineta
                      p.mb-0 La propuesta emplea un lenguaje claro, respetuoso y orientado a la construcción de acuerdos.
                    li.d-flex.mb-0 
                      i.lista-ul__vineta
                      p.mb-0 Las referencias normativas aplicables han sido verificadas en fuentes oficiales y vigentes.
                .col-lg-6.col-md-8.col-10
                  img(src='@/assets/curso/tema6/36.png')

    p.mb-5(data-aos="fade-right") El conjunto de criterios permite relacionar los aspectos técnicos de la propuesta con las condiciones necesarias para su cumplimiento. Su lectura favorece una comprensión integral de la concertación, en la que el reconocimiento de los intereses y la construcción de acuerdos deben complementarse con medidas de viabilidad, corresponsabilidad y seguimiento.

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Reflexión sobre la continuidad del diálogo

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema6/37.png')
      .col-lg-8
        p.mb-3 El análisis del campo La Esperanza permite reconocer que la solución constructiva de un conflicto no depende únicamente de la selección de una alternativa. También intervienen la calidad de la comunicación, la confianza entre los actores, la disponibilidad de información y las condiciones institucionales para asumir y cumplir compromisos.
        p.mb-0 Cuando una alternativa inicialmente propuesta presenta restricciones, la continuidad del diálogo permite examinar posibilidades de ajuste, reconocer otras opciones y revisar las condiciones necesarias para su implementación. De esta manera, la identificación de dificultades no implica necesariamente el cierre de las conversaciones, sino que puede dar lugar a nuevas valoraciones y decisiones compartidas. 

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-8
        p.mb-3 Las habilidades personales también cumplen un papel importante. La escucha activa, la empatía, la autorregulación y la comunicación asertiva contribuyen a reconocer preocupaciones y expresar diferencias de manera respetuosa. El autoconocimiento permite, además, identificar tendencias de actuación que pueden favorecer o dificultar el relacionamiento durante las conversaciones.
        p.mb-0 La concertación se fortalece cuando los participantes comprenden que la construcción de acuerdos requiere tanto capacidades técnicas como habilidades de relacionamiento. Formular propuestas implica reconocer las necesidades de los actores, valorar opciones de manera responsable y establecer compromisos que puedan verificarse durante su implementación.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema6/38.png')

    p.mb-0(data-aos="fade-left") El caso integrador permite comprender que el diálogo social no debe limitarse a responder a una situación de crisis. La participación, el intercambio oportuno de información, la cooperación y el seguimiento de compromisos también pueden contribuir a prevenir nuevas tensiones y fortalecer las relaciones entre los actores del ámbito sociolaboral (OIT, 2025; FIP y NIR, 2025).


</template>

<script>
export default {
  name: 'Tema6',
  data: () => ({
    datosSlyder: [
      {
        titulo: 'Viabilidad normativa',
        texto: `
        <b>Aspecto de análisis:</b><br>
        correspondencia de la alternativa con las disposiciones y procedimientos aplicables.
        <br><br>
        <b>Aplicación al caso:</b><br>
        revisión de las condiciones legales relacionadas con contratación, participación de proveedores, gestión de afectaciones territoriales y competencias institucionales.
        `,
        imagen: '@/assets/curso/tema6/22.png',
      },
      {
        titulo: 'Viabilidad técnica',
        texto: `
        <b>Aspecto de análisis:</b><br>
        disponibilidad de conocimientos, procedimientos, capacidades y condiciones técnicas para ejecutar la alternativa.
        <br><br>
        <b>Aplicación al caso:</b><br>
        identificación de perfiles laborales requeridos, necesidades de cualificación, capacidades de proveedores e información técnica relacionada con las afectaciones de la vía.
        `,
        imagen: '@/assets/curso/tema6/23.png',
      },
      {
        titulo: 'Viabilidad económica',
        texto: `
        <b>Aspecto de análisis:</b><br>
        recursos necesarios para implementar los compromisos y posibilidades de financiación.
        <br><br>
        <b>Aplicación al caso:</b><br>
        revisión de los recursos que podrían requerir las medidas laborales, las acciones de formación, las alternativas institucionales y los mecanismos de seguimiento.
        `,
        imagen: '@/assets/curso/tema6/24.png',
      },
      {
        titulo: 'Viabilidad institucional',
        texto: `
        <b>Aspecto de análisis:</b><br>
        competencias y responsabilidades de los actores que participarían en la ejecución de la alternativa.
        <br><br>
        <b>Aplicación al caso:</b><br>
        diferenciación entre los compromisos que podrían asumir la empresa y la contratista y aquellos que requieren intervención de autoridades o entidades competentes.
        `,
        imagen: '@/assets/curso/tema6/25.png',
      },
      {
        titulo: 'Viabilidad temporal',
        texto: `
        <b>Aspecto de análisis:</b><br>
        plazos y condiciones de ejecución de las acciones previstas.
        <br><br>
        <b>Aplicación al caso:</b><br>
        reconocimiento de las medidas que podrían implementarse en diferentes momentos, de acuerdo con sus requisitos, recursos y procedimientos.
        `,
        imagen: '@/assets/curso/tema6/26.png',
      },
      {
        titulo: 'Viabilidad social',
        texto: `
        <b>Aspecto de análisis:</b><br>
        reconocimiento de intereses, necesidades, afectaciones y condiciones de participación de los actores.
        <br><br>
        <b>Aplicación al caso:</b><br>
        consideración de las preocupaciones de trabajadores, comunidad, empresa y demás participantes durante la valoración de las propuestas.
        `,
        imagen: '@/assets/curso/tema6/27.png',
      },
    ],
  }),
}
</script>

<style lang="sass"></style>
