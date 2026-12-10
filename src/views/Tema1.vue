<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 1
      h1 El diálogo social y la transformación constructiva del conflicto
      
    .row.mb-5(data-aos="fade-right")
      .col-lg-12
        img(src='@/assets/curso/tema1/1.svg')

    p.mb-4(data-aos="fade-left") Las diferencias de intereses, expectativas y necesidades son inherentes a las relaciones humanas y organizacionales. El conflicto surge cuando los actores perciben incompatibilidades entre sus objetivos, decisiones o formas de actuar, sin que ello implique necesariamente violencia. Desde la educación para la paz, el conflicto puede comprenderse como una oportunidad de aprendizaje y transformación cuando existen capacidades y mecanismos para abordarlo de forma constructiva (Cascón Soriano, 2001; Jares, 1999).

    p.mb-0(data-aos="fade-right") En el ámbito sociolaboral, las tensiones pueden relacionarse con condiciones de trabajo, estabilidad, participación, contratación, productividad, decisiones empresariales o impactos territoriales. La conflictividad involucra distintos actores y causas, por lo que su comprensión exige considerar las particularidades del contexto y las relaciones que se establecen entre trabajadores, empleadores, organizaciones sindicales, comunidades e instituciones públicas (Ministerio del Trabajo, 2025).


    separador
    #t_1_1.titulo-segundo.mb-5
      h2 1.1 Conflicto sociolaboral: comprensión y lectura del contexto
      
    .row.justify-content-center.align-items-center(data-aos="fade-left").mb-5
      .col-lg-12
        .bloque-texto-g.color-terciario.p-3.p-lg-5.p-md-4
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/tema1/2.png')})`}"
          )
          .bloque-texto-g__texto.p-lg-5.p-4
            p.mb-0 Analizar una situación sociolaboral implica comprender qué ocurre, quiénes participan, cuáles son sus antecedentes y qué necesidades e intereses se encuentran involucrados. Cascón Soriano (2001) propone aprender a analizar los conflictos y descubrir su complejidad como condición para buscar soluciones constructivas. Así, una controversia aparentemente asociada con un único asunto —por ejemplo, la contratación local— puede involucrar simultáneamente expectativas territoriales, dificultades de información, pérdida de confianza o experiencias previas de incumplimiento.
    
    p.mb-5(data-aos="fade-right") Para realizar esta lectura resulta útil diferenciar hechos, percepciones, intereses y posiciones. Esta diferenciación facilita una comprensión menos reactiva de la controversia y favorece la identificación de necesidades subyacentes, aspecto relacionado con el enfoque comunicativo propuesto por Rosenberg (2006).

    .tit.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Elementos para analizar un conflicto sociolaboral

    .row.justify-content-center.align-items-stretch.mb-lg-5.mb-4(data-aos="fade-right")
      .col-lg-3.col-md-6.mb-lg-0.mb-4
        .h-100.bg2.p-4.text-center
          .caja-img.mb-4
            img(src='@/assets/curso/tema1/3.svg')
          h4.mb-4 Hechos
          p.mb-0 Los hechos corresponden a información verificable.
      .col-lg-3.col-md-6.mb-lg-0.mb-4
        .h-100.bg2.p-4.text-center
          .caja-img.mb-4
            img(src='@/assets/curso/tema1/4.svg')
          h4.mb-4 Percepciones
          p.mb-0 Las percepciones, a las interpretaciones construidas por los actores.
      .col-lg-3.col-md-6.mb-lg-0.mb-4
        .h-100.bg2.p-4.text-center
          .caja-img.mb-4
            img(src='@/assets/curso/tema1/5.svg')
          h4.mb-4 Intereses
          p.mb-0 Los intereses, a las necesidades que buscan proteger.
      .col-lg-3.col-md-6.mb-lg-0.mb-4
        .h-100.bg2.p-4.text-center
          .caja-img.mb-4
            img(src='@/assets/curso/tema1/6.svg')
          h4.mb-4 Posiciones
          p.mb-0 Las posiciones, a las demandas o respuestas explícitas planteadas frente al conflicto.

    .tit.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Diálogo social: actores, alcances y formas de participación

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-8
        p.mb-3 El diálogo social comprende procesos de negociación, consulta e intercambio de información entre gobiernos, empleadores y trabajadores sobre asuntos de interés común relacionados con las políticas económicas y sociales (OIT, 2025). Dependiendo del contexto, estos procesos pueden articularse con otros actores territoriales e institucionales. Su propósito trasciende la atención inmediata de controversias y se relaciona con la participación, la construcción de acuerdos y el fortalecimiento de relaciones laborales sostenibles.
        p.mb-0 La participación de los actores requiere condiciones que permitan un intercambio efectivo de información y opiniones. En el ámbito de las organizaciones, la OIT señala la importancia de establecer mecanismos de consulta entre empleadores, trabajadores y sus representantes sobre asuntos de interés común. Estos mecanismos deben facilitar un intercambio genuino de ideas e información y permitir que los representantes de los trabajadores influyan en las decisiones que pueden afectar sus condiciones laborales (Organización Internacional del Trabajo, s. f.).
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema1/7.png')

    p.mb-5(data-aos="fade-left") No todo diálogo social corresponde a una negociación colectiva ni requiere una mesa formal. Puede desarrollarse mediante espacios preventivos, consultas, conversaciones, mecanismos de cooperación o escenarios institucionales de concertación. Su efectividad requiere condiciones que favorezcan la participación y la construcción de confianza entre los actores. Las experiencias del Swedish Workplace Programme resaltan precisamente la cooperación, la transparencia y el diálogo como elementos relevantes para fortalecer las relaciones en el ámbito laboral (FIP y NIR, 2025; Pontificia Universidad Javeriana y NIR, 2024).

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Del enfoque transaccional a las relaciones de valor

    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-left")
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema1/8.png')
      .col-lg-8
        p.mb-4 Un enfoque exclusivamente transaccional busca resolver la tensión mediante intercambios o concesiones inmediatas que pueden atender una situación puntual sin transformar necesariamente sus causas. Aquí, las experiencias asociadas al Swedish Workplace Programme promueven relaciones sustentadas en el diálogo, la cooperación y la construcción de confianza, orientadas a generar valor tanto para las organizaciones como para las personas involucradas (FIP y NIR, 2025; Pontificia Universidad Javeriana y NIR, 2024).
        p.mb-0 Desde esta perspectiva, el mutuo beneficio no supone que todas las partes obtengan resultados similares, sino que las alternativas construidas reconozcan intereses legítimos y permitan establecer responsabilidades compartidas. El tránsito hacia relaciones de valor exige, por tanto, superar respuestas basadas exclusivamente en la imposición o la concesión coyuntural y avanzar hacia acuerdos sostenibles, construidos mediante la confianza, la transparencia y la corresponsabilidad.


</template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
