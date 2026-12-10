<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 3
      h1 Marco institucional, normativo y modelos comparados

    .row.mb-5(data-aos="fade-right")
      .col-lg-12
        img(src='@/assets/curso/tema3/1.png')

    p.mb-0(data-aos="fade-left") El análisis de los conflictos sociolaborales requiere reconocer tanto las condiciones del contexto como el marco institucional y normativo que regula las relaciones entre los actores. El diálogo social se desarrolla dentro de sistemas de derechos, responsabilidades y procedimientos que orientan la construcción de alternativas. La Organización Internacional del Trabajo (OIT, 2025) reconoce el diálogo social como un instrumento relevante para la participación de gobiernos, empleadores y trabajadores en asuntos económicos y sociales de interés común. En este sentido, la norma y el diálogo son complementarios: la primera establece garantías y límites, mientras el segundo facilita la construcción concertada de alternativas.

      
    separador
    #t_3_1.titulo-segundo.mb-5
      h2 3.1 Actores, referentes normativos e institucionales del diálogo social
    
    .row.justify-content-center.align-items-center(data-aos="fade-right").mb-5
      .col-lg-12
        .bloque-texto-g.color-primario.p-3.p-lg-5.p-md-4
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/tema3/2.png')})`}"
          )
          .bloque-texto-g__texto.p-lg-5.p-4
            p.mb-0 El tripartismo constituye uno de los fundamentos del diálogo social y articula la participación de gobiernos, empleadores y trabajadores, cada uno desde responsabilidades e intereses diferenciados (OIT, 2025). El Estado puede intervenir como regulador, garante, facilitador o mediador; los empleadores participan desde su responsabilidad en la organización productiva y la toma de decisiones; y los trabajadores y sus organizaciones representan intereses laborales y colectivos. Según las características del territorio y del conflicto, pueden vincularse otros actores institucionales, sociales o comunitarios.
    
    p.mb-4(data-aos="fade-right") La participación efectiva requiere reconocer quién posee capacidad de decisión, quién representa legítimamente los intereses involucrados y qué información aporta cada actor. Por ello, el análisis puede orientarse mediante preguntas como: ¿quién tiene competencia para decidir?, ¿quién representa a cada parte?, ¿qué información posee cada actor?, ¿qué efectos genera el conflicto sobre terceros y qué mecanismos institucionales existen para su tratamiento? Este reconocimiento favorece procesos de diálogo informados, representativos y contextualizados.

    p.mb-5(data-aos="fade-left") La consulta tripartita constituye uno de los mecanismos institucionales que favorecen la participación de gobiernos, empleadores y trabajadores. El Convenio sobre la consulta tripartita (normas internacionales del trabajo), 1976 (núm. 144), de la OIT, establece la realización de consultas efectivas entre representantes de estos tres sectores sobre determinados asuntos relacionados con las normas internacionales del trabajo. Este mecanismo permite reconocer la importancia de la representación y del intercambio de opiniones en los procesos de diálogo institucional (OIT, 1976). 

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Referentes normativos e institucionales

    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-left")
      .col-lg-8
        p.mb-3 El diálogo social debe desarrollarse en correspondencia con el marco jurídico e institucional aplicable. Los principios de libertad sindical, negociación colectiva y participación constituyen referentes relevantes para las relaciones laborales y el diálogo social (OIT, 2025). En Colombia, este marco se complementa con los principios constitucionales, la legislación laboral, las políticas públicas y los mecanismos institucionales orientados al diálogo y la prevención y gestión de conflictos (Ministerio del Interior, s. f.; Ministerio del Trabajo, 2025).
        p.mb-0 El análisis normativo debe partir de las características de cada caso e identificar derechos, obligaciones, competencias, procedimientos e instancias aplicables. Para ello, pueden considerarse la Constitución Política, la normativa laboral y colectiva, los convenios y recomendaciones pertinentes de la OIT, las políticas y protocolos institucionales, así como las reglas internas, acuerdos colectivos y compromisos previamente suscritos. Las disposiciones específicas deben verificarse siempre en su versión vigente y en fuentes oficiales antes de aplicarlas a una situación concreta.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema3/3.png')


    separador
    #t_3_2.titulo-segundo.mb-5
      h2 3.2 Modelos comparados de relaciones laborales
      
    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .bloque-texto-g.bloque-texto-g--inverso.color-secund.p-4.p-lg-5.mb-0
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/tema3/4.png')})`}"
          )
          .bloque-texto-g__texto.p-lg-5.p-4
            p.mb-0 Los modelos de relaciones laborales muestran que el diálogo social adopta configuraciones distintas de acuerdo con la historia, las instituciones y las formas de organización de empleadores y trabajadores de cada contexto. La experiencia sueca constituye un referente relevante por el papel atribuido a la cooperación, la confianza y el relacionamiento entre los actores del mundo laboral. El Swedish Workplace Programme traslada parte de estos aprendizajes a procesos orientados a fortalecer la cooperación y las relaciones de valor (FIP y NIR, 2025; Pontificia Universidad Javeriana y NIR, 2024).

    p.mb-4(data-aos="fade-right") La comparación internacional no supone trasladar mecánicamente un modelo de un país a otro. Su utilidad consiste en identificar principios, prácticas y aprendizajes susceptibles de adaptación a las condiciones institucionales, laborales y territoriales de cada escenario. Desde esta perspectiva, conocer experiencias comparadas permite ampliar las alternativas disponibles para el diálogo y valorar prácticas relacionadas con confianza, corresponsabilidad, cooperación y búsqueda de beneficios compartidos (FIP y NIR, 2025; Pontificia Universidad Javeriana y NIR, 2024).

    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 1.
          | Modelos comparados
        .tabla-a.tab1.mb-0
          table
            thead
              tr
                th Contexto
                th Configuración general
                th Aprendizaje para el análisis
            tbody
              tr
                td Suecia
                td Relaciones laborales con alta autonomía de organizaciones de empleadores y trabajadores y fuerte tradición de cooperación.
                td La confianza, la información y la corresponsabilidad pueden reducir la dependencia de la confrontación.
              tr
                td Colombia
                td Escenarios bipartitos, tripartitos y territoriales con participación institucional del Estado.
                td La solución requiere articular derechos, instituciones, actores productivos y particularidades territoriales.
              tr
                td Corea del Sur
                td Experiencias de concertación tripartita vinculadas con transformaciones económicas y laborales.
                td Los acuerdos pueden conectarse con objetivos de productividad y estabilidad, sin perder de vista la representación de intereses.
              tr
                td Sudáfrica
                td Experiencias de diálogo que incorporan dimensiones de transformación social y participación amplia.
                td El diálogo puede vincular relaciones laborales con desafíos de inclusión y cohesión social.


</template>

<script>
export default {
  name: 'Tema3',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
