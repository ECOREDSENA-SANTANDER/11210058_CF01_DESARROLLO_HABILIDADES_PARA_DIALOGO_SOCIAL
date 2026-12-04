<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>
  
  </template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Herramientas para el diálogo social',
      titulo: 'Cuestionario',
      introduccion:
        '<b> Objetivo:</b> valorar la comprensión del conflicto sociolaboral, el diálogo social, las habilidades para la concertación y la formulación, viabilidad y seguimiento de propuestas de solución.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Cuál es la diferencia principal entre un hecho y una percepción al analizar un conflicto?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'El hecho es verificable y la percepción es una interpretación.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'El hecho expresa intereses y la percepción establece compromisos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'El hecho representa una demanda y la percepción es una norma.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'El hecho corresponde a una emoción y la percepción a una prueba.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 2,
          texto: '¿Qué actores integran el tripartismo en el diálogo social?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Empresa, comunidad y proveedores.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Gobiernos, empleadores y trabajadores.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Autoridades judiciales, clientes y contratistas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Sindicatos, consumidores y medios de comunicación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 3,
          texto:
            '¿Qué actuación contribuye principalmente a generar confianza entre las partes?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Plantear exigencias sin explicar sus fundamentos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Evitar la entrega de información durante las reuniones.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Cumplir compromisos y establecer reglas de interacción.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Dar por resueltos los desacuerdos al finalizar el encuentro.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 4,
          texto: '¿Qué se busca al focalizar un conflicto sociolaboral?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Atender primero la posición del actor con mayor influencia.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Sustituir los intereses de las partes por una sola demanda.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Aplazar la discusión de los hechos hasta cerrar el acuerdo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Delimitar el problema central y distinguir hechos e intereses.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 5,
          texto:
            'Ante una conversación con elevada tensión emocional, ¿qué respuesta favorece el diálogo?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Reconocer las emociones y regular las respuestas impulsivas.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Solicitar compromisos definitivos antes de escuchar a las partes.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Interrumpir la conversación para evitar expresar desacuerdos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Insistir en las posiciones iniciales sin revisar las preocupaciones.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 6,
          texto: '¿Cuál es la función de decantar el diálogo?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Reemplazar las diferencias por una única interpretación oficial.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Organizar coincidencias, asuntos pendientes y posibles compromisos.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Priorizar los desacuerdos sin registrar avances parciales.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Concluir la negociación antes de valorar alternativas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 7,
          texto: '¿Qué comportamiento demuestra escucha activa?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Reformular la posición contraria para cuestionar su legitimidad.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Presentar una solución antes de escuchar el problema completo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Parafrasear y verificar que el mensaje fue comprendido.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Evitar preguntas para no interrumpir a los participantes.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 8,
          texto:
            '¿Qué caracteriza al diálogo social frente a una negociación exclusivamente salarial?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Se restringe a resolver discrepancias individuales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Se utiliza solo cuando existe una protesta o bloqueo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Prescinde de la participación de empleadores y trabajadores.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Incluye el intercambio de información, la consulta y la concertación.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 9,
          texto:
            'Antes de aplicar una norma a un conflicto concreto, ¿qué es necesario verificar?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Su vigencia en fuentes oficiales y su pertinencia para el caso.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Su aceptación informal por la mayoría de participantes.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Su similitud con acuerdos utilizados en otros países.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Su publicación en documentos no oficiales del sector.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 10,
          texto:
            '¿Qué criterio debe orientar el uso de modelos de relaciones laborales de otros países?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Reproducir sus procedimientos sin ajustes institucionales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Adaptar aprendizajes a las condiciones del contexto local.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Sustituir la legislación nacional por prácticas extranjeras.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Aplicar el mismo acuerdo a cualquier territorio productivo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 11,
          texto:
            '¿Qué acción expresa autorregulación en una conversación difícil?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Ocultar todas las emociones para no afectar la negociación.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Responder inmediatamente para conservar la iniciativa.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Reconocer la emoción y elegir una respuesta proporcional.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Evitar cualquier desacuerdo hasta finalizar la reunión.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 12,
          texto:
            '¿Cuáles son los cuatro componentes de la comunicación no violenta?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Hechos, sanciones, intereses y resultados.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Posiciones, objetivos, acuerdos y controles.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Emociones, responsabilidades, plazos y evidencias.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Observaciones, sentimientos, necesidades y peticiones.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 13,
          texto:
            'Ante la exigencia “toda la contratación debe ser local”, ¿qué acción favorece la negociación basada en intereses?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Examinar necesidades de empleo y oportunidades de desarrollo.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Aceptar de inmediato la exigencia sin verificar su viabilidad.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Rechazar la demanda antes de conocer a los participantes.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Reemplazar la demanda por una decisión unilateral de la empresa.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 14,
          texto: '¿Cómo debe utilizarse el modelo DiSC en este componente?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Como diagnóstico clínico de la personalidad de cada actor.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Como herramienta pedagógica de autorreflexión.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Como clasificación permanente que determina cada decisión.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Como criterio obligatorio para seleccionar representantes.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 15,
          texto: '¿Qué información resulta esencial en un mapeo de actores?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Únicamente los nombres de quienes asisten a las reuniones.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Solo las exigencias formuladas por el actor más afectado.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Intereses, capacidades, preocupaciones y aportes posibles.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Exclusivamente los compromisos acordados al final del proceso.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 16,
          texto: '¿Cuál de los siguientes compromisos es más verificable?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Fortalecer la comunicación cuando resulte necesario.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Promover la confianza entre todos los participantes.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Apoyar el cumplimiento de acuerdos de manera general.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Realizar reuniones mensuales, registrar actas y revisar acuerdos.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 17,
          texto:
            '¿Qué aspecto corresponde a la viabilidad institucional de una alternativa?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Comprobar las competencias de los actores responsables.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Calcular únicamente los recursos económicos disponibles.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Definir las emociones de cada participante de la reunión.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Estimar solo el tiempo requerido para ejecutar la actividad.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 18,
          texto:
            '¿Qué acciones forman parte de la gestión de riesgos en los acuerdos?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Aprobar compromisos antes de revisar sus restricciones.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Identificar, analizar, evaluar y tratar los riesgos.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Evitar registrar problemas para proteger la confianza.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Revisar únicamente los riesgos después de cerrar el pacto.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 19,
          texto:
            'En el caso del campo La Esperanza, ¿qué actuación facilita la construcción de alternativas de concertación?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Concentrarse solamente en levantar el bloqueo de inmediato.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Prometer la contratación local sin valorar perfiles disponibles.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Examinar las oportunidades laborales, la participación de proveedores locales, el estado de la vía y las competencias institucionales.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Atribuir la atención de todas las demandas a una sola parte.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 20,
          texto:
            '¿Qué debe incluir el seguimiento de un pacto de convivencia y concertación?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Solo la fecha de la reunión en que fue firmado.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Únicamente las posiciones iniciales de los participantes.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Exclusivamente las declaraciones generales de cooperación.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Indicadores, responsables, evidencias y mecanismos de ajuste.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
      ],
      mensaje_final_aprobado: 'Ha superado la actividad.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
  }),
}
</script>
