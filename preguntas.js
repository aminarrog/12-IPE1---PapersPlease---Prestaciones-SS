/* =====================================================================
   FOLIPE: VENTANILLA DE LA SEGURIDAD SOCIAL  ·  preguntas.js
   AUTORÍA: ALFONSO MIÑARRO GIMÉNEZ · LICENCIA: CC BY-NC-SA
   ---------------------------------------------------------------------
   ESTE ARCHIVO ES PARA EL DOCENTE. Aquí se edita TODO el contenido del
   juego (casos, preguntas, frases cómicas, rangos…) sin tocar el motor
   que está en index.html.

   CÓMO EDITARLO
   ─────────────
   • Cada FASE (jornada) tiene: id, titulo, descripcion, tiempoPorCaso
     (segundos), jefeInicio (mensaje del jefe al empezar), manual (guía
     rápida que el alumno puede consultar) y un array "casos".

   • Cada CASO (expediente) tiene estos campos:
       solicitante      → Nombre y edad. Si empieza por "Doña/Dña/Sra." el
                          avatar será femenino; si pone "(63 años)" o más,
                          el avatar tendrá canas.
       situacion        → Texto breve que cuenta qué le pasa.
       documentoResumen → Datos del expediente. UNA LÍNEA por dato con el
                          formato  "Etiqueta: valor"  separadas por \n
       pregunta         → La decisión que debe tomar el alumno.
       opciones         → 2 o 3 sellos (textos de los botones). Si empiezan
                          por ✅ el solicitante se pondrá contento; si
                          empiezan por ❌ se pondrá furioso. Si no llevan
                          emoji ✅/❌, el solicitante se alegra solo cuando
                          el sello elegido es el correcto.
       correcta         → Posición de la opción correcta (0 = primera,
                          1 = segunda, 2 = tercera).
       explicacion      → Norma exacta que se muestra al alumno al sellar.
       dialogo          → (opcional) Lo que dice el solicitante al llegar.
       avatar           → (opcional) Ajustes del dibujo, p. ej.
                          { extras:["casco","gafas"], estilo:"calvo" }
                          extras posibles: gafas, bigote, barba, corbata,
                          casco, gorra, sombrero, vendaje, panuelo, muleta,
                          mono.   estilos: bald, calvo, short, long, bun,
                          curly, punk.
       serio            → (opcional) true = caso delicado: sin bromas.
       reaccionOk / reaccionKo → (opcional) frases propias del solicitante
                          cuando se le concede / deniega.

   • Para AÑADIR un caso: copia uno existente dentro del array "casos" de
     su fase, cambia los textos y no olvides la coma entre casos.
   • Para BORRAR un caso: elimina el bloque { ... } completo (y su coma).
   • Para AÑADIR una fase: copia una fase entera (id, titulo, ... casos).
   • Cuidado con las comillas: usa "comillas dobles" para los textos y
     'comillas simples' (o « ») para citar dentro del texto.
   ===================================================================== */

