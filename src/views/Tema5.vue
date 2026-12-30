<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 5
      h1 Del análisis a la concertación: formulación de propuestas

    .row.mb-5(data-aos="fade-right")
      .col-lg-12
        img(src='@/assets/curso/tema5/1.png')

    p.mb-5(data-aos="fade-left") Formular una propuesta de concertación implica transformar el análisis del conflicto y las capacidades desarrolladas para el diálogo en alternativas organizadas, viables y susceptibles de seguimiento. Este proceso requiere reconocer los intereses y necesidades de los actores, identificar puntos de encuentro y construir opciones que permitan avanzar desde las posiciones iniciales hacia compromisos concretos. La transformación constructiva del conflicto supone precisamente desarrollar capacidades para analizar sus componentes y generar alternativas frente a las diferencias (Cascón Soriano, 2001; Jares, 1999).

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema5/2.png')
      .col-lg-8
        p.mb-3 En el ámbito sociolaboral, la formulación de propuestas también requiere considerar las condiciones institucionales, productivas y territoriales que inciden en la controversia. Las experiencias de diálogo promovidas en el marco del Swedish Workplace Programme destacan la confianza, la cooperación y la corresponsabilidad como elementos relevantes para construir relaciones de valor y soluciones sostenibles entre los actores (FIP y NIR, 2025; Pontificia Universidad Javeriana y NIR, 2024).
        p.mb-3 Una propuesta de concertación debe responder a una situación concreta y traducir el diálogo en elementos verificables. Por ello, además de identificar el problema, debe precisar objetivos, alternativas, compromisos, responsables, plazos y mecanismos de seguimiento. De esta manera, la concertación no culmina con la expresión de voluntades, sino que se proyecta hacia la implementación y revisión de los acuerdos alcanzados.
        p.mb-0 La formulación de acuerdos no debe entenderse únicamente como la redacción de un documento final. La Organización Internacional del Trabajo señala que los procesos de negociación pueden abarcar etapas previas de intercambio de información, consulta y valoración conjunta, así como la implementación de los acuerdos alcanzados. Esta perspectiva permite comprender la concertación como un proceso que articula preparación, participación, construcción de alternativas y cumplimiento de compromisos (OIT, 2025). 

    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Figura 1.
          | Proceso de formulación de propuestas de concertación 
        img(src='@/assets/curso/tema5/3.png', alt='Infografía de seis etapas: análisis del conflicto, actores e intereses, alternativas, viabilidad, compromisos y seguimiento.')     


    separador
    #t_5_1.titulo-segundo.mb-5
      h2 5.1 Mapeo de actores, intereses y construcción de compromisos
    
    .row.justify-content-center.align-items-center(data-aos="fade-right").mb-5
      .col-lg-12
        .bloque-texto-g.color-tt.p-3.p-lg-5.p-md-4
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/tema5/4.png')})`}"
          )
          .bloque-texto-g__texto.p-lg-5.p-4
            p.mb-0 El mapeo de actores permite reconocer quiénes intervienen directamente en una situación, quiénes resultan afectados, quiénes pueden contribuir a su transformación y quiénes cuentan con capacidad para tomar decisiones. Este análisis no debe limitarse a enumerar personas u organizaciones; requiere comprender sus intereses, necesidades, recursos, capacidades y posibles aportes al proceso de concertación. En el diálogo sociolaboral, esta lectura resulta especialmente relevante por la interacción entre empleadores, trabajadores, Estado y, según el contexto, comunidades y otros actores sociales (OIT, 2025).
    
    p.mb-4(data-aos="fade-right") Reconocer los intereses que sustentan las posiciones permite ampliar las posibilidades de solución. Asimismo, identificar los recursos y capacidades disponibles facilita establecer qué puede aportar cada actor a la construcción del acuerdo. El mapeo se convierte así en una herramienta para pasar de la descripción del conflicto a la formulación de alternativas basadas en participación, corresponsabilidad y reconocimiento de intereses legítimos (Cascón Soriano, 2001; FIP y NIR, 2025).

    p.mb-5(data-aos="fade-left") Además de reconocer los intereses, el análisis debe considerar la capacidad real de intervención de cada actor. Participar en una conversación no implica necesariamente contar con atribuciones para asumir compromisos institucionales, laborales o económicos. Por ello, resulta pertinente diferenciar entre los actores que presentan necesidades, quienes disponen de información, quienes pueden facilitar el diálogo y quienes tienen competencia para adoptar decisiones. Esta distinción contribuye a construir acuerdos acordes con las responsabilidades de sus participantes (International Labour Organization [ILO], 2013).

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Actores para la construcción de propuestas de concertación

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-3.d-none.d-lg-block
        img(src='@/assets/curso/tema5/5.png')
      .col-lg-9
        TabsA.color-acento-botones.mb-0
          .tarjeta.color-a.p-4(titulo="Empleador/empresa")
            .row.justify-content-center.align-items-center
              .col-lg-12 
                p.mb-0 #[b Intereses y necesidades:] continuidad de la operación, productividad, sostenibilidad y cumplimiento.
                p.mb-0 #[b Recursos o capacidades:] información operativa, capacidad de decisión, contratación y recursos.
                p.mb-0 #[b Preocupaciones frente al conflicto:] interrupción de la operación, costos, reputación o inviabilidad técnica de determinadas propuestas.
                p.mb-0 #[b Aporte posible a la concertación:] información, compromisos, inversión, ajustes de gestión y alternativas viables.
          .tarjeta.color-a.p-4(titulo="Trabajadores y sus organizaciones")
            .row.justify-content-center.align-items-center
              .col-lg-12 
                p.mb-0 #[b Intereses y necesidades:] trabajo digno, estabilidad, participación, garantías y reconocimiento de sus intereses.
                p.mb-0 #[b Recursos o capacidades:] representación, conocimiento del trabajo, experiencia y capacidad de propuesta.
                p.mb-0 #[b Preocupaciones frente al conflicto:] pérdida de empleo, exclusión, incumplimiento de compromisos o afectación de derechos.
                p.mb-0 #[b Aporte posible a la concertación:] propuestas, representación de intereses, seguimiento y canales de comunicación.
          .tarjeta.color-a.p-4(titulo="Comunidad")
            .row.justify-content-center.align-items-center
              .col-lg-12 
                p.mb-0 #[b Intereses y necesidades:] oportunidades, reconocimiento territorial, convivencia y manejo de impactos.
                p.mb-0 #[b Recursos o capacidades:] conocimiento del territorio, legitimidad social, redes y capacidad de participación.
                p.mb-0 #[b Preocupaciones frente al conflicto:] afectaciones sociales, ambientales o económicas y falta de participación.
                p.mb-0 #[b Aporte posible a la concertación:] identificación de necesidades, propuestas territoriales, seguimiento y cooperación.
          .tarjeta.color-a.p-4(titulo="Estado/instituciones")
            .row.justify-content-center.align-items-center
              .col-lg-12 
                p.mb-0 #[b Intereses y necesidades:] garantía de derechos, legalidad, participación y gobernabilidad.
                p.mb-0 #[b Recursos o capacidades:] competencias institucionales, información pública y capacidad de facilitación o mediación, según corresponda.
                p.mb-0 #[b Preocupaciones frente al conflicto:] escalamiento del conflicto, afectación de derechos o debilitamiento de la gobernabilidad.
                p.mb-0 #[b Aporte posible a la concertación:] garantías, orientación, facilitación, articulación institucional y seguimiento.

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Objetivos, actividades y compromisos

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-8
        p.mb-3 La formulación de una propuesta de concertación requiere traducir los intereses y alternativas identificados en objetivos y acciones concretas. Los objetivos expresan el cambio o resultado que las partes buscan alcanzar; las actividades determinan las acciones necesarias para lograrlo; y los compromisos precisan qué se hará, quién será responsable, en qué plazo y mediante qué evidencia podrá verificarse su cumplimiento. Esta concreción favorece que el diálogo se traduzca en acuerdos susceptibles de implementación y seguimiento (FIP y NIR, 2025; Pontificia Universidad Javeriana y NIR, 2024).
        p.mb-0 Un compromiso debe formularse de manera clara y verificable. Expresiones generales como “mejorar la comunicación” dificultan determinar posteriormente si se produjo un avance. En cambio, una formulación como “realizar una reunión mensual entre las partes, registrar los compromisos mediante acta y revisar su cumplimiento en la siguiente sesión” permite identificar responsables, periodicidad y evidencias. La construcción de acuerdos requiere, además, que las alternativas reconozcan los intereses y necesidades de los actores y favorezcan respuestas constructivas frente al conflicto (Cascón Soriano, 2001).
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema5/6.png')
      
    p.mb-5(data-aos="fade-right") La diferencia entre objetivos, actividades y compromisos resulta fundamental para organizar una propuesta. El objetivo establece el resultado esperado; las actividades describen las acciones previstas para alcanzarlo; y los compromisos formalizan las responsabilidades asumidas por las partes. En consecuencia, una propuesta puede incluir diversas actividades relacionadas con un mismo objetivo, siempre que sea posible identificar quién las ejecutará y cómo se comprobará su realización. Esta organización contribuye a que la implementación de los acuerdos pueda revisarse de manera conjunta (ILO, 2015).

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema5/7.png')
      .col-lg-8
        p.mb-4 La formulación de compromisos también debe considerar la capacidad efectiva de los responsables. Una acción puede ser deseable para los participantes y, sin embargo, requerir recursos, autorizaciones o condiciones que todavía no se encuentran disponibles. Por esta razón, precisar los responsables y las condiciones de cumplimiento permite distinguir entre un compromiso que puede ejecutarse y una alternativa que aún necesita revisión o concertación adicional.
        p.mb-0 Desde una perspectiva documental, la claridad de los compromisos facilita su interpretación posterior. Identificar las acciones acordadas, los responsables, los plazos y las evidencias evita que expresiones generales produzcan interpretaciones diferentes durante la implementación. Asimismo, favorece que el seguimiento se concentre en aspectos observables y no únicamente en la percepción de cumplimiento de las partes.
    
    p.mb-4(data-aos="fade-right") Estas precisiones son coherentes con las orientaciones de la OIT sobre aplicación de acuerdos colectivos, que destacan la participación conjunta de representantes de trabajadores y empleadores en el seguimiento y la resolución de dificultades durante su implementación (ILO, 2015).

    p.mb-5(data-aos="fade-left") La formulación de compromisos claros y verificables constituye un elemento fundamental en los procesos de concertación. Para conocer cómo una situación de inconformidad laboral puede abordarse mediante el reconocimiento de intereses y la construcción de acuerdos, explore el siguiente pódcast:

    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-right")
      .col-lg-12
        img(src='@/assets/curso/tema5/8.svg')
        .row.justify-content-center.g-0
          .col-lg-12
            .tarjeta.color-primario.p-4.rounded-0.h-100
              .tarjeta.bg-white.p-4.p-lg-5.h-100
                TarjetaAudio.color-acento-botones.mb-0(
                texto="Pódcast: del reclamo al acuerdo: compromisos que sí se pueden cumplir"
                :audio="require_src('@/assets/actividad/audio/PodcastCF1-11210058.mp3')"
              ).mb-0
                p.mb-0 


    separador
    #t_5_2.titulo-segundo.mb-5
      h2 5.2 Viabilidad, corresponsabilidad y seguimiento de acuerdos
      
    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .bloque-texto-g.bloque-texto-g--inverso.color-terciario.p-4.p-lg-5.mb-0
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/tema5/9.png')})`}"
          )
          .bloque-texto-g__texto.p-lg-5.p-4
            p.mb-0 Una alternativa construida mediante el diálogo debe ser analizada antes de convertirse en compromiso. Su viabilidad puede examinarse desde dimensiones normativas, técnicas, económicas, institucionales, temporales y sociales, considerando las competencias y capacidades reales de los actores. Una propuesta puede responder a una necesidad legítima y, al mismo tiempo, requerir ajustes cuando excede las atribuciones de quien debería ejecutarla o presenta restricciones que impiden su implementación.

    p.mb-5(data-aos="fade-right") La corresponsabilidad implica distribuir compromisos de acuerdo con las capacidades, competencias y posibilidades de participación de los actores, evitando que la sostenibilidad del acuerdo dependa exclusivamente de una de las partes. Las experiencias de diálogo sociolaboral documentadas en el marco del Swedish Workplace Programme resaltan la cooperación, la confianza y la construcción de relaciones de valor como elementos relevantes para fortalecer el relacionamiento y la búsqueda conjunta de soluciones (FIP y NIR, 2025; Pontificia Universidad Javeriana y NIR, 2024).

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema5/10.png')
      .col-lg-8
        p.mb-3 El análisis de viabilidad permite identificar las condiciones que deben cumplirse para ejecutar una alternativa. Desde la dimensión normativa se revisa su compatibilidad con las disposiciones aplicables; desde la técnica, la disponibilidad de conocimientos, procedimientos y capacidades; desde la económica, los recursos necesarios; desde la institucional, las competencias de los actores; desde la temporal, los plazos previstos; y desde la social, las necesidades e intereses de las personas involucradas. Estas dimensiones constituyen criterios de análisis que deben examinarse de manera articulada, teniendo en cuenta las particularidades de cada situación.
        p.mb-0 La valoración de alternativas también requiere distinguir entre las condiciones que pueden resolverse mediante ajustes y aquellas que impiden asumir un compromiso. Una propuesta puede necesitar modificaciones en sus actividades, responsables, recursos o plazos antes de alcanzar condiciones suficientes para su implementación. Por consiguiente, la revisión de viabilidad contribuye a evitar compromisos que posteriormente no puedan cumplirse y permite identificar qué aspectos requieren nuevas decisiones entre los actores.

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Análisis y mitigación de riesgos en las propuestas

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema5/11.png')
      .col-lg-7
        .row.g-0.mb-4
          .col-lg-auto.d-none.d-lg-block
            img.img-t.d-block(src='@/assets/curso/tema5/12.svg')
          .col.ps-lg-3
            p.mb-0 La evaluación de riesgos complementa el análisis de viabilidad, porque permite reconocer situaciones inciertas que podrían afectar el cumplimiento de los objetivos y compromisos. La norma ISO 31000:2018 plantea un enfoque de gestión del riesgo aplicable a diferentes organizaciones y contextos, basado en la identificación, el análisis, la evaluación y el tratamiento de los riesgos (International Organization for Standardization [ISO], 2018).
        p.mb-0 En una propuesta de concertación, el riesgo puede relacionarse con circunstancias que dificulten la ejecución de las acciones acordadas, como la insuficiencia de recursos, las limitaciones institucionales, los incumplimientos, las dificultades de coordinación o los cambios en las condiciones inicialmente previstas. Su identificación permite reconocer posibles consecuencias antes de que afecten el desarrollo del acuerdo.

    p.mb-4(data-aos="fade-right") En este proceso, los criterios de valoración deben establecerse considerando el contexto y los objetivos de la propuesta. La probabilidad de que ocurra una situación y la gravedad de sus consecuencias pueden utilizarse para orientar el análisis, aunque su aplicación depende de la metodología adoptada y de la información disponible. De esta manera, la evaluación contribuye a priorizar los riesgos que podrían comprometer la ejecución de los acuerdos.

    p.mb-5(data-aos="fade-left") La gestión del riesgo requiere seguimiento, porque las condiciones que afectan una propuesta pueden cambiar durante su implementación.

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Gestión de riesgos en propuestas de concertación

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-10
        PasosA.color-primario.mb-0(tipo="n")
          .row.justify-content-center.align-items-center.mb-0
            .col-lg-8
              h4 Identificación de riesgos
              p.mb-0 La identificación del riesgo consiste en reconocer las situaciones que podrían afectar el cumplimiento de los compromisos. En una propuesta de concertación, estas pueden relacionarse con limitaciones de recursos, dificultades de coordinación, incumplimientos o cambios en las condiciones previstas.
            .col-lg-4.cel
              figure
                img(src='@/assets/curso/tema5/13.svg')
          .row.justify-content-center.align-items-center.mb-0
            .col-lg-4.cel
              figure
                img(src='@/assets/curso/tema5/14.svg')
            .col-lg-8.text-start
              h4 Análisis de riesgos
              p.mb-0 El análisis considera las posibles causas y consecuencias de los riesgos identificados. También permite examinar las condiciones que podrían favorecer su ocurrencia y los efectos que tendrían sobre las actividades, los responsables y los compromisos establecidos.
          .row.justify-content-center.align-items-center.mb-0
            .col-lg-8
              h4 Evaluación de riesgos
              p.mb-0 La evaluación permite determinar cuáles riesgos requieren mayor atención, de acuerdo con criterios definidos para la situación. La probabilidad de ocurrencia y la gravedad de las consecuencias pueden utilizarse para orientar su valoración y priorizar las medidas necesarias.
            .col-lg-4.cel
              figure
                img(src='@/assets/curso/tema5/15.svg')
          .row.justify-content-center.align-items-center.mb-0
            .col-lg-4.cel
              figure
                img(src='@/assets/curso/tema5/16.svg')
            .col-lg-8.text-start
              h4 Tratamiento de riesgos
              p.mb-0 El tratamiento comprende la definición de medidas para modificar o controlar los riesgos identificados. Estas pueden orientarse a fortalecer la coordinación, precisar responsabilidades, revisar recursos, establecer mecanismos de comunicación o definir acciones de contingencia, de acuerdo con las capacidades de los actores involucrados.
        figcaption #[b Fuente:] Norma ISO 31000:2018. Gestión del riesgo - Directrices por International Organization for Standardization, 2018.

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Seguimiento, indicadores y gobernanza

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-8
        p.mb-4 La concertación no termina con la formulación o firma de un acuerdo. Es necesario establecer mecanismos que permitan verificar su implementación, identificar dificultades y realizar ajustes cuando existan circunstancias justificadas. La gobernanza del acuerdo determina quién convoca, quién registra los avances, con qué periodicidad se realiza el seguimiento, qué evidencias se revisan y cómo se gestionan los incumplimientos o modificaciones, fortaleciendo la transparencia y la corresponsabilidad entre los actores (FIP y NIR, 2025; Pontificia Universidad Javeriana y NIR, 2024).
        .bg1.p-4
          p.mb-0.mx-lg-2 Para ello pueden establecerse indicadores de gestión, como reuniones realizadas, participantes vinculados o compromisos ejecutados; e indicadores de resultado, como porcentaje de compromisos cumplidos o avance frente a las metas acordadas. Las actas, reportes, registros, certificados y documentos técnicos pueden constituirse en fuentes de verificación. El seguimiento debe incluir también un mecanismo para revisar plazos, responsabilidades o acciones cuando las condiciones que sustentaron el acuerdo se modifiquen.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema5/17.png')

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema5/18.png')
      .col-lg-8
        p.mb-3 La Organización Internacional del Trabajo destaca que la aplicación de los acuerdos requiere la participación de los representantes de las partes involucradas. En los procesos de negociación colectiva, el seguimiento conjunto facilita verificar lo acordado y abordar las dificultades que surjan durante su implementación. Aunque no todos los acuerdos de concertación tienen la naturaleza jurídica de una convención colectiva, este principio de cooperación ofrece una orientación útil para organizar su seguimiento (ILO, 2015).
        p.mb-0 Los mecanismos de seguimiento deben relacionarse con las características de los compromisos establecidos. Cuando se acuerdan actividades periódicas, es necesario identificar su frecuencia y las evidencias que permitan comprobar su realización. Cuando se establecen resultados esperados, resulta pertinente definir indicadores que permitan valorar los avances frente a las metas. Esta diferenciación contribuye a que el seguimiento no se limite a registrar reuniones, sino que también examine el cumplimiento de los resultados previstos.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-8
        p.mb-3 La gobernanza de un acuerdo, por su parte, permite establecer las responsabilidades relacionadas con su implementación y revisión. Definir quién convoca a los participantes, quién consolida la información, cómo se registran las decisiones y qué mecanismos se utilizarán para resolver dificultades favorece la continuidad del diálogo y la transparencia en el manejo de los compromisos.
        p.mb-0 Por ello, la formalización de un acuerdo debe contemplar tanto las acciones que se ejecutarán como las condiciones necesarias para verificar su cumplimiento. Cuando surgen modificaciones justificadas, el seguimiento permite identificar los ajustes requeridos, comunicarlos a las partes y registrar las decisiones correspondientes. De esta manera, el acuerdo mantiene su carácter de instrumento de concertación durante la implementación, no solamente en el momento de su formulación.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema5/19.png')


    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Construcción de un pacto de convivencia y concertación

    .row.justify-content-center.align-items-center.mb-4(data-aos="fade-left")
      .col-lg-8
        p.mb-3 La construcción de un pacto de convivencia y concertación permite integrar los elementos necesarios para formular una propuesta frente a una situación sociolaboral. Su estructura comprende la identificación del problema, el reconocimiento de los actores y sus intereses, la definición de objetivos y compromisos, el análisis de viabilidad y la determinación de mecanismos de seguimiento.
        p.mb-3 Para estructurar el pacto, inicialmente se identifica el problema central y se reconocen los actores involucrados, sus intereses y las condiciones del contexto. Posteriormente, se establece el objetivo de concertación y se formulan compromisos verificables. Cada compromiso requiere una revisión básica de viabilidad normativa, técnica, económica, institucional, temporal y social, de manera que las acciones propuestas correspondan con las capacidades y competencias de los responsables.
        p.mb-0 La estructuración del pacto se completa mediante la identificación de responsables, plazos, indicadores, fuentes de verificación y mecanismos de ajuste. La distribución de responsabilidades entre los actores debe relacionarse con los intereses identificados y con sus posibilidades reales de participación. De esta manera, el pacto constituye una herramienta para organizar acuerdos corresponsables y evitar que la concertación se reduzca al diligenciamiento de un formato.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema5/20.png')

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 3.
          | Plantilla de aplicación: pacto de convivencia y concertación
        .tabla-a.tab3.mb-0
          table
            thead
              tr
                th Sección
                th Contenido mínimo
            tbody
              tr
                td 1. Identificación y situación problemática.
                td Nombre del pacto; descripción objetiva del conflicto; antecedentes relevantes; actores y roles.
              tr
                td 2. Principios de relacionamiento.
                td Respeto, buena fe, no violencia, transparencia, escucha y reglas de participación.
              tr
                td 3. Objetivo de concertación.
                td Resultado concreto que las partes buscan alcanzar mediante el acuerdo.
              tr
                td 4. Compromisos de las partes.
                td Acciones específicas de los actores, indicando responsables, plazos y evidencias de cumplimiento.
              tr
                td 5. Acciones conjuntas.
                td Actividades de cooperación orientadas a atender intereses compartidos y reducir las causas de tensión.
              tr
                td 6. Análisis de viabilidad.
                td Revisión de las condiciones normativas, técnicas, económicas, institucionales, temporales y sociales necesarias para ejecutar los compromisos.
              tr
                td 7. Seguimiento e indicadores.
                td Periodicidad, indicadores de gestión y resultado, fuentes de verificación y mecanismo de ajuste.
              tr
                td 8. Gobernanza y rol institucional.
                td Instancia responsable del seguimiento; actores que convocan, registran o facilitan; entidades que acompañan o garantizan cuando corresponda.
              tr
                td 9. Cierre y validación.
                td Fecha, participantes, compromisos pendientes, mecanismo de formalización y procedimiento para realizar ajustes.

    p.mb-5(data-aos="fade-right") La plantilla constituye una herramienta pedagógica y debe adaptarse a las características, competencias institucionales y marco normativo aplicable a cada situación sociolaboral.

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Formalización del pacto de convivencia y concertación

    .row.justify-content-center.align-items-center(data-aos="fade-right").mb-5
      .col-lg-12
        .bloque-texto-g.color-terciario.p-3.p-lg-5.p-md-4
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/tema5/21.png')})`}"
          )
          .bloque-texto-g__texto.p-lg-5.p-4
            p.mb-0 La identificación de la situación problemática constituye el punto de partida de la propuesta. Su descripción debe permitir reconocer las circunstancias que originan la controversia y diferenciar los hechos verificables de las interpretaciones de los actores. También debe precisar el contexto y los antecedentes relevantes, evitando que el pacto se formule únicamente a partir de las manifestaciones visibles del conflicto.
            br 
            br 
            p.mb-0 Los principios de relacionamiento establecen las condiciones generales que orientan la participación de las partes. El respeto, la buena fe, la transparencia y las reglas de participación contribuyen a definir expectativas compartidas sobre la manera en que se desarrollará el diálogo. Estos principios deben guardar relación con las condiciones de confianza y cooperación necesarias para sostener los compromisos.

    p.mb-5(data-aos="fade-left") Por su parte, el objetivo de concertación debe responder al problema identificado y expresar el resultado que se busca alcanzar. Los compromisos permiten precisar las acciones que corresponden a los diferentes actores, mientras que las acciones conjuntas hacen visibles las responsabilidades compartidas orientadas a atender intereses comunes. Esta diferenciación permite reconocer las obligaciones particulares y los esfuerzos de cooperación que integran una propuesta.

    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-right")
      .col-lg-8
        p.mb-3 El cierre y la validación permiten registrar las condiciones bajo las cuales se formalizan los acuerdos. En esta etapa se identifican los participantes, los compromisos pendientes, los mecanismos de formalización y los procedimientos previstos para realizar ajustes. Su importancia radica en mantener claridad respecto de las decisiones alcanzadas y facilitar su consulta durante la implementación.
        p.mb-0 En conjunto, estos elementos contribuyen a que el pacto funcione como un instrumento de organización de la concertación. La OIT destaca la importancia de los mecanismos de cooperación y de la participación de las partes para implementar acuerdos y abordar las dificultades relacionadas con su cumplimiento (ILO, 2015).
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema5/22.png')


</template>

<script>
export default {
  name: 'Tema5',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
