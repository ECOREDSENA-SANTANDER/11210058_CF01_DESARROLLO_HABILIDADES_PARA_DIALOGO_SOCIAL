<template lang="pug">
.curso-main-container.introduccion
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción
    
    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-8
        p.mb-4 El diálogo social constituye una herramienta para tramitar diferencias, construir acuerdos y prevenir que las tensiones laborales, institucionales y territoriales escalen hacia escenarios de ruptura. La Organización Internacional del Trabajo (OIT, 2025) lo concibe como un proceso que comprende distintas formas de negociación, consulta e intercambio de información entre gobiernos, empleadores y trabajadores sobre asuntos de interés común. Su ejercicio trasciende, por tanto, el conocimiento de normas y procedimientos e implica comprender el contexto, reconocer a los actores e intereses y generar condiciones para una participación constructiva.
        .bg1.p-4
          p.mb-0.mx-lg-2.mt-lg-3.mb-lg-3 Desde esta perspectiva, el conflicto no se entiende únicamente como un problema que debe evitarse, sino como una realidad susceptible de análisis y transformación. Cascón Soriano (2001) plantea la importancia de aprender a analizar los conflictos y encontrar alternativas para resolverlos, enfoque que coincide con la educación para la paz propuesta por Jares (1999). Lo anterior supone identificar hechos, actores, intereses y marcos normativos, pero también fortalecer la confianza y desarrollar capacidades que permitan afrontar las diferencias sin recurrir a dinámicas de confrontación.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/intro/1.png')

    p.mb-5(data-aos="fade-left") En este proceso adquieren especial relevancia la escucha activa, la empatía, la autorregulación y la comunicación asertiva. Rosenberg (2006) estructura la comunicación no violenta a partir de cuatro componentes: observaciones, sentimientos, necesidades y peticiones, elementos que favorecen la comprensión de las necesidades subyacentes a las posiciones expresadas. En el ámbito sociolaboral, las experiencias del Swedish Workplace Programme (SWP) destacan la confianza, la cooperación y la corresponsabilidad como elementos para construir relaciones de valor y soluciones de beneficio compartido (FIP y NIR, 2025; Pontificia Universidad Javeriana y NIR, 2024).
    
    .row.justify-content-center.align-items-center(data-aos="fade-right")         
      .col-lg-12
        figure
          .video
            iframe(width="560" height="315" src="https://www.youtube.com/embed/9NZFDCkE1Vg?si=Dxk8MbKD4r4-S7NM" title="Video. Herramientas para el diálogo social" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)
        figcaption Video. Herramientas para el diálogo social


</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