window.GAME_DATA = {

  /* ───────────── PODIO EN GOOGLE SHEETS (opcional) ─────────────
     Pega aquí la URL de la aplicación web de tu Apps Script (acaba en /exec).
     Cada grupo usa su propia copia de la hoja y su propia URL: basta con
     cambiar este enlace en la copia del juego de ese grupo.
     Déjala vacía ("") para jugar sin podio. */
  podio: {
    url: "https://script.google.com/macros/s/AKfycbx1nyP-MEZV4tY2LsQngO2oJQorC8cl52-B30zZF-RvJG7xe-KDJp2dcnXk_dXWExxd9Q/exec"
  },

  /* ───────────── AJUSTES DE LA PARTIDA (opcional) ───────────── */
  config: {
    // IMÁGENES: nº de solicitante (orden de aparición, 1-31) -> nº de archivo solNN_*.png de la carpeta img/.
    // Si un solicitante no aparece aquí usa su propio número. Permite reutilizar un dibujo en varios casos.
    imagenes: {
      16:25, 17:27, 18:17, 19:18, 20:21, 21:24, 22:19, 23:28,
      24:23, 25:26, 26:25, 27:22, 28:29, 29:31, 30:30, 31:21
    },
    meritoInicial: 50,        // mérito con el que empieza (0-100)
    meritoAcierto: 15,        // puntos de mérito por acertar
    meritoRapido: 5,          // bonus si se responde con más del 50 % del tiempo
    umbralFinal: 70,          // % de aciertos para ver el final bueno (imagen final_bueno.jpg + fanfarria); por debajo, final malo
    meritoError: -30,         // puntos por fallar o agotar el tiempo
    meritoPromocion: 100,     // mérito necesario para ascender
    meritoTrasPromocion: 35,  // mérito con el que se queda tras ascender
    meritoTrasDegradacion: 60,// mérito con el que se queda tras una degradación
    rangoInicial: 1,          // posición inicial en "rangos" (1 = Auxiliar)
    estrellas: 3,             // reclamaciones permitidas por jornada
    consultasGratis: 2,       // consultas gratuitas del Manual SS por fase
    penalManual: 10,          // mérito que cuesta cada consulta extra
    pausaFeedbackMs: 2500     // tiempo de auto-avance tras un acierto
  },

  /* ───────────── ESCALAFÓN: ascensos y degradaciones ───────────── */
  rangos: [
    { nombre: "Becario/a del Sótano", sueldo: "0 € (te pagamos en «experiencia»)",
      epilogo: "Terminas tus días en el sótano catalogando expedientes de 1987, con una máquina de café que te debe un cambio. Eso sí: ya te sabes medio reglamento de memoria. Repasa el informe de errores y vuelve a intentarlo." },
    { nombre: "Auxiliar Administrativo/a", sueldo: "1.221 € en 14 pagas (el SMI 2026, qué casualidad)",
      epilogo: "Sigues de Auxiliar Administrativo: ni ascenso ni despido. Tu jefe te llama «el de siempre». Repasa el informe y apunta más alto." },
    { nombre: "Oficial de 2ª", sueldo: "1.350 € brutos",
      epilogo: "Oficial de 2ª: ya sabes dónde está la fotocopiadora y quién la rompió. Buen trabajo, pero todavía hay normas que se te escapan." },
    { nombre: "Oficial de 1ª", sueldo: "1.600 € brutos",
      epilogo: "Oficial de 1ª: tienes mesa propia y una grapadora de uso exclusivo. Casi nadie sabe tu nombre, y en la Administración eso es buena señal." },
    { nombre: "Jefe/a de Negociado", sueldo: "1.950 € brutos",
      epilogo: "Jefe/a de Negociado: ahora firmas lo que antes sellabas. La diferencia es que ahora la culpa es tuya. ¡Enhorabuena!" },
    { nombre: "Jefe/a de Sección", sueldo: "2.450 € brutos",
      epilogo: "Jefe/a de Sección: tienes despacho con ventana. La ventana da a otra ventana, pero ventana al fin y al cabo." },
    { nombre: "Subdirector/a Provincial", sueldo: "3.200 € y sándwich de queso",
      epilogo: "Subdirector/a Provincial: te invitan a congresos con sándwich de queso y lanyard. Dominas la Seguridad Social casi mejor que el BOE." },
    { nombre: "Director/a Provincial del INSS", sueldo: "5.101,20 € (¡la base máxima de cotización 2026!)",
      epilogo: "Director/a Provincial: apruebas planes estratégicos que nadie lee y cobras la base máxima de cotización. Un paso más y tocas el cielo ministerial." },
    { nombre: "Ministro/a (en funciones)", sueldo: "Coche oficial y sueldo sin tope",
      epilogo: "¡MINISTRO/A! Coche oficial, escolta y atril propio. Bueno… «en funciones», o sea, sin presupuesto. Pero conoces la Seguridad Social mejor que nadie. ¡Matrícula de honor!" }
  ],

  /* ───────────── LOS JEFES (aparecen al ascender/degradar) ───────────── */
  jefes: [
    { nombre: "Don Fulgencio Sellés", cargo: "Jefe de Personal" },
    { nombre: "Doña Hortensia Pliego", cargo: "Directora de Recursos Humanos" }
  ],

  /* ───────────── FRASES CÓMICAS Y SATÍRICAS ───────────── */
  frases: {
    solicitanteContento: [
      "¡Menos mal! Ya iba a pedir asilo político en la cafetería.",
      "¡Gracias, Folipe! Eres el único funcionario que funciona.",
      "¡Bendito sello! Lo voy a enmarcar junto al título de la ESO.",
      "¡Qué eficiencia! Casi parece que estamos en Suecia.",
      "Te invito a un café. De máquina. Que no se diga que no agradezco.",
      "¡Por fin! Pensaba que esto se resolvía por silencio administrativo."
    ],
    solicitanteEnfadado: [
      "¡Esto es un atraco con membrete oficial!",
      "¡Voy a escribir al Defensor del Pueblo! ¡Y al del pueblo de al lado!",
      "¡Exijo la hoja de reclamaciones! … ¿Cómo que se han acabado las hojas?",
      "¡Mi cuñado conoce a un concejal! ¡Esto no quedará así!",
      "¡Llevo tres horas en la cola para esto! ¡Me llevo hasta el bolígrafo!",
      "¡Vergüenza! En mis tiempos esto se arreglaba con una cesta de embutidos."
    ],
    solicitanteTiempo: [
      "¡Llevo tanto esperando que he echado raíces!",
      "¡Me he echado una siesta y han cambiado el Gobierno!",
      "¡Ha prescrito hasta mi paciencia!"
    ],
    folipeAcierto: [
      "¡Sellado y archivado!",
      "Otro expediente al saco… digo, al archivo.",
      "El reglamento y yo: inseparables.",
      "¡Tinta, tinta, tinta! ¡Soy el rey del tampón!",
      "Y sin mirar el reloj. Bueno, un poquito."
    ],
    folipeError: [
      "Ay… ese sello pesaba más de lo que parecía.",
      "Anotado: no volver a fiarme de mi instinto.",
      "Creo que me he equivocado. El café no me hace efecto.",
      "Eso no estaba en mis apuntes… ¿o sí?",
      "Qué mal. Menos mal que el sello se puede lavar. (No se puede.)"
    ],
    folipeTiempo: [
      "¡Se me ha pasado el plazo! Ahora lo llaman «silencio administrativo».",
      "El café se enfría y el plazo prescribe. Todo a la vez.",
      "¡Me he quedado leyendo el cartel de la pared!"
    ],
    folipeSerioOk: ["Tramitado. Gracias por su paciencia.", "Resuelto conforme a la norma."],
    folipeSerioKo: ["Me he equivocado. Debo revisar la norma con más cuidado.", "Error mío. Lo corregiré."],
    carteles: [
      "Hoy NO se atiende sin cita previa (ni con ella).",
      "Plazo medio de resolución: «pronto».",
      "Este organismo no se hace responsable de su paciencia.",
      "Silencio administrativo: la forma más rápida de decir NO.",
      "Se ruega no pedir fotocopias. La fotocopiadora está de baja (IT).",
      "Café: 1 €. Café con prisa: 2 €.",
      "Para quejas, pulse 1. Para más quejas, vuelva a pulsar 1.",
      "El funcionario que lea esto está de vacaciones. Ya vuelve."
    ],
    ascenso: [
      "Folipe, la Dirección está emocionada con su manera de estampar sellos. Queda ascendido a {rango}. Sueldo: {sueldo}. Le entregamos un llavero conmemorativo (de plástico).",
      "¡Magnífico! Con usted en la ventanilla hasta el silencio administrativo se da prisa. Nuevo cargo: {rango}. Cobrará: {sueldo}. Y una silla con ruedas (una).",
      "Folipe, el Ministerio ha decidido que usted vale más que su fotocopiadora. Ascenso a {rango}. Sueldo: {sueldo}. No lo celebre con tampones ajenos.",
      "Su productividad ha sorprendido incluso a quienes no miran la productividad. Promocionado a {rango}. Nómina: {sueldo}. Enhorabuena y no se emocione."
    ],
    degradacion: [
      "Folipe, ese sello nos ha costado una sanción y dos reuniones. Queda degradado a {rango}. Sueldo: {sueldo}. Le dejamos el bolígrafo, por humanidad.",
      "Con todo el cariño del mundo: está usted degradado a {rango}. Nueva nómina: {sueldo}. Si lo hace bien, quizá le devolvamos la grapadora.",
      "Folipe, hemos descubierto que a usted se le da mejor tener menos responsabilidad. Nuevo puesto: {rango}. Sueldo: {sueldo}. No es un castigo, es una… reorganización.",
      "Los vecinos de la cola le envían sus saludos y sus reclamaciones. Pasa usted a {rango}. Percibirá: {sueldo}. Mucho ánimo y poca tinta."
    ],
    degradacionSotano: [
      "Folipe, ya no podemos degradarle más: el sótano es el último escalón. Le asignamos 3 cajas de expedientes de 1987. Con cariño, la Dirección."
    ],
    expedienteDisciplinario: [
      "Demasiadas reclamaciones en una sola jornada. Se abre expediente disciplinario y la ventanilla queda CERRADA por hoy. Desayune fuerte y repase la normativa.",
      "Tres reclamaciones en un día es un récord que solo habíamos visto en el Libro Guinness de las colas. Ventanilla cerrada. Reflexione."
    ],
    finJornada: {
      excelente: [
        "Jornada impecable, Folipe. Hasta el reglamento le ha pedido un autógrafo.",
        "Ni un fallo grave. La Dirección sospecha que está usted copiando del BOE. Siga así."
      ],
      bien: [
        "Jornada correcta. Ni lo bastante buena para un ascenso, ni lo bastante mala para llamar al sindicato.",
        "Aprobado raspado, pero aprobado. En la Administración es sinónimo de excelencia."
      ],
      mal: [
        "Jornada… peculiar. Los ciudadanos han presentado más quejas que expedientes. Repase la normativa.",
        "Ha sellado usted con una convicción admirable y una precisión mejorable. Estudie."
      ]
    },
    manualCaro: [
      "El Manual ahora es de pago: «Tasa por consulta de normativa». Se descuentan {penal} puntos de mérito.",
      "La Dirección ha cobrado por consultar el manual. Qué casualidad: {penal} puntos de mérito menos."
    ]
  },

  /* ═══════════════════════════ LAS FASES ═══════════════════════════ */
  fases: [

    /* ───────────────────────── FASE 1 ───────────────────────── */
    {
      id: 1,
      titulo: "Jornada 1 · Estructura, autónomos y obligaciones de la empresa",
      descripcion: "Tu primer día en la ventanilla: principio de solidaridad, niveles de protección, regímenes de la Seguridad Social, autónomos (RETA) y obligaciones de la empresa.",
      tiempoPorCaso: 45,
      jefeInicio: "Bienvenido a la ventanilla nº 7, Folipe. Hoy toca estructura de la Seguridad Social. Recuerde: el cliente siempre tiene razón… salvo que el reglamento diga lo contrario, que suele decirlo.",
      manual: [
        { titulo: "Principio de solidaridad (art. 41 CE)", puntos: [
          "Solidaridad entre rentas altas y bajas, sanos y enfermos, generaciones y entre empleados y desempleados.",
          "También entre todos los ciudadanos a través de los impuestos."
        ]},
        { titulo: "Niveles de protección", puntos: [
          "CONTRIBUTIVO: trabajadores y familias que residen y trabajan en España.",
          "NO CONTRIBUTIVO: españoles residentes sin cotización suficiente (asistencia sanitaria, IP, jubilación, subsidio de desempleo, IMV)."
        ]},
        { titulo: "Regímenes", puntos: [
          "GENERAL: cuenta ajena no incluida en especiales.",
          "ESPECIALES: autónomos, agrarios por cuenta propia, mar, minería, funcionarios y estudiantes menores de 28 años."
        ]},
        { titulo: "Autónomos (RETA)", puntos: [
          "Mayores de 18 por cuenta propia, familiares colaboradores no asalariados, socios de CB/colectivas/comanditarias y administradores de SL/SA con control efectivo.",
          "Cotizan por tramos de rendimiento neto (12 generales + 3 reducidos). En 2026 el tipo total es 31,5 % (CC 28,3 % + MEI 0,9 % + CP 1,3 % + cese 0,9 % + FP 0,1 %).",
          "Tarifa plana nuevos autónomos: 80 €/mes durante 12 meses (≈ 88,64 € reales con el MEI de 2026), prorrogable otros 12 si el rendimiento neto es inferior al SMI (1.221 €/mes en 2026; 1.286 € desde 1-1-2027)."
        ]},
        { titulo: "Obligaciones de la empresa", puntos: [
          "AFILIACIÓN: una sola vez en la vida laboral. ALTA: previa al inicio del trabajo. BAJA: plazo de 3 días naturales.",
          "Cuotas en la TGSS al mes siguiente: CC 23,6 % + MEI 0,75 % (el trabajador paga 4,7 % + 0,15 %); desempleo 5,5 % (general) o 6,7 % (resto de temporales); FOGASA 0,2 %; FP 0,6 %.",
          "Horas extras: 23,6 % ordinarias / 12 % fuerza mayor."
        ]}
      ],
      casos: [
        {
          solicitante: "Don Evaristo Cálculo (45 años)",
          situacion: "Cobra un sueldazo y protesta porque sus cotizaciones e impuestos también sirven para pagar la sanidad de gente que gana menos que él. Exige un «reembolso inmediato por solidaridad forzosa».",
          documentoResumen: "Trámite: Reclamación de reembolso de cotizaciones\nNivel de ingresos: Alto (base de cotización máxima)\nMotivo: «No me parece justo ayudar a otros»\nNorma invocada: Art. 41 de la Constitución Española",
          pregunta: "¿Qué principio del sistema explica que quienes más aportan ayuden a quienes menos tienen?",
          opciones: ["🤝 SOLIDARIDAD", "💰 CAPITALIZACIÓN INDIVIDUAL", "🎲 LOTERÍA ADMINISTRATIVA"],
          correcta: 0,
          explicacion: "Principio de solidaridad (art. 41 CE): se reparte el esfuerzo entre rentas altas y bajas, sanos y enfermos, generaciones presentes y pasadas, empleados y desempleados, y entre todos vía impuestos. No hay reembolsos individuales.",
          dialogo: "¡Pago más que mi vecino y encima lo llaman «solidaridad»! ¡Exijo un reembolso… y una grapadora gratis!"
        },
        {
          solicitante: "Doña Remedios Ocaso (67 años)",
          situacion: "Española residente de toda la vida que dedicó su vida a cuidar de su familia: nunca cotizó lo suficiente. Pide una pensión de jubilación.",
          documentoResumen: "Trámite: Pensión de jubilación\nResidencia: Española, residente en España\nCotización acreditada: Insuficiente\nRecursos propios: Ninguno",
          pregunta: "¿A qué nivel de protección puede acogerse?",
          opciones: ["📗 CONTRIBUTIVO", "📘 NO CONTRIBUTIVO", "📕 NINGUNO, QUE SE LAS APAÑE"],
          correcta: 1,
          explicacion: "Nivel NO contributivo: para españoles residentes sin cotización suficiente (asistencia sanitaria, IP, jubilación, subsidio de desempleo, IMV). El contributivo exige haber cotizado trabajando y residiendo en España.",
          dialogo: "Cuidé de toda mi familia durante 40 años. Sin nómina, pero con una agenda más apretada que la de un ministro."
        },
        {
          solicitante: "Don Aurelio Picapiedra (38 años)",
          situacion: "Trabaja por cuenta ajena en una mina, a cientos de metros bajo tierra. Su empresa duda de dónde encuadrarlo.",
          documentoResumen: "Trámite: Encuadramiento en la Seguridad Social\nActividad: Minería (cuenta ajena)\nContrato: Indefinido\nEmpresa: Carbones El Pozo, S.L.",
          pregunta: "¿En qué régimen debe estar encuadrado?",
          opciones: ["🏢 RÉGIMEN GENERAL", "⛏️ RÉGIMEN ESPECIAL (MINERÍA)", "🧑‍💼 RETA (AUTÓNOMOS)"],
          correcta: 1,
          explicacion: "Régimen General: cuenta ajena NO incluida en los especiales. Regímenes Especiales: autónomos, agrarios por cuenta propia, mar, minería, funcionarios y estudiantes menores de 28 años. Un minero por cuenta ajena va al especial de minería.",
          dialogo: "Bajo a 500 metros cada día y mi empresa me pregunta si estoy en el régimen general. ¡Yo estoy en el sótano de la vida!",
          avatar: { extras: ["casco"] }
        },
        {
          solicitante: "Doña Marta Gestiona (41 años)",
          situacion: "Es administradora única de una SL y ejerce el control efectivo de la sociedad. Pregunta si tiene que darse de alta como autónoma.",
          documentoResumen: "Trámite: Consulta de alta en RETA\nCargo: Administradora única de «Gestiona y Aprende, S.L.»\nControl efectivo de la sociedad: Sí\nEdad: 41 años",
          pregunta: "¿Debe estar encuadrada en el RETA?",
          opciones: ["✅ SÍ, ALTA EN RETA", "❌ NO PROCEDE"],
          correcta: 0,
          explicacion: "RETA: mayores de 18 años que trabajan por cuenta propia, familiares colaboradores no asalariados, socios de CB/colectivas/comanditarias y administradores de SL/SA con control efectivo de la sociedad.",
          dialogo: "Soy mi propia jefa, mi propia empleada y mi mejor cliente moroso.",
          avatar: { extras: ["gafas"] }
        },
        {
          solicitante: "Don Pablo Emprendedor (29 años)",
          situacion: "Acaba de darse de alta como autónomo y ha oído hablar de la «tarifa plana». Quiere saber cuánto pagará y por cuánto tiempo.",
          documentoResumen: "Trámite: Tarifa plana para nuevos autónomos\nSituación: Alta reciente en RETA\nRendimiento neto previsto: Bajo\nSMI de referencia (2026): 1.221 €/mes (14 pagas)",
          pregunta: "¿Qué tarifa plana le corresponde y cuánto dura?",
          opciones: ["80 €/mes · 12 meses", "60 €/mes · 24 meses", "80 €/mes · 24 meses"],
          correcta: 0,
          explicacion: "Tarifa plana: 80 €/mes durante 12 meses (antes eran 60 € y 24 meses; con el MEI son unos 88,64 € reales). Se prorroga otros 12 meses si el rendimiento neto es inferior al SMI (1.221 €/mes en 2026).",
          dialogo: "Dicen que seré mi propio jefe. Mi jefe ya me ha pedido que trabaje el domingo."
        },
        {
          solicitante: "Don Hilario Contratos (50 años)",
          situacion: "Dueño de una panadería. Ha despedido hoy a un empleado y pregunta cuánto tiempo tiene para comunicar la baja a la Seguridad Social.",
          documentoResumen: "Trámite: Baja de trabajador\nEmpresa: Panadería «La Miga Feliz»\nFecha de cese: Hoy\nObligación consultada: Comunicar la BAJA a la TGSS",
          pregunta: "¿Cuál es el plazo para comunicar la BAJA?",
          opciones: ["⏱️ 3 DÍAS NATURALES", "📅 15 DÍAS HÁBILES", "🗓️ AL MES SIGUIENTE"],
          correcta: 0,
          explicacion: "Obligaciones de la empresa: AFILIACIÓN (una sola vez en la vida laboral), ALTA (antes de que empiece a trabajar) y BAJA (en 3 días naturales). Las cuotas se ingresan en la TGSS el mes siguiente.",
          dialogo: "He despedido a un empleado por quemar las magdalenas. Dos veces. En la misma hora."
        },
        {
          solicitante: "Doña Tomasa Temporales (33 años)",
          situacion: "Gerente de una tienda que contrata a personal solo para campañas concretas. Calcula las cuotas por desempleo de su empresa.",
          documentoResumen: "Trámite: Cálculo de cuota de la empresa\nContrato: Temporal (resto de contratos temporales)\nBase: BCCP\nOtras cuotas: FOGASA y FP",
          pregunta: "¿Qué tipo de cotización por desempleo paga la EMPRESA en este contrato?",
          opciones: ["5,5 % de la BCCP", "6,7 % de la BCCP", "23,6 % de la BCCP"],
          correcta: 1,
          explicacion: "Desempleo (empresa): 5,5 % en el tipo general (indefinidos, formativos, relevo e interinos) y 6,7 % en el resto de contratos temporales. Además FOGASA 0,2 %, FP 0,6 % y contingencias comunes 23,6 % + 0,75 % de MEI.",
          dialogo: "Tengo gente contratada solo para Navidad. Y para Reyes. Y para las rebajas. Y para el Black Friday…"
        }
      ]
    },

    /* ───────────────────────── FASE 2 ───────────────────────── */
    {
      id: 2,
      titulo: "Jornada 2 · Incapacidad temporal (IT) y permanente (IP)",
      descripcion: "Bajas por enfermedad y accidente: requisitos, cuantías, duración y grados de incapacidad permanente.",
      tiempoPorCaso: 50,
      jefeInicio: "Hoy llegan los de las bajas. Mucho catarro, mucha espalda y un montón de «yo es que estoy fatal». No se contagie, Folipe, y no confunda contingencias comunes con profesionales.",
      manual: [
        { titulo: "IT por contingencias comunes (enfermedad común / accidente no laboral)", puntos: [
          "Para enfermedad común: 180 días cotizados en los últimos 5 años.",
          "Días 1-3: nada. Días 4-15: 60 % BR (paga la EMPRESA). Días 16-20: 60 % BR (mutua/INSS). Desde el día 21: 75 % BR (mutua/INSS).",
          "El parte de baja lo da el médico de la Seguridad Social; la mutua solo puede proponer el alta."
        ]},
        { titulo: "IT por contingencias profesionales (accidente de trabajo / enfermedad profesional)", puntos: [
          "NO exige cotización previa.",
          "El día del accidente se cobra normal; desde el día siguiente, 75 % BR (mutua/INSS)."
        ]},
        { titulo: "Duración de la IT", puntos: [
          "Máximo 12 meses + prórroga del INSS de 6 meses (18 meses en total) para valorar la IP.",
          "Bajas de 1 a 4 días: el médico puede dar baja y alta a la vez."
        ]},
        { titulo: "Grados de incapacidad permanente", puntos: [
          "PARCIAL: disminución ≥ 33 % en tareas fundamentales → pago único de 24 BR.",
          "TOTAL: impide el trabajo habitual (compatible con otro) → 55 % BR vitalicia; 75 % si es mayor de 55 años con dificultad de empleo.",
          "ABSOLUTA: impide todo trabajo → 100 % BR.",
          "GRAN INVALIDEZ: absoluta + ayuda de tercera persona → 100 % BR + complemento mínimo del 45 %.",
          "Si el accidente se debe a falta de medidas de seguridad, la pensión se incrementa entre un 30 % y un 50 % a cargo de la empresa."
        ]}
      ],
      casos: [
        {
          solicitante: "Don Gregorio Gripe (30 años)",
          situacion: "Lleva tres meses en su primer empleo y se ha resfriado. Trae baja médica por enfermedad común y pide el subsidio de incapacidad temporal.",
          documentoResumen: "Trámite: Subsidio de IT por contingencias comunes\nCausa: Enfermedad común (gripe)\nDías cotizados en los últimos 5 años: 90\nAfiliado y de alta: Sí",
          pregunta: "¿Se concede la prestación económica por IT?",
          opciones: ["✅ CONCEDER", "❌ DENEGAR"],
          correcta: 1,
          explicacion: "La IT por enfermedad común exige estar afiliado y de alta, y haber cotizado 180 días en los 5 años anteriores a la baja. Con 90 días no se cumple el requisito.",
          dialogo: "Estornudo en tres idiomas. ¿Me paga la Seguridad Social un pañuelo?"
        },
        {
          solicitante: "Doña Reme Resfriada (44 años)",
          situacion: "Lleva 10 días de baja por enfermedad común y quiere saber quién le paga y cuánto.",
          documentoResumen: "Trámite: Consulta de cuantía de IT\nContingencia: Común (enfermedad)\nDía de baja: 10\nCotización previa: Suficiente (más de 180 días)",
          pregunta: "¿Cuánto cobra y quién paga en el día 10 de baja?",
          opciones: ["60 % BR · paga la EMPRESA", "60 % BR · paga la MUTUA / INSS", "75 % BR · paga la MUTUA / INSS"],
          correcta: 0,
          explicacion: "Contingencias comunes: días 1-3 nada; días 4-15 el 60 % de la BR a cargo de la empresa; días 16-20 el 60 % a cargo de mutua/INSS; desde el día 21 el 75 % BR (mutua/INSS).",
          dialogo: "Llevo diez días de baja y mi gato ya ha empezado a pedirme que le devuelva el sofá."
        },
        {
          solicitante: "Don Álvaro Andamio (36 años)",
          situacion: "Primer día de trabajo como albañil. Firmó el contrato esta mañana y a las 11:00 se cayó de un andamio.",
          documentoResumen: "Trámite: Subsidio de IT por accidente de trabajo\nDías cotizados previos: 0 (primer día de alta)\nContingencia: Profesional (accidente laboral)\nParte emitido por: Mutua",
          pregunta: "¿Tiene derecho a prestación y cuánto cobra desde el día siguiente al accidente?",
          opciones: ["❌ NO: le faltan 180 días cotizados", "✅ SÍ: 75 % BR (mutua/INSS)", "✅ SÍ: 60 % BR (empresa)"],
          correcta: 1,
          explicacion: "En contingencias profesionales (accidente de trabajo / enfermedad profesional) NO se exige cotización previa. El día del accidente se cobra como un día normal; desde el día siguiente, 75 % de la BR a cargo de la mutua/INSS.",
          dialogo: "¡Primer día de trabajo y ya me he caído de un andamio! ¡Qué manera de causar buena impresión!",
          avatar: { extras: ["casco", "vendaje"] }
        },
        {
          solicitante: "Doña Lucía Larga (53 años)",
          situacion: "Lleva 12 meses de baja por enfermedad común y teme que la den de alta de golpe.",
          documentoResumen: "Trámite: Duración de la IT\nTiempo de baja: 12 meses\nSituación médica: Sin alta\nÓrgano competente: INSS",
          pregunta: "¿Qué corresponde al agotarse los 12 meses de baja?",
          opciones: ["⏳ PRÓRROGA DEL INSS (hasta 6 meses más)", "🚪 ALTA AUTOMÁTICA INMEDIATA", "📆 OTROS 12 MESES"],
          correcta: 0,
          explicacion: "La IT dura como máximo 12 meses, con una prórroga del INSS de hasta 6 meses más. Transcurridos los 18 meses hay que valorar si pasa a incapacidad permanente.",
          dialogo: "Llevo un año de baja. Mi sofá y yo ya hemos firmado escritura de convivencia."
        },
        {
          solicitante: "Don Manuel Muñón (47 años)",
          situacion: "Operario con una lesión de mano. El médico certifica una disminución del 33 % en sus tareas fundamentales, pero puede seguir ejerciendo su profesión.",
          documentoResumen: "Trámite: Calificación de incapacidad permanente\nDisminución en tareas fundamentales: 33 %\nPuede seguir en su profesión: Sí\nSituación: Alta médica con secuelas",
          pregunta: "¿Qué grado y qué prestación corresponden?",
          opciones: ["PARCIAL · pago único de 24 BR", "TOTAL · 55 % BR vitalicia", "ABSOLUTA · 100 % BR"],
          correcta: 0,
          explicacion: "IP PARCIAL: disminución de al menos el 33 % en las tareas fundamentales de la profesión → indemnización única equivalente a 24 bases reguladoras.",
          dialogo: "Mi mano ya no hace lo que hacía. Mi mujer dice que antes tampoco.",
          avatar: { extras: ["vendaje"] }
        },
        {
          solicitante: "Don Rufino Retirado (58 años)",
          situacion: "Fontanero con una dolencia lumbar que le impide ejercer su trabajo habitual, aunque podría desempeñar otro. A su edad le cuesta encontrar empleo.",
          documentoResumen: "Trámite: Incapacidad permanente\nImposibilidad para su trabajo habitual: Sí\nPodría desempeñar otro trabajo: Sí\nEdad: 58 años · Dificultad para hallar empleo: Sí",
          pregunta: "¿Qué pensión vitalicia le corresponde?",
          opciones: ["55 % de la BR", "75 % de la BR", "100 % de la BR"],
          correcta: 1,
          explicacion: "IP TOTAL: impide el trabajo habitual pero es compatible con otro; pensión vitalicia del 55 % BR, que sube al 75 % si es mayor de 55 años y tiene dificultades para encontrar empleo.",
          dialogo: "No me levanto con ganas de coger una llave inglesa. Ni inglesa, ni de ninguna nacionalidad.",
          avatar: { extras: ["muleta"] }
        },
        {
          solicitante: "Doña Gracia Grande (60 años)",
          situacion: "Tras un grave accidente no puede realizar ningún trabajo y necesita ayuda constante de otra persona para vestirse, comer y asearse.",
          documentoResumen: "Trámite: Incapacidad permanente\nCapacidad laboral: Ninguna para cualquier trabajo\nAsistencia de tercera persona: Necesaria\nEdad: 60 años",
          pregunta: "¿Qué grado de incapacidad permanente corresponde?",
          opciones: ["ABSOLUTA · 100 % BR", "GRAN INVALIDEZ · 100 % BR + complemento mín. 45 %", "TOTAL · 55 % BR"],
          correcta: 1,
          explicacion: "GRAN INVALIDEZ: incapacidad absoluta que además requiere la asistencia de una tercera persona → 100 % de la BR más un complemento mínimo del 45 %.",
          dialogo: "Necesito ayuda hasta para rascarme la espalda. Ya sé que eso lo hace mi cuñado gratis, pero no es lo mismo.",
          serio: true,
          reaccionOk: "Gracias. De verdad que lo necesitaba.",
          reaccionKo: "Pero si necesito ayuda para todo… ¿cómo que no?",
          avatar: { extras: ["muleta"], estilo: "bun" }
        },
        {
          solicitante: "Don Segismundo Sinarnés (35 años)",
          situacion: "Sufrió un accidente de trabajo grave porque la máquina no tenía protecciones. La inspección confirma que la empresa incumplía las medidas de seguridad.",
          documentoResumen: "Trámite: Recargo de prestaciones\nCausa: Accidente de trabajo\nIncumplimiento detectado: Falta de medidas de seguridad\nResponsable: La empresa",
          pregunta: "¿Qué recargo se aplica y quién lo paga?",
          opciones: ["30-50 % MÁS · a cargo de la EMPRESA", "30-50 % MÁS · a cargo del INSS", "SIN RECARGO · son cosas que pasan"],
          correcta: 0,
          explicacion: "Si el accidente de trabajo se produce por falta de medidas de seguridad, la pensión se incrementa entre un 30 % y un 50 %, y ese recargo lo paga la empresa.",
          dialogo: "La máquina no tenía protección. Tenía, eso sí, un cartel muy bonito que decía «¡Cuidado!».",
          avatar: { extras: ["casco", "mono"] }
        }
      ]
    },

    /* ───────────────────────── FASE 3 ───────────────────────── */
    {
      id: 3,
      titulo: "Jornada 3 · Jubilación, viudedad y orfandad",
      descripcion: "Prestaciones por muerte y supervivencia, y la pensión de jubilación tras la reforma gradual hasta 2027.",
      tiempoPorCaso: 50,
      jefeInicio: "Jornada de pensiones, Folipe: viudedad, orfandad y jubilación. Se ruega empatía, rigor… y no mencionar a nadie que «la jubilación está muy lejos». Para ellos está bastante cerca.",
      manual: [
        { titulo: "Pensión de viudedad", puntos: [
          "Vitalicia y compatible con las rentas del trabajo. Se pierde si se vuelve a contraer matrimonio (salvo escasas rentas).",
          "Cuantía: 52 % de la BR (60 % si tiene 65 años o más y sin otros ingresos; hasta el 70 % con cargas familiares).",
          "Complemento para la reducción de la brecha de género (sustituye al antiguo complemento de maternidad del 5/10/15 %): 36,90 € al mes por hijo en 2026, hasta un máximo de 4 hijos."
        ]},
        { titulo: "Pensión de orfandad", puntos: [
          "Hijos menores de 21 años; ampliable hasta 25 si no trabaja o sus ingresos son inferiores al SMI (1.221 €/mes en 2026).",
          "Cuantía: 20 % de la BR por hijo (salvo orfandad absoluta)."
        ]},
        { titulo: "Jubilación (reforma gradual hasta 2027)", puntos: [
          "ORDINARIA en 2026: 65 años si se acreditan al menos 38 años y 3 meses cotizados; si no, 66 años y 10 meses. Desde 2027: 67 años (o 65 con 38 años y 6 meses).",
          "Para tener derecho hacen falta al menos 15 años cotizados (2 de ellos en los últimos 15).",
          "Base reguladora: media de los últimos 25 años cotizados.",
          "ANTICIPADA INVOLUNTARIA (crisis o reestructuración de la empresa): hasta 4 años antes de la edad ordinaria, con al menos 33 años cotizados y 6 meses como demandante de empleo.",
          "ANTICIPADA VOLUNTARIA: hasta 2 años antes de la edad ordinaria, con al menos 35 años cotizados."
        ]}
      ],
      casos: [
        {
          solicitante: "Doña Violeta Viuda (49 años)",
          situacion: "Su marido, trabajador en alta, falleció hace un mes. Ella trabaja a jornada completa y teme perder la pensión por tener sueldo.",
          documentoResumen: "Trámite: Pensión de viudedad\nCausante: Cónyuge fallecido (trabajador en alta)\nRentas del trabajo de la solicitante: Sí (empleo a jornada completa)\nNuevo matrimonio: No",
          pregunta: "¿Se concede la pensión de viudedad?",
          opciones: ["✅ CONCEDER (compatible con el trabajo)", "❌ DENEGAR (por tener sueldo)"],
          correcta: 0,
          explicacion: "La pensión de viudedad es vitalicia y compatible con las rentas del trabajo. Solo se pierde si se vuelve a contraer matrimonio (salvo excepciones por escasas rentas).",
          dialogo: "Mi marido me dejó el sofá, la hipoteca y una pensión. Solo me interesa lo último.",
          serio: true,
          reaccionOk: "Gracias. Ha sido un mes muy duro.",
          reaccionKo: "Pero si yo también cotizo… no lo entiendo."
        },
        {
          solicitante: "Doña Remedios Segundas (55 años)",
          situacion: "Cobra pensión de viudedad desde hace años y acaba de casarse de nuevo con un señor de buenos ingresos.",
          documentoResumen: "Trámite: Revisión de pensión de viudedad\nCambio: Nuevo matrimonio\nRentas del hogar: Normales (no escasas)\nPensión actual: Viudedad",
          pregunta: "¿Qué procede con la pensión de viudedad?",
          opciones: ["✅ MANTENERLA", "❌ EXTINGUIRLA"],
          correcta: 1,
          explicacion: "La viudedad se pierde si se vuelve a contraer matrimonio, salvo excepciones por escasas rentas. Aquí no hay escasez de rentas, así que se extingue.",
          dialogo: "Me he vuelto a casar. ¡Pero quiero seguir cobrando! El amor es sagrado, pero el dinero más."
        },
        {
          solicitante: "Doña Inés Numerosa (51 años)",
          situacion: "Viuda con tres hijos. Ha oído hablar del antiguo «complemento de maternidad» y quiere saber qué se le suma hoy a su pensión.",
          documentoResumen: "Trámite: Complemento de brecha de género en viudedad\nHijos: 3\nPensión base: 52 % de la base reguladora\nSituación: Viuda",
          pregunta: "¿Qué complemento le corresponde en 2026?",
          opciones: ["10 % de la pensión (antiguo complemento de maternidad)", "36,90 € al mes por hijo (3 hijos = 110,70 €/mes)", "Ninguno: solo se concede en la jubilación"],
          correcta: 1,
          explicacion: "El complemento de maternidad (5/10/15 %) fue sustituido por el complemento para la reducción de la brecha de género: una cantidad fija por hijo (36,90 €/mes en 2026), hasta un máximo de 4 hijos, y es compatible con la viudedad. La viudedad base es el 52 % de la BR (60-70 % según requisitos).",
          dialogo: "Tengo tres hijos. Cuando salgo de casa hago un recuento oficial en la puerta.",
          avatar: { estilo: "curly" }
        },
        {
          solicitante: "Don Tomás Huérfano (23 años)",
          situacion: "Su padre falleció. Trabaja en una fábrica con un sueldo superior al SMI y pide pensión de orfandad.",
          documentoResumen: "Trámite: Pensión de orfandad\nEdad: 23 años\nTrabaja: Sí\nIngresos: Superiores al SMI (1.221 €/mes en 14 pagas)",
          pregunta: "¿Se concede la pensión de orfandad?",
          opciones: ["✅ CONCEDER", "❌ DENEGAR"],
          correcta: 1,
          explicacion: "Orfandad: hijos menores de 21 años, ampliable hasta los 25 si el huérfano no trabaja o sus ingresos son inferiores al SMI. A los 23 años y con ingresos superiores al SMI, no procede.",
          dialogo: "Mi padre se fue, pero me dejó su sentido del humor y su deuda con el casero."
        },
        {
          solicitante: "Doña Luisa Madre (38 años)",
          situacion: "Su marido falleció y tiene un hijo de 14 años. Solicita la pensión de orfandad para él.",
          documentoResumen: "Trámite: Cuantía de pensión de orfandad\nHuérfanos: 1 menor de 21 años\nOrfandad absoluta: No (la madre vive)\nCausante: Padre fallecido",
          pregunta: "¿Qué porcentaje de la base reguladora cobra el huérfano?",
          opciones: ["52 % BR", "20 % BR", "100 % BR"],
          correcta: 1,
          explicacion: "Pensión de orfandad: 20 % de la base reguladora por cada hijo, salvo en la orfandad absoluta. (El 52 % es el porcentaje de la viudedad.)",
          dialogo: "Mi hijo tiene 14 años y come como si cotizara por tres.",
          serio: true,
          reaccionOk: "Gracias. Es todo lo que quiero para él.",
          reaccionKo: "Esto no puede ser… es solo un niño."
        },
        {
          solicitante: "Don Mariano Maratón (65 años)",
          situacion: "Ha trabajado toda su vida y acumula 40 años cotizados. Se presenta a los 65 años pidiendo la jubilación ordinaria.",
          documentoResumen: "Trámite: Jubilación ordinaria\nEdad: 65 años\nAños cotizados: 40\nReforma: Aplicación gradual hasta 2027 (en 2026: 65 años con 38 años y 3 meses cotizados)",
          pregunta: "¿Puede jubilarse ya con la pensión ordinaria?",
          opciones: ["✅ SÍ, ORDINARIA", "❌ NO, DEBE ESPERAR A LOS 66 AÑOS Y 10 MESES"],
          correcta: 0,
          explicacion: "Jubilación ordinaria en 2026: 65 años si se acreditan al menos 38 años y 3 meses cotizados; si no, 66 años y 10 meses. Con 40 años cotizados puede jubilarse a los 65.",
          dialogo: "Llevo 40 años cotizando. Mi espalda y yo hemos decidido jubilarnos juntos.",
          avatar: { estilo: "calvo", extras: ["bigote"] }
        },
        {
          solicitante: "Doña Pilar Prisas (67 años)",
          situacion: "Tiene 67 años y 16 años cotizados. Cumple los requisitos de la ordinaria y quiere saber con qué periodo se calcula su pensión.",
          documentoResumen: "Trámite: Cálculo de la base reguladora\nEdad: 67 años\nAños cotizados: 16\nSistema: Tras la reforma de pensiones",
          pregunta: "¿Qué periodo se toma para calcular la base reguladora?",
          opciones: ["Los últimos 15 años cotizados", "Los últimos 25 años cotizados", "Toda la vida laboral"],
          correcta: 1,
          explicacion: "Con la reforma, la base reguladora de la jubilación es la media de lo cotizado en los últimos 25 años (en el sistema anterior eran 15). Y con 67 años (edad ordinaria plena desde 2027) basta con haber cotizado 15 años.",
          dialogo: "Me han dicho que me calculan la pensión con «los últimos años». ¿Cuántos? ¡Que me da vértigo!"
        },
        {
          solicitante: "Don Casimiro Crisis (64 años)",
          situacion: "Su empresa cerró por crisis. Tiene 64 años y 34 años cotizados y quiere jubilarse cuanto antes.",
          documentoResumen: "Trámite: Jubilación anticipada\nCausa: Crisis empresarial (cierre de la empresa)\nEdad: 64 años\nAños cotizados: 34\nDemandante de empleo: más de 6 meses",
          pregunta: "¿Qué modalidad de jubilación le corresponde?",
          opciones: ["ANTICIPADA INVOLUNTARIA (hasta 4 años antes y 33 años cotizados)", "ANTICIPADA VOLUNTARIA (hasta 2 años antes y 35 años cotizados)", "ORDINARIA (ya cumple la edad, sin reducción)"],
          correcta: 0,
          explicacion: "Jubilación anticipada involuntaria (cese por crisis de la empresa): hasta 4 años antes de la edad ordinaria, con 33 años cotizados y 6 meses de demandante de empleo. La voluntaria permite adelantar solo hasta 2 años y exige 35 años cotizados (con 34 no llegaría). Y a los 64 con 34 años cotizados aún no cumple la edad ordinaria (66 años y 10 meses).",
          dialogo: "Mi empresa cerró. Me quedé con el boli, la grapadora y una planta que sobrevive por pura solidaridad."
        }
      ]
    },

    /* ───────────────────────── FASE 4 ───────────────────────── */
    {
      id: 4,
      titulo: "Jornada 4 · Prestación por desempleo (el paro)",
      descripcion: "Requisitos, situación legal de desempleo, cuantía, duración, vacaciones y nuevos contratos durante el paro.",
      tiempoPorCaso: 45,
      jefeInicio: "Última jornada, Folipe: el paro. Mucha cola, mucho currículum y mucha ironía. Recuerde: la tinta es gratis, pero los errores salen caros.",
      manual: [
        { titulo: "Requisitos", puntos: [
          "Haber cotizado como mínimo 360 días en los últimos 6 años.",
          "Estar en situación legal de desempleo y suscribir el compromiso de actividad.",
          "Solicitarla en los 15 días hábiles siguientes."
        ]},
        { titulo: "Situación legal de desempleo", puntos: [
          "Sí: despido, fin de contrato temporal, muerte/jubilación/invalidez del empresario, voluntad del trabajador con causa justa, cese del empresario en periodo de prueba (si el contrato anterior acabó por causa legal), víctima de violencia de género, reducción de jornada del 10 % al 70 %, fijos discontinuos.",
          "NO: dimisión voluntaria o no volver tras una readmisión."
        ]},
        { titulo: "Cuantía y duración", puntos: [
          "BR = media cotizada en los últimos 180 días. Primeros 180 días: 70 % BR; desde el día 181: 60 % BR (con topes máx./mín. según hijos e IPREM).",
          "Descuento de SS en el paro: 4,85 % (4,7 % CC + 0,15 % MEI). Cuantía 2026: mínima 560 € (sin hijos) / 749 € (con hijos); máxima 1.225 € (sin hijos), 1.400 € (1 hijo) y 1.575 € (2 o más), con IPREM de 600 €.",
          "Duración: 360-539 días cotizados → 120 días de paro; 540-719 → 180; 720-899 → 240; 900-1079 → 300; 1080-1259 → 360; … hasta 2160 o más → 720 días (24 meses máx.)."
        ]},
        { titulo: "Casos especiales", puntos: [
          "Vacaciones no disfrutadas: el paro empieza una vez pasados esos días.",
          "Nuevo contrato durante el paro: si dura menos de 1 año, al terminar se retoma el paro pendiente; si dura 1 año o más, hay derecho de opción (reanudar el paro pendiente o cobrar el nuevo)."
        ]}
      ],
      casos: [
        {
          solicitante: "Doña Paqui Parada (36 años)",
          situacion: "La han despedido. Trabajó 300 días en los últimos 6 años y trae todos los papeles… menos la mitad.",
          documentoResumen: "Trámite: Prestación por desempleo\nSituación legal de desempleo: Sí (despido)\nDías cotizados (últimos 6 años): 300\nCompromiso de actividad: Firmado",
          pregunta: "¿Se concede la prestación por desempleo?",
          opciones: ["✅ CONCEDER", "❌ DENEGAR"],
          correcta: 1,
          explicacion: "Para cobrar el paro hacen falta como mínimo 360 días cotizados en los últimos 6 años, además de estar en situación legal de desempleo, firmar el compromiso de actividad y solicitarlo en plazo. Con 300 días no se llega.",
          dialogo: "Me despidieron y, como soy previsora, traigo todos los papeles… menos la mitad."
        },
        {
          solicitante: "Don Dimas Dimitido (28 años)",
          situacion: "Con 800 días cotizados, dimitió porque quería «descubrirse a sí mismo». Solicita el paro.",
          documentoResumen: "Trámite: Prestación por desempleo\nCausa del cese: Dimisión voluntaria sin causa justa\nDías cotizados: 800\nSolicitud: En plazo",
          pregunta: "¿Se concede la prestación por desempleo?",
          opciones: ["✅ CONCEDER", "❌ DENEGAR"],
          correcta: 1,
          explicacion: "No hay situación legal de desempleo si se dimite voluntariamente (ni si no se vuelve tras una readmisión). Sí existiría por despido, fin de contrato temporal o voluntad del trabajador con causa justa.",
          dialogo: "Dimití para «encontrarme a mí mismo». Spoiler: estoy en la cola del INSS.",
          avatar: { extras: ["gorra"] }
        },
        {
          solicitante: "Doña Ariadna Aplazada (40 años)",
          situacion: "La despidieron ayer y quiere saber de cuánto tiempo dispone para solicitar la prestación.",
          documentoResumen: "Trámite: Solicitud de prestación por desempleo\nSituación legal de desempleo: Sí (despido)\nFecha del despido: Ayer\nConsulta: Plazo para solicitarla",
          pregunta: "¿Cuál es el plazo para solicitar el paro?",
          opciones: ["15 DÍAS HÁBILES", "15 DÍAS NATURALES", "3 MESES"],
          correcta: 0,
          explicacion: "El paro hay que solicitarlo en los 15 días hábiles siguientes a la situación legal de desempleo.",
          dialogo: "¿Días hábiles? ¡Para mí todos los días son hábiles… para quejarme!"
        },
        {
          solicitante: "Don Bartolo Bajón (45 años)",
          situacion: "Lleva 200 días cobrando el paro y se pregunta qué porcentaje cobrará a partir de ahora.",
          documentoResumen: "Trámite: Consulta de cuantía\nDías de prestación consumidos: 200\nBase reguladora: Media de los últimos 180 días cotizados\nTopes: Máx./mín. según hijos e IPREM",
          pregunta: "¿Qué porcentaje de la BR cobra a partir del día 181?",
          opciones: ["70 %", "60 %", "50 %"],
          correcta: 1,
          explicacion: "Los primeros 180 días (6 meses) se cobra el 70 % de la BR; del día 181 en adelante, el 60 % (con topes máximos y mínimos según hijos e IPREM). Además se descuenta el 4,85 % (4,7 % de CC + 0,15 % de MEI).",
          dialogo: "Llevo siete meses en paro. Mi currículum ya tiene más vida social que yo."
        },
        {
          solicitante: "Doña Dolores Duradera (39 años)",
          situacion: "Acaba de quedarse sin trabajo y ha reunido 900 días cotizados en los últimos 6 años. Quiere saber cuánto durará su paro.",
          documentoResumen: "Trámite: Duración de la prestación\nDías cotizados (últimos 6 años): 900\nSituación legal de desempleo: Sí\nSolicitud: En plazo",
          pregunta: "¿Cuántos días de paro le corresponden?",
          opciones: ["240 días", "300 días", "360 días"],
          correcta: 1,
          explicacion: "Duración según cotización: 360-539 días → 120 días de paro; 540-719 → 180; 720-899 → 240; 900-1079 → 300; 1080-1259 → 360; y así hasta 2160 o más → 720 días (24 meses máximo).",
          dialogo: "Tengo 900 días cotizados y 900 ganas de descansar."
        },
        {
          solicitante: "Don Vicente Vacaciones (52 años)",
          situacion: "Despedido. En su finiquito le abonan 10 días de vacaciones no disfrutadas.",
          documentoResumen: "Trámite: Inicio de la prestación\nSituación: Despido\nVacaciones no disfrutadas abonadas: 10 días\nDías cotizados: Suficientes",
          pregunta: "¿Cuándo empieza a contar el paro?",
          opciones: ["AL DÍA SIGUIENTE DEL DESPIDO", "UNA VEZ PASADOS LOS DÍAS DE VACACIONES", "NUNCA: LAS VACACIONES SUSTITUYEN AL PARO"],
          correcta: 1,
          explicacion: "Si se cobran vacaciones no disfrutadas, el paro empieza una vez pasados esos días.",
          dialogo: "Me han pagado las vacaciones que nunca disfruté. Es como cobrar una postal de un sitio al que no fui."
        },
        {
          solicitante: "Doña Nuria Nuevo (31 años)",
          situacion: "Cobrando el paro, ha encontrado un trabajo de 14 meses. Quiere saber qué ocurrirá cuando acabe.",
          documentoResumen: "Trámite: Nuevo contrato durante el paro\nPrestación pendiente: 120 días\nDuración del nuevo contrato: 14 meses (1 año o más)\nSituación: Contrato futuro",
          pregunta: "¿Qué derecho tendrá al terminar el nuevo contrato?",
          opciones: ["RETOMAR OBLIGATORIAMENTE EL PARO PENDIENTE", "DERECHO DE OPCIÓN: reanudar el paro pendiente o cobrar el nuevo", "PIERDE TODO EL PARO"],
          correcta: 1,
          explicacion: "Si el nuevo contrato dura menos de 1 año, al terminar se retoma el paro pendiente. Si dura 1 año o más, existe derecho de opción: reanudar el paro pendiente o cobrar el generado por el nuevo contrato.",
          dialogo: "Tengo trabajo nuevo, pero soy realista: contrato de 14 meses y ya estoy mirando el calendario."
        },
        {
          solicitante: "Doña Berta Bravía (29 años)",
          situacion: "Ha extinguido su contrato por ser víctima de violencia de género. Reúne 900 días cotizados y solicita la prestación.",
          documentoResumen: "Trámite: Prestación por desempleo\nCausa del cese: Víctima de violencia de género\nDías cotizados (últimos 6 años): 900\nCompromiso de actividad: Firmado",
          pregunta: "¿Existe situación legal de desempleo y se concede la prestación?",
          opciones: ["✅ CONCEDER", "❌ DENEGAR"],
          correcta: 0,
          explicacion: "Ser víctima de violencia de género que extingue o suspende su contrato es una situación legal de desempleo. Con 900 días cotizados (más de 360) y el compromiso de actividad, procede conceder la prestación.",
          dialogo: "Necesito irme de ese trabajo. Por favor, ¿puedo solicitar el desempleo?",
          serio: true,
          reaccionOk: "Gracias. Esto me ayuda más de lo que imagina.",
          reaccionKo: "Pero… necesito esa ayuda para poder salir adelante."
        }
      ]
    }
  ]
};
