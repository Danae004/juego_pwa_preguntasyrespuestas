const preguntas = {
  problemas: [
    {
      pregunta: "¿Qué tan seguido te sientes saturado y sin ganas de estudiar?",
      respuestas: [
        { texto: "Frecuentemente", puntos: 40 },
        { texto: "En las asignaturas difíciles", puntos: 28 },
        { texto: "Poco, me se organizar", puntos: 28 },
        { texto: "Con las tareas y exámenes", puntos: 2 },
        { texto: "Por el transporte", puntos: 2 }
      ]
    },
    {
      pregunta: "¿Que haces para relajarte cuando te sientes saturado de actividades?",
      respuestas: [
        { texto: "Videojuegos", puntos: 27 },
        { texto: "Salir de fiesta", puntos: 23 },
        { texto: "Deporte", puntos: 16 },
        { texto: "Escuchar música", puntos: 8 },
        { texto: "Dormir", puntos: 6 }
      ]
    },
    {
      pregunta: "¿Qué tal andas durmiendo últimamente?",
      respuestas: [
        { texto: "Oso bebe hibernando (10 hrs)", puntos: 41 },
        { texto: "Mapache ojeroso (4-5 hrs)", puntos: 23 },
        { texto: "Estado catatónico (8 hrs)", puntos: 20 },
        { texto: "Gallo despertador (6-7 hrs)", puntos: 9 },
        { texto: "Tecolote < 4 horas", puntos: 6 }
      ]
    },
    {
      pregunta: "¿En la escuela siento que puedo ser yo completamente?",
      respuestas: [
        { texto: "Normal a veces si y otras no", puntos: 56 },
        { texto: "Medo ignorado", puntos: 22 },
        { texto: "Soy influencer", puntos: 16 },
        { texto: "Rechazado, aquí ando", puntos: 4 },
        { texto: "Me da igual", puntos: 2 }
      ]
    },
    {
      pregunta: "¿La información personal que publicas en redes sociales podría ser perjudicial?",
      respuestas: [
        { texto: "Si, para mi familia o amigos", puntos: 59 },
        { texto: "No expongo información", puntos: 22 },
        { texto: "Depende de los contactos", puntos: 16 },
        { texto: "No tengo idea", puntos: 4 },
        { texto: "Para nada", puntos: 2 }
      ]
    },
    {
      pregunta: "¿Que tan presionado te sientes al encajar entre los compañeros?",
      respuestas: [
        { texto: "Desacuerdos pero los ignoro", puntos: 46 },
        { texto: "Me llevo bien con todos", puntos: 42 },
        { texto: "Me caen mal todos", puntos: 6 },
        { texto: "Me da igual", puntos: 4 },
        { texto: "Me llevo bien con 1 o 2", puntos: 2 }
      ]
    },
    {
      pregunta: "¿El entorno escolar te impide ser tu mismo?",
      respuestas: [
        { texto: "A veces, pero sobrevivo", puntos: 33 },
        { texto: "No, pero me salgo con la mía", puntos: 32 },
        { texto: "Si, me roban mi brillo", puntos: 30 },
        { texto: "Yo los tengo estresados", puntos: 3 },
        { texto: "No aplica en mi", puntos: 2 }
      ]
    },
    {
      pregunta: "¿Te has saltado alguna comida?",
      respuestas: [
        { texto: "Si, para ahorrar dinero", puntos: 33 },
        { texto: "Si por dormir de más", puntos: 30 },
        { texto: "Nunca", puntos: 23 },
        { texto: "A veces más de una", puntos: 8 },
        { texto: "Si, por falta de tiempo", puntos: 3 }
      ]
    },
    {
      pregunta: "¿Cuántas veces al mes visitas tu lugar de origen?",
      respuestas: [
        { texto: "Cada fin de semana", puntos: 34 },
        { texto: "Todos los días", puntos: 29 },
        { texto: "Una vez al mes", puntos: 18 },
        { texto: "Solo en Navidad", puntos: 4 },
        { texto: "3 veces por año", puntos: 2 }
      ]
    },
    {
      pregunta: "¿Qué es lo que te gustaría comprarte y no has podido?",
      respuestas: [
        { texto: "Laptop o Celular", puntos: 55 },
        { texto: "Ropa", puntos: 32 },
        { texto: "Comida favorita", puntos: 4 },
        { texto: "Nada", puntos: 3 },
        { texto: "Un auto", puntos: 2 }
      ]
    }
  ],

  saludMental: [
    {
      pregunta: "¿Influyen las redes sociales en los estándares de belleza con modelos extremadamente delgados?",
      respuestas: [
        { texto: "Totalmente", puntos: 61 },
        { texto: "Regularmente", puntos: 28 },
        { texto: "Mínimamente", puntos: 5 },
        { texto: "Depende de su autoestima", puntos: 4 },
        { texto: "Para nada", puntos: 2 }
      ]
    },
    {
      pregunta: "¿Qué comentarios o acciones externas crees que pueden orientarte a llegar a la anorexia?",
      respuestas: [
        { texto: "Comparativas, bromas, burlas", puntos: 66 },
        { texto: "Tu mismo, al verte al espejo", puntos: 26 },
        { texto: "Es más psicológico", puntos: 4 },
        { texto: "Comentarios de tu pareja", puntos: 3 },
        { texto: "Depende de la autoestima", puntos: 2 }
      ]
    },
    {
      pregunta: "¿Qué tan seguido olvidas por que entras a una habitación?",
      respuestas: [
        { texto: "Rara vez", puntos: 41 },
        { texto: "Casi siempre", puntos: 20 },
        { texto: "Regularmente", puntos: 19 },
        { texto: "Muy seguido", puntos: 17 },
        { texto: "Nunca", puntos: 3 }
      ]
    },
    {
      pregunta: "¿Por qué si sabes exactamente lo qué tienes que hacer, simplemente no lo haces?",
      respuestas: [
        { texto: "Flojera", puntos: 49 },
        { texto: "Procrastinar", puntos: 24 },
        { texto: "Si lo hago", puntos: 23 },
        { texto: "Por que se me olvida", puntos: 3 },
        { texto: "No lo se", puntos: 2 }
      ]
    },
    {
      pregunta: "¿Qué responsabilidades académicas te frustran más?",
      respuestas: [
        { texto: "Exámenes", puntos: 40 },
        { texto: "Proyectos", puntos: 22 },
        { texto: "Tareas", puntos: 12 },
        { texto: "Pasar la materia", puntos: 11 },
        { texto: "Ser lo esperado", puntos: 10 }
      ]
    },
    {
      pregunta: "¿Qué haces para evitar situaciones que te ponen ansioso?",
      respuestas: [
        { texto: "Escuchar música", puntos: 46 },
        { texto: "Respiraciones lentas", puntos: 26 },
        { texto: "Pensar positivo", puntos: 21 },
        { texto: "Salir a fumar", puntos: 3 },
        { texto: "Juego de mesa", puntos: 2 }
      ]
    },
    {
      pregunta: "¿En que piensas cuando te distraes en clases?",
      respuestas: [
        { texto: "Problemas y más problemas", puntos: 54 },
        { texto: "Familia", puntos: 18 },
        { texto: "Pareja", puntos: 10 },
        { texto: "Pendientes", puntos: 9 },
        { texto: "En el futuro", puntos: 4 }
      ]
    },
    {
      pregunta: "¿Por qué has perdido interés en actividades que antes disfrutabas?",
      respuestas: [
        { texto: "Preocupaciones", puntos: 43 },
        { texto: "He cambiado", puntos: 26 },
        { texto: "Compañeros", puntos: 23 },
        { texto: "Sigo igual", puntos: 6 },
        { texto: "Cansancio", puntos: 2 }
      ]
    },
    {
      pregunta: "¿Cuando te sientes estresado, qué notas en ti?",
      respuestas: [
        { texto: "Mal humor", puntos: 46 },
        { texto: "Desesperación", puntos: 33 },
        { texto: "Enojo", puntos: 18 },
        { texto: "Tristeza", puntos: 2 },
        { texto: "Todas las anteriores", puntos: 1 }
      ]
    },
    {
      pregunta: "¿Qué actividad de la vida universitaria sientes que te estresa más rápido?",
      respuestas: [
        { texto: "Exámenes", puntos: 36 },
        { texto: "Trabajo en equipo", puntos: 26 },
        { texto: "Ruido de los alumnos", puntos: 18 },
        { texto: "Economía", puntos: 13 },
        { texto: "Todas", puntos: 4 }
      ]
    }
  ],

  adicciones: [
    {
      pregunta: "¿Cómo se comportan algunas personas cuando consumen alcohol?",
      respuestas: [
        { texto: "El llorón o llorona", puntos: 31 },
        { texto: "El alucín(a)", puntos: 22 },
        { texto: "El boxeador(a)", puntos: 18 },
        { texto: "El besucón(a)", puntos: 15 },
        { texto: "Bella(o) durmiente", puntos: 4 }
      ]
    },
    {
      pregunta: "¿Cuál es la causa por la que tomas alcohol?",
      respuestas: [
        { texto: "Por gusto", puntos: 40 },
        { texto: "No tomo", puntos: 22 },
        { texto: "Desamor", puntos: 14 },
        { texto: "Presión social", puntos: 10 },
        { texto: "Problemas", puntos: 9 }
      ]
    },
    {
      pregunta: "¿Cuál crees que es el motivo principal para iniciar el consumo de marihuana?",
      respuestas: [
        { texto: "Problema emocionales", puntos: 42 },
        { texto: "Para experimentar", puntos: 27 },
        { texto: "Presión social", puntos: 17 },
        { texto: "Uso médicos", puntos: 8 },
        { texto: "Todas", puntos: 5 }
      ]
    },
    {
      pregunta: "¿Qué sensaciones esperan las personas al consumir tabaco?",
      respuestas: [
        { texto: "Tranquilizarse", puntos: 36 },
        { texto: "Relajarse", puntos: 27 },
        { texto: "Aliviar estrés o ansiedad", puntos: 19 },
        { texto: "Placer o satisfacción", puntos: 13 },
        { texto: "Desconozco", puntos: 6 }
      ]
    },
    {
      pregunta: "¿Cómo detectas que una persona que consume marihuana?",
      respuestas: [
        { texto: "Pro el olor", puntos: 41 },
        { texto: "Pro su comportamiento", puntos: 28 },
        { texto: "Por el aspecto", puntos: 26 },
        { texto: "No se percibirlos", puntos: 4 },
        { texto: "Todo lo anterior", puntos: 1 }
      ]
    },
    {
      pregunta: "¿Cómo reaccionas cuando pierdes en un videojuego?",
      respuestas: [
        { texto: "No pasa nada, continuo normal", puntos: 40 },
        { texto: "Me molesto conmigo y el equipo", puntos: 28 },
        { texto: "Me enojo bastante y necesito un respiro", puntos: 13 },
        { texto: "Le hecho la culpa a todos", puntos: 8 },
        { texto: "Empiezo a insultar a los demás", puntos: 4 }
      ]
    },
    {
      pregunta: "¿A quién le contestarías primero los mensajes?",
      respuestas: [
        { texto: "A mi pareja", puntos: 44 },
        { texto: "A mi crush", puntos: 25 },
        { texto: "A mi ex", puntos: 11 },
        { texto: "Familia", puntos: 10 },
        { texto: "No contesto", puntos: 4 }
      ]
    },
    {
      pregunta: "Si tu teléfono pudiera hablar ¿Qué te diría?",
      respuestas: [
        { texto: "Déjame descansar, please.", puntos: 43 },
        { texto: "No seas migajero", puntos: 22 },
        { texto: "Déjala ir", puntos: 14 },
        { texto: "Déjame cargar al 100%", puntos: 6 },
        { texto: "Sal al aire libre", puntos: 2 }
      ]
    },
    {
      pregunta: "¿Qué red social usas más para estalkear?",
      respuestas: [
        { texto: "Instagram", puntos: 39 },
        { texto: "Facebook", puntos: 22 },
        { texto: "TikTok", puntos: 12 },
        { texto: "Ninguna", puntos: 13 },
        { texto: "WhatsApp", puntos: 10 }
      ]
    },
    {
      pregunta: "¿Cuánto tiempo pospones tu hora de sueño por estar en redes sociales?",
      respuestas: [
        { texto: "15 minutos", puntos: 29 },
        { texto: "30 minutos", puntos: 25 },
        { texto: "Más de 1 hora", puntos: 23 },
        { texto: "45 minutos", puntos: 20 },
        { texto: "Casi nada", puntos: 4 }
      ]
    }
  ],

  emociones: [
    {
      pregunta: "¿Cómo se comportan algunas personas cuando consumen alcohol?",
      respuestas: [
        { texto: "El lloron o llorona", puntos: 31 },
        { texto: "El alucin(a)", puntos: 22 },
        { texto: "El boxeador(a)", puntos: 18 },
        { texto: "El besucon(a)", puntos: 15 },
        { texto: "Bella(o) durmiente", puntos: 4 }
      ]
    },
    {
      pregunta: "¿Cuál es la causa por la que tomas alcohol?",
      respuestas: [
        { texto: "Por gusto", puntos: 40 },
        { texto: "No tomo", puntos: 22 },
        { texto: "Desamor", puntos: 14 },
        { texto: "Presión social", puntos: 10 },
        { texto: "Problemas", puntos: 9 }
      ]
    },
    {
      pregunta: "¿Cuál crees que es el motivo principal para iniciar el consumo de marihuana?",
      respuestas: [
        { texto: "Problema emocionales", puntos: 42 },
        { texto: "Para experimentar", puntos: 27 },
        { texto: "Presión social", puntos: 17 },
        { texto: "Uso médicos", puntos: 8 },
        { texto: "Todas", puntos: 5 }
      ]
    },
    {
      pregunta: "¿Qué sensaciones esperan las personas al consumir tabaco?",
      respuestas: [
        { texto: "Tranquilizarse", puntos: 36 },
        { texto: "Relajarse", puntos: 27 },
        { texto: "Aliviar estrés o ansiedad", puntos: 19 },
        { texto: "Placer o satisfacción", puntos: 13 },
        { texto: "Desconozco", puntos: 6 }
      ]
    },
    {
      pregunta: "¿Cómo detectas que una persona que consume marihuana?",
      respuestas: [
        { texto: "Pro el olor", puntos: 41 },
        { texto: "Pro su comportamiento", puntos: 28 },
        { texto: "Por el aspecto", puntos: 26 },
        { texto: "No se percibirlos", puntos: 4 },
        { texto: "Todo lo anterior", puntos: 1 }
      ]
    },
    {
      pregunta: "¿Cómo reaccionas cuando pierdes en un videojuego?",
      respuestas: [
        { texto: "No pasa nada, continuo normal", puntos: 40 },
        { texto: "Me molesto conmigo y el equipo", puntos: 28 },
        { texto: "Me enoj bastante y necesito un respiro", puntos: 13 },
        { texto: "Le hecho la culpa a todos", puntos: 8 },
        { texto: "Empiezo a insultar a los demás", puntos: 4 }
      ]
    },
    {
      pregunta: "¿A quién le contestarías primero los mensajes?",
      respuestas: [
        { texto: "A mi pareja", puntos: 44 },
        { texto: "A mi crush", puntos: 25 },
        { texto: "A mi ex", puntos: 11 },
        { texto: "Familia", puntos: 10 },
        { texto: "No contesto", puntos: 4 }
      ]
    },
    {
      pregunta: "Si tu teléfono pudiera hablar ¿Qué te diría?",
      respuestas: [
        { texto: "Dejame en paz", puntos: 43 },
        { texto: "No seas migajero", puntos: 22 },
        { texto: "Dejala ir", puntos: 14 },
        { texto: "Dejame cargar al 100%", puntos: 6 },
        { texto: "Sal al aire libre", puntos: 2 }
      ]
    },
    {
      pregunta: "¿Qué red social usas más para estalkear?",
      respuestas: [
        { texto: "Instagram", puntos: 39 },
        { texto: "Facebook", puntos: 22 },
        { texto: "TikTok", puntos: 12 },
        { texto: "Ninguna", puntos: 13 },
        { texto: "WhatsApp", puntos: 10 }
      ]
    },
    {
      pregunta: "¿Cuánto tiempo pospones tu hora de sueño por estar en redes sociales?",
      respuestas: [
        { texto: "15 minutos", puntos: 29 },
        { texto: "30 minutos", puntos: 25 },
        { texto: "Más de 1 hora", puntos: 23 },
        { texto: "45 minutos", puntos: 20 },
        { texto: "Casi nada", puntos: 4 }
      ]
    }
  ]
};