<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5
    p.mb-5(data-aos="fade-right") El diálogo social constituye una herramienta fundamental para abordar constructivamente los conflictos sociolaborales mediante la participación, la comunicación y la construcción de acuerdos. Su desarrollo requiere comprender el contexto, reconocer los hechos, las percepciones, las posiciones y los intereses de los actores, así como identificar los referentes normativos e institucionales que orientan las relaciones laborales. La brújula del diálogo aporta cinco focos para favorecer la concertación: generar confianza, focalizar el conflicto, liberar tensiones, decantar el diálogo y fortalecer las habilidades blandas. Asimismo, la inteligencia emocional, la autorregulación, la escucha activa, la comunicación asertiva, la comunicación no violenta y la negociación basada en intereses contribuyen a gestionar las diferencias y construir relaciones de cooperación. El conocimiento de modelos comparados y la autorreflexión sobre los estilos conductuales permiten ampliar las perspectivas de análisis. Por su parte, la formulación de propuestas de concertación exige identificar actores y necesidades, construir alternativas, valorar su viabilidad normativa, técnica, económica, institucional, temporal y social, gestionar riesgos y establecer compromisos claros, corresponsables y verificables, acompañados de indicadores y mecanismos de seguimiento. Finalmente, el caso del campo La Esperanza integra estos aprendizajes y evidencia la importancia de transformar las situaciones de tensión en oportunidades de participación, construcción de acuerdos y fortalecimiento de relaciones sostenibles entre los actores.    

    .row.justify-content-center(data-aos="fade-left")
      .col-lg-12.mb-5
        figure
          img(src="@/assets/curso/sintesis.svg", alt="Mapa conceptual de herramientas para el diálogo social, organizado en seis ejes temáticos con sus principales conceptos y aplicaciones.")
      .col-auto
        a.anexo.mb-0(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
