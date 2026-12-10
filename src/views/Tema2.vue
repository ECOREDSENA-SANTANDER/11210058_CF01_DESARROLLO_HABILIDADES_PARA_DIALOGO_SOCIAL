<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 2
      h1 Brújula del diálogo: cinco focos para orientar la concertación

    .row.mb-5(data-aos="fade-right")
      .col-lg-12
        img(src='@/assets/curso/tema2/1.svg')

    p.mb-5(data-aos="fade-left") La brújula del diálogo es una herramienta metodológica que orienta el abordaje constructivo de las tensiones y permite reconocer qué condiciones deben fortalecerse para facilitar la concertación. Su enfoque se relaciona con la comprensión positiva del conflicto propuesta por Cascón Soriano (2001) y Jares (1999), según la cual su transformación requiere desarrollar capacidades para analizar las situaciones, favorecer la comunicación y construir respuestas no violentas frente a las diferencias.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-8
        p.mb-3 La brújula se organiza en cinco focos: generar confianza, focalizar el conflicto, liberar tensiones, decantar el diálogo y aplicar habilidades blandas. Generar confianza busca crear condiciones de seguridad y reconocimiento entre los actores; focalizar permite delimitar el conflicto y diferenciar hechos, percepciones e intereses; y liberar tensiones favorece la gestión emocional para evitar que las reacciones dificulten la conversación. Estos elementos guardan relación con la comunicación empática y la identificación de sentimientos y necesidades propuestas por Rosenberg (2006).
        p.mb-3 Decantar el diálogo implica organizar la información, identificar coincidencias, precisar diferencias y concentrar la conversación en aquellos asuntos sobre los cuales es posible construir alternativas. A su vez, la aplicación de habilidades blandas integra escucha activa, empatía, asertividad, autorregulación, comunicación y negociación. La relevancia de la confianza, la cooperación y el reconocimiento de intereses compartidos también se evidencia en las experiencias del Swedish Workplace Programme (FIP y NIR, 2025; Pontificia Universidad Javeriana y NIR, 2024).
        p.mb-0 Los cinco focos no constituyen una secuencia rígida ni una receta única. Su aplicación depende de las características y evolución de cada situación: puede ser necesario regresar a la construcción de confianza, volver a delimitar el conflicto o gestionar nuevas tensiones antes de avanzar hacia acuerdos. De esta manera, la brújula funciona como una guía flexible para orientar la intervención y crear condiciones que favorezcan un diálogo constructivo, corresponsable y sostenible.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema2/2.png')

    .tit.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Brújula del diálogo: cinco focos para orientar la concertación

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-right")
      .col-lg-12
        ImagenInfografica.color-primario.text-black
          template(v-slot:imagen)
            img(src='@/assets/curso/tema2/3.jpg')
          .tarjeta.color-acento-contenido.p-4(x="22.5%" y="12%" numero="")
            h4.mb-4 Generar confianza
            p.mb-0 #[b Pregunta orientadora:]
            p.mb-4 ¿Las partes perciben coherencia, transparencia y seguridad para dialogar?
            p.mb-0 #[b Aplicación práctica:]
            p.mb-0 cumplir compromisos, compartir información pertinente y establecer reglas de interacción.
          .tarjeta.color-acento-contenido.p-4(x="15%" y="73%" numero="")
            h4.mb-4 Focalizar el conflicto
            p.mb-0 #[b Pregunta orientadora:]
            p.mb-4 ¿Cuál es el problema central que debe resolverse?
            p.mb-0 #[b Aplicación práctica:]
            p.mb-0 separar hechos de percepciones, delimitar el alcance y reconocer intereses.
          .tarjeta.color-acento-contenido.p-4(x="78.5%" y="12.4%" numero="")
            h4.mb-4 Liberar tensiones
            p.mb-0 #[b Pregunta orientadora:]
            p.mb-4 ¿La intensidad emocional permite conversar de manera constructiva?
            p.mb-0 #[b Aplicación práctica:]
            p.mb-0 regular impulsos, reconocer emociones y reducir respuestas defensivas.
          .tarjeta.color-acento-contenido.p-4(x="85%" y="73%" numero="")
            h4.mb-4 Decantar el diálogo
            p.mb-0 #[b Pregunta orientadora:]
            p.mb-4 ¿Qué coincidencias, acuerdos parciales y asuntos pendientes existen?
            p.mb-0 #[b Aplicación práctica:]
            p.mb-0 sintetizar, organizar información y convertir avances en compromisos.
          .tarjeta.color-acento-contenido.p-4(x="50%" y="76%" numero="")
            h4.mb-4 Habilidades blandas
            p.mb-0 #[b Pregunta orientadora:]
            p.mb-4 ¿Cómo se está comunicando y relacionando cada actor?
            p.mb-0 #[b Aplicación práctica:]
            p.mb-0 escuchar, preguntar, validar, argumentar y expresarse con asertividad.

    .row.mb-0(data-aos="fade-left")
      .col-lg-12
        .cajon.color-acento-botones.p-4
          h4.mb-3 Nota
          p.mb-0 Adaptado de Construyendo puentes: El valor del modelo sueco y el diálogo para el mercado laboral colombiano, por Fundación Ideas para la Paz (FIP) y Näringslivets Internationella Råd (NIR), 2025, y de Informe estratégico: Mejores prácticas de diálogo de socios del Swedish Workplace Programme (SWP), por Pontificia Universidad Javeriana y Näringslivets Internationella Råd (NIR), 2024.


    separador
    #t_2_1.titulo-segundo.mb-5
      h2 2.1 Generar confianza y focalizar el conflicto
    
    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-4.p-lg-5.mb-0
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/tema2/4.png')})`}"
          )
          .bloque-texto-g__texto.p-lg-5.p-4
            p.mb-0 La confianza constituye una condición esencial para sostener procesos de diálogo y cooperación. Se fortalece cuando existe coherencia entre lo expresado y las actuaciones, se dispone de información suficiente y los actores perciben transparencia y cumplimiento de los compromisos. Las experiencias del Swedish Workplace Programme destacan la confianza, la cooperación y la construcción de relaciones de valor como elementos relevantes para mejorar el relacionamiento entre los actores del mundo laboral (Fundación Ideas para la Paz y Näringslivets Internationella Råd, 2025; Pontificia Universidad Javeriana y NIR, 2024).

    p.mb-5(data-aos="fade-right") En una mesa de diálogo, generar confianza supone reconocer antecedentes, establecer reglas claras, asumir compromisos posibles y comunicar oportunamente las restricciones que puedan afectar su cumplimiento. Como práctica de aplicación, antes de abordar una negociación compleja conviene identificar qué situaciones han fortalecido o debilitado la relación y acordar acciones pequeñas y verificables, como entregar información en una fecha determinada, respetar los turnos de palabra, registrar los compromisos y establecer canales de comunicación.

    .tit.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Focalizar el conflicto

    .row.g-0.align-items-stretch.mb-0
      .col-auto.foto-pc(data-aos="fade-right")
        img.img-t.d-block(src='@/assets/curso/tema2/5.png')
      .col(data-aos="fade-left")
        .bg3.h-100.p-4.cen.text-white
          img.img-t.mb-4(src='@/assets/curso/tema2/6.svg')
          p.mb-4.mx-lg-2 Los conflictos pueden acumular antecedentes, reclamos y percepciones que dificultan identificar el asunto central que requiere intervención. Analizarlos constructivamente implica reconocer su complejidad y desarrollar herramientas que permitan comprender sus causas y buscar alternativas para su transformación (Cascón Soriano, 2001; Jares, 1999). Focalizar el conflicto supone, por tanto, delimitar la situación concreta que puede abordarse, diferenciándola de otros asuntos que requieren espacios o mecanismos distintos.
          p.mb-0.mx-lg-2 Este ejercicio ayuda a separar hechos, interpretaciones y necesidades, evitando que la conversación se disperse. Por ejemplo, si una mesa fue convocada para acordar criterios de contratación local, otros reclamos históricos pueden reconocerse, registrarse y canalizarse sin desplazar el propósito central de la reunión. La pregunta orientadora es: ¿qué situación concreta necesitamos resolver ahora y cuáles asuntos requieren otro espacio de tratamiento?


    separador
    #t_2_2.titulo-segundo.mb-5
      h2 2.2 Liberar tensiones y decantar el diálogo
    
    .row.justify-content-center.align-items-center(data-aos="fade-right").mb-5
      .col-lg-12
        .bloque-texto-g.color-primario.p-3.p-lg-5.p-md-4
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/tema2/7.png')})`}"
          )
          .bloque-texto-g__texto.p-lg-5.p-4
            p.mb-0 Las emociones forman parte del conflicto y pueden aportar información sobre necesidades, preocupaciones y experiencias de los actores. No obstante, una elevada intensidad emocional puede dificultar la escucha y la búsqueda de alternativas. La comunicación no violenta propone reconocer las observaciones, sentimientos, necesidades y peticiones presentes en la interacción, favoreciendo formas de comunicación más conscientes y empáticas (Rosenberg, 2006).
    
    p.mb-5(data-aos="fade-left") Liberar tensiones no significa eliminar las emociones ni desconocer el desacuerdo, sino crear condiciones para evitar su escalamiento y recuperar la capacidad de diálogo. Algunas acciones útiles son realizar una pausa, regular el tono de voz, escuchar sin interrumpir, parafrasear lo expresado, reconocer las emociones sin descalificarlas y formular preguntas abiertas. Estas prácticas favorecen la autorregulación y permiten regresar progresivamente al análisis de la situación.

    .tit.mb-5(data-aos="fade-right")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Decantar el diálogo

    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-left")
      .col-lg-8
        p.mb-4 El diálogo requiere transformar el intercambio de información en elementos que permitan avanzar hacia decisiones y acuerdos. Las experiencias de cooperación sociolaboral asociadas al Swedish Workplace Programme resaltan la importancia del diálogo y la colaboración para fortalecer relaciones constructivas entre los actores (FIP y NIR, 2025; Pontificia Universidad Javeriana y NIR, 2024). Decantar implica, en este sentido, organizar lo conversado y hacer visibles los avances alcanzados.
        p.mb-0 Después de una conversación extensa, resulta útil sintetizar los asuntos tratados, distinguir acuerdos y desacuerdos, precisar los temas pendientes e identificar las coincidencias que pueden convertirse en decisiones verificables. Una síntesis compartida permite comprobar que las partes comprendieron de manera similar lo conversado y facilita establecer qué se acordó, qué continúa pendiente, quién asumirá cada compromiso y cuál será el siguiente paso.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema2/8.png')


    separador
    #t_2_3.titulo-segundo.mb-5
      h2 2.3 Habilidades blandas para la concertación
      
    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .bloque-texto-g.bloque-texto-g--inverso.color-sec.p-4.p-lg-5.mb-0
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/tema2/9.png')})`}"
          )
          .bloque-texto-g__texto.p-lg-5.p-4
            p.mb-0 Las habilidades blandas atraviesan los diferentes momentos de la brújula del diálogo y permiten sostener conversaciones difíciles sin convertir las diferencias en ataques personales. La escucha empática y la expresión clara de necesidades constituyen elementos relevantes para establecer relaciones comunicativas respetuosas (Rosenberg, 2006). Asimismo, la cooperación, la confianza y la construcción conjunta constituyen elementos relevantes en experiencias de diálogo sociolaboral (FIP y NIR, 2025; Pontificia Universidad Javeriana y NIR, 2024).

    p.mb-5(data-aos="fade-right") En este componente, estas capacidades comprenden escucha activa, empatía, asertividad, liderazgo, trabajo en equipo, manejo de objeciones y orientación de grupos. Su aplicación permite comprender perspectivas diferentes, expresar desacuerdos respetuosamente, gestionar las propias respuestas y favorecer la búsqueda conjunta de alternativas. Por ello, no constituyen un momento aislado de la brújula, sino capacidades transversales que acompañan la generación de confianza, la focalización del conflicto, la gestión de tensiones y la construcción de acuerdos.

    .tit.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Mito vs. realidad del diálogo social

    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-right")
      .col-lg-3.d-none.d-lg-block
        img(src='@/assets/curso/tema2/10.png')
      .col-lg-9
        TabsA.color-acento-botones.mb-0
          .tarjeta.color-a.p-4(titulo="El diálogo social")
            .row.justify-content-center.align-items-center
              .col-lg-12 
                p.mb-4 #[b Enunciado:] “El diálogo social es lo mismo que negociar salarios o pliegos”.
                p.mb-4 #[b Clasificación:] mito.
                p.mb-0 #[b Retroalimentación:] el diálogo social abarca intercambio de información, consulta, negociación y concertación sobre asuntos laborales y sociales.
          .tarjeta.color-a.p-4(titulo="Prevención del conflicto")
            .row.justify-content-center.align-items-center
              .col-lg-12 
                p.mb-4 #[b Enunciado:] “El diálogo solo debe activarse cuando ya existe una crisis”.
                p.mb-4 #[b Clasificación:] mito.
                p.mb-0 #[b Retroalimentación:] los espacios preventivos ayudan a detectar tensiones y construir confianza antes de la escalada.
          .tarjeta.color-a.p-4(titulo="Negociación")
            .row.justify-content-center.align-items-center
              .col-lg-12 
                p.mb-4 #[b Enunciado:] “Negociar bien significa que una parte gana y la otra pierde”.
                p.mb-4 #[b Clasificación:] mito.
                p.mb-0 #[b Retroalimentación:] la concertación busca alternativas que reconozcan intereses y distribuyan compromisos de manera sostenible.
          .tarjeta.color-a.p-4(titulo="Transformación del conflicto")
            .row.justify-content-center.align-items-center
              .col-lg-12 
                p.mb-4 #[b Enunciado:] “El conflicto puede ser una oportunidad de aprendizaje y transformación”.
                p.mb-4 #[b Clasificación:] realidad.
                p.mb-0 #[b Retroalimentación:] cuando se tramita pacíficamente, permite visibilizar necesidades y revisar relaciones o decisiones.
          .tarjeta.color-a.p-4(titulo="Comunicación")
            .row.justify-content-center.align-items-center
              .col-lg-12 
                p.mb-4 #[b Enunciado:] “La escucha activa y la autorregulación influyen en la calidad de una mesa de diálogo”.
                p.mb-4 #[b Clasificación:] realidad.
                p.mb-0 #[b Retroalimentación:] la forma de comunicarse puede facilitar o bloquear el análisis de alternativas.


</template>

<script>
export default {
  name: 'Tema2',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
