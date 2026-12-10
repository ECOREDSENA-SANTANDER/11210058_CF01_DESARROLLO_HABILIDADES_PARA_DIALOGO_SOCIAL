<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 4
      h1 Habilidades para conversar, negociar y gestionar tensiones

    .row.mb-5(data-aos="fade-right")
      .col-lg-12
        img(src='@/assets/curso/tema4/1.png')

    p.mb-0(data-aos="fade-left") La concertación depende tanto de la calidad de las alternativas como de la manera en que las personas interactúan durante el proceso. Una propuesta técnicamente viable puede encontrar dificultades si no existen condiciones de escucha, reconocimiento y comunicación respetuosa. El desarrollo de habilidades comunicativas y relacionales favorece el abordaje constructivo del conflicto (Cascón Soriano, 2001; Rosenberg, 2006) y contribuye a fortalecer relaciones basadas en la confianza, la cooperación y la generación de valor compartido (FIP y NIR, 2025; Pontificia Universidad Javeriana y NIR, 2024).


    separador
    #t_4_1.titulo-segundo.mb-5
      h2 4.1 Inteligencia emocional, autorregulación y comunicación asertiva
    
    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .bloque-texto-g.bloque-texto-g--inverso.color-sec.p-4.p-lg-5.mb-0
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/tema4/2.png')})`}"
          )
          .bloque-texto-g__texto.p-lg-5.p-4
            p.mb-0 La autorregulación permite reconocer las propias respuestas emocionales y elegir formas de actuación que favorezcan el propósito de la conversación. No significa ocultar o negar las emociones, sino identificarlas, comprender las necesidades asociadas y evitar respuestas impulsivas que puedan intensificar el conflicto. Este enfoque guarda relación con la propuesta de Rosenberg (2006), que vincula el reconocimiento de sentimientos y necesidades con formas de comunicación más conscientes y empáticas.

    p.mb-4(data-aos="fade-right") Una secuencia práctica consiste en reconocer la emoción, identificar la necesidad asociada, realizar una pausa, revisar el objetivo de la conversación y elegir una respuesta proporcional. Estas acciones resultan especialmente útiles frente a acusaciones, desacuerdos o elevación del tono, pues contribuyen a disminuir la escalada y recuperar condiciones para el diálogo (Cascón Soriano, 2001; Rosenberg, 2006).

    p.mb-5(data-aos="fade-left") En los procesos de concertación, la regulación de las emociones también contribuye a diferenciar el desacuerdo sobre un asunto de las reacciones personales que pueden surgir durante la negociación. Desde el enfoque de negociación basada en principios, Fisher et al. (1991) proponen separar a las personas del problema, de manera que las diferencias puedan abordarse sin convertir las relaciones personales en el centro de la controversia. Esto no significa desconocer las emociones, sino reconocer su influencia y evitar que dificulten el análisis conjunto de alternativas.

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Escucha activa y comunicación asertiva

    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-left")
      .col-lg-8
        p.mb-4 La escucha activa supone atender al contenido del mensaje y procurar comprender las necesidades y preocupaciones que expresa la otra persona. Puede demostrarse mediante preguntas, parafraseo y verificación de la comprensión. A su vez, la comunicación asertiva permite expresar posiciones, necesidades y límites con claridad y respeto, evitando respuestas agresivas o pasivas (Rosenberg, 2006).
        p.mb-4 En la práctica, estas habilidades pueden aplicarse mediante acciones como preguntar antes de concluir, parafrasear para verificar la comprensión, diferenciar observaciones de juicios, expresar necesidades y límites de manera concreta y formular propuestas verificables. Su desarrollo favorece condiciones de confianza y cooperación necesarias para sostener procesos de diálogo y concertación (FIP y NIR, 2025; Pontificia Universidad Javeriana y NIR, 2024).
        p.mb-0 En las relaciones de trabajo, la comunicación también cumple una función de cooperación. La OIT destaca que el intercambio de información, la discusión, la consulta y la negociación, acompañados de una comunicación abierta y respeto mutuo, son mecanismos que pueden fortalecer la cooperación entre empleadores y trabajadores. En consecuencia, la escucha activa y la comunicación asertiva no se limitan a las habilidades individuales, sino que también contribuyen al funcionamiento de los espacios colectivos de diálogo (Heron & Vandenabeele, 1999).
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema4/3.png')


    separador
    #t_4_2.titulo-segundo.mb-5
      h2 4.2 Comunicación no violenta y negociación basada en intereses
      
    .row.justify-content-center.align-items-center(data-aos="fade-right").mb-5
      .col-lg-12
        .bloque-texto-g.color-t.p-3.p-lg-5.p-md-4
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/tema4/4.png')})`}"
          )
          .bloque-texto-g__texto.p-lg-5.p-4
            p.mb-0 La comunicación no violenta propone organizar el proceso comunicativo alrededor de cuatro componentes: observaciones, sentimientos, necesidades y peticiones (Rosenberg, 2006). Esta estructura permite describir una situación sin convertir la valoración de un comportamiento en una descalificación personal, reconocer sus efectos y formular solicitudes concretas. En escenarios de diálogo, este enfoque facilita transformar acusaciones generales en asuntos susceptibles de análisis y tratamiento.
    
    p.mb-5(data-aos="fade-right") Por ejemplo, en lugar de afirmar “ustedes nunca cumplen”, puede identificarse el compromiso específico que no se ejecutó, describir el efecto generado, reconocer la necesidad relacionada y formular una petición concreta. De esta manera, la comunicación favorece la comprensión mutua y contribuye a gestionar las diferencias sin intensificar la confrontación (Rosenberg, 2006).

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Negociación basada en intereses

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-8
        p.mb-4 La transformación constructiva de los conflictos requiere trascender las posiciones iniciales para identificar los intereses y necesidades que las sustentan. Esta lectura amplía las posibilidades de solución y permite construir alternativas que consideren los intereses legítimos de las partes, en lugar de limitar la negociación a demandas contrapuestas (Cascón Soriano, 2001; FIP y NIR, 2025).
        .bg1.p-4
          p.mb-0.mx-lg-2.mt-lg-4.mb-lg-4 Así, frente a una exigencia de contratación local, además de reconocer la posición expresada, pueden explorarse intereses relacionados con empleo, reconocimiento territorial y oportunidades de desarrollo. La negociación basada en intereses implica generar opciones antes de decidir, utilizar criterios objetivos, reconocer restricciones reales y promover la corresponsabilidad, elementos que favorecen la construcción de alternativas sostenibles y de beneficio compartido (FIP y NIR, 2025; Pontificia Universidad Javeriana y NIR, 2024).
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema4/5.png')

    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-right")
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema4/6.png')
      .col-lg-8
        p.mb-3 La negociación basada en principios, desarrollada por Fisher et al. (1991), plantea cuatro orientaciones fundamentales: separar a las personas del problema, concentrarse en los intereses y no únicamente en las posiciones, generar opciones de beneficio mutuo y utilizar criterios objetivos para valorar las alternativas. Este enfoque permite comprender que la negociación no necesariamente consiste en aceptar o rechazar una demanda inicial, sino en examinar distintas posibilidades para atender los intereses legítimos de las partes.
        p.mb-0 La generación de opciones antes de tomar una decisión resulta especialmente importante cuando existen intereses aparentemente contrapuestos. En lugar de concentrar la conversación en una única solución, las partes pueden examinar diferentes alternativas y valorar sus posibilidades de implementación. De esta manera, los criterios objetivos permiten que la selección de una propuesta no dependa exclusivamente de la presión ejercida por alguno de los actores, sino de condiciones verificables y pertinentes para la situación analizada (Fisher et al., 1991).


    separador
    #t_4_3.titulo-segundo.mb-5
      h2 4.3 Estilos conductuales como herramienta de autorreflexión
      
    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .bloque-texto-g.bloque-texto-g--inverso.color-terciario.p-4.p-lg-5.mb-0
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/tema4/7.png')})`}"
          )
          .bloque-texto-g__texto.p-lg-5.p-4
            p.mb-0 Los modelos de estilos conductuales pueden utilizarse como herramientas pedagógicas para favorecer el autoconocimiento y reflexionar sobre las tendencias que influyen en la manera de comunicarse e interactuar. El modelo DiSC describe patrones conductuales a partir de cuatro dimensiones generales: dominancia (D), influencia (i), estabilidad (S) y concienzudez (C), que permiten explorar diferentes tendencias de comportamiento e interacción (John Wiley & Sons, Inc., 2013).

    p.mb-4(data-aos="fade-right") En este componente, DiSC se utiliza exclusivamente como herramienta pedagógica de autorreflexión, no como diagnóstico clínico ni como una etiqueta permanente sobre la personalidad. Su finalidad es que el aprendiz reconozca tendencias en su manera de responder ante situaciones de presión, desacuerdo, toma de decisiones o incertidumbre y pueda identificar ajustes que favorezcan una comunicación más flexible y efectiva en escenarios de diálogo y concertación (John Wiley & Sons, Inc., 2013).

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 2.
          | Dimensiones del modelo DiSC aplicadas a situaciones de diálogo y tensión
        .tabla-a.tab2.mb-0
          table
            thead
              tr
                th Dimensión
                th Tendencia general
                th Posible respuesta ante la tensión
                th Desafío para el diálogo
            tbody
              tr
                td Dominancia (D)
                td Orientación a resultados, acción y toma de decisiones.
                td Puede buscar soluciones rápidas, asumir el control o apresurar acuerdos.
                td Escuchar antes de decidir, explorar otros intereses y dar espacio a diferentes perspectivas.
              tr
                td Influencia (i)
                td Orientación a las personas, interacción y expresión de ideas.
                td Puede privilegiar el clima relacional, extender la conversación o perder el foco del asunto central.
                td Mantener el foco, concretar acuerdos y abordar asuntos difíciles con claridad.
              tr
                td Estabilidad (S)
                td Orientación a la cooperación, continuidad y relaciones armónicas.
                td Puede buscar reducir la confrontación, ceder o postergar conversaciones difíciles.
                td Expresar desacuerdos, establecer límites y ejercer la asertividad de manera respetuosa.
              tr
                td Concienzudez (C)
                td Orientación al análisis, precisión, calidad y cumplimiento de criterios.
                td Puede concentrarse en datos, normas y procedimientos o requerir más información antes de decidir.
                td Integrar el análisis técnico con la escucha, la empatía y las necesidades de los demás actores.

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 De la reacción al diálogo: análisis de una situación sociolaboral

    p.mb-5(data-aos="fade-right") #[b Escenario:] una comunidad y un grupo de trabajadores bloquean el acceso a una operación productiva porque consideran que la contratación de personal externo reduce sus oportunidades laborales. La gerencia necesita restablecer la operación, pero la confianza entre los actores se encuentra deteriorada.

    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-left")
      .col-lg-12
        AcordionA.activ(tipo="a" clase-tarjeta="tarjeta tarjeta--azull").mb-0
          .row.justify-content-center.align-items-center(titulo="Reconocer la respuesta ante la tensión")
            .col-lg-11
              .row.justify-content-center.align-items-center.mb-0
                .col-lg-6.mb-lg-0.mb-4
                  p.mb-0 Antes de intervenir frente al bloqueo, resulta importante reconocer las posibles respuestas iniciales ante la tensión. A partir de las dimensiones DiSC estudiadas, estas respuestas pueden orientarse a buscar una solución inmediata, privilegiar la relación, evitar la confrontación o concentrarse en datos, normas y procedimientos. Ninguna tendencia determina por sí sola una respuesta adecuada; el propósito es reconocer las fortalezas que pueden aprovecharse y los comportamientos que requieren ajustes para favorecer el diálogo (John Wiley & Sons, Inc., 2013).
                .col-lg-6.col-md-8.col-10
                  img(src='@/assets/curso/tema4/8.png')
          .row.justify-content-center.align-items-center(titulo="Transformar la reacción en una conversación constructiva")
            .col-lg-11
              .row.justify-content-center.align-items-center.mb-0
                .col-lg-6.mb-lg-0.mb-4
                  p.mb-0 Frente a la situación planteada, pueden identificarse tres posibles intervenciones:
                  p.mb-0 a) Exigir inmediatamente el levantamiento del bloqueo y advertir sobre sus consecuencias.
                  p.mb-0 b) Ofrecer una solución general para finalizar la protesta, aun sin conocer si puede cumplirse.
                  p.mb-4 c) Reconocer la preocupación expresada, precisar el asunto que requiere atención y proponer la revisión conjunta de información y alternativas verificables.
                  p.mb-0 Cada intervención puede producir efectos diferentes sobre la confianza, la tensión y la continuidad del diálogo. Su análisis permite comprender la importancia de aplicar la escucha activa, la autorregulación, la asertividad y la comunicación no violenta en la construcción de respuestas que favorezcan el tratamiento del conflicto (Rosenberg, 2006).
                .col-lg-6.col-md-8.col-10
                  img(src='@/assets/curso/tema4/9.png')
          .row.justify-content-center.align-items-center(titulo="Pasar de las posiciones a los intereses y construir alternativas")
            .col-lg-11
              .row.justify-content-center.align-items-center.mb-0
                .col-lg-6.mb-lg-0.mb-4
                  p.mb-0 La expresión “queremos que toda la contratación sea local” constituye una posición inicial. Detrás de esta exigencia pueden encontrarse intereses y necesidades relacionados con el empleo, la estabilidad, el reconocimiento territorial y las oportunidades de desarrollo. A partir de estos intereses, es posible considerar alternativas que combinen contratación disponible, formación certificada, criterios transparentes de vinculación, metas progresivas u otras opciones viables. El propósito es ampliar las posibilidades antes de tomar una decisión y evitar que la conversación quede limitada a aceptar o rechazar una única demanda.
                .col-lg-6.col-md-8.col-10
                  img(src='@/assets/curso/tema4/10.png')
          .row.justify-content-center.align-items-center(titulo="Convertir el diálogo en compromisos verificables")
            .col-lg-11
              .row.justify-content-center.align-items-center.mb-0
                .col-lg-6.mb-lg-0.mb-4
                  p.mb-4 La selección de una alternativa permite avanzar hacia la estructuración de un posible acuerdo. Para ello, es necesario establecer qué se hará, quién será responsable, en qué plazo, cómo se verificará el cumplimiento y cuándo se revisarán los avances.
                  p.mb-0 El análisis de esta situación también permite reconocer las habilidades personales que pueden fortalecerse para participar de manera más efectiva en los procesos de diálogo y concertación. Esta reflexión permite relacionar la construcción de acuerdos con el autoconocimiento y comprender que la confianza no depende únicamente de lo acordado, sino también de la forma de relacionarse y de la capacidad de cumplir y verificar los compromisos. 
                .col-lg-6.col-md-8.col-10
                  img(src='@/assets/curso/tema4/11.png')


</template>

<script>
export default {
  name: 'Tema4',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
