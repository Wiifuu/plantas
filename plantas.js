const PLANTAS_DATA = [
  {
    id: "aloe-vera",
    nombre: "Aloe vera (Sábila)",
    emoji: "🪴",
    calida: false,
    linea1: "Hidrata y regenera la piel; alivia irritaciones y quemaduras.",
    linea2: "Aplicación tópica del gel natural sobre la piel limpia.",
    paraQueSirve: [
      "Hidrata y regenera la piel.",
      "Alivia irritaciones, quemaduras y pequeñas heridas.",
      "Tiene efecto cicatrizante."
    ],
    comoSeToma: "Aplicación tópica: aplicar el gel natural de la hoja sobre la piel limpia.",
    consejos: "No ingerir el látex amarillo (puede ser tóxico)."
  },
  {
    id: "yerbabuena",
    nombre: "Yerbabuena",
    emoji: "🌿",
    calida: false,
    linea1: "Mejora la digestión, alivia hinchazón, gases y náuseas.",
    linea2: "Infusión: 1 cucharada de hojas en 1 taza de agua caliente, reposar 5–10 min.",
    paraQueSirve: [
      "Mejora la digestión.",
      "Alivia hinchazón, gases y náuseas.",
      "Refresca el aliento."
    ],
    comoSeToma: "Infusión: 1 cucharada de hojas en 1 taza de agua caliente, dejar reposar 5–10 min.",
    consejos: "No exceder 3 tazas al día."
  },
  {
    id: "menta",
    nombre: "Menta",
    emoji: "🌱",
    calida: false,
    linea1: "Alivia gases, molestias estomacales, náuseas y estrés.",
    linea2: "Infusión: 6–8 hojas en 1 litro de agua, dejar reposar y colar.",
    paraQueSirve: [
      "Alivia gases y molestias estomacales.",
      "Reduce náuseas y estrés.",
      "Aporta sensación de frescura."
    ],
    comoSeToma: "Infusión: 6–8 hojas en 1 litro de agua, dejar reposar y colar.",
    consejos: "Evitar en exceso en personas con reflujo."
  },
  {
    id: "oregano",
    nombre: "Orégano",
    emoji: "🌸",
    calida: false,
    linea1: "Combate resfríos, problemas digestivos y tiene propiedades antibacterianas.",
    linea2: "Infusión: 1 cucharadita de hojas en 1 taza de agua, reposar 5–10 min.",
    paraQueSirve: [
      "Combate resfríos y problemas digestivos.",
      "Tiene propiedades antibacterianas."
    ],
    comoSeToma: "Infusión: 1 cucharadita de hojas en 1 taza de agua, dejar reposar 5–10 min.",
    consejos: "No usar en exceso, puede irritar el estómago."
  },
  {
    id: "romero",
    nombre: "Romero",
    emoji: "🌲",
    calida: false,
    linea1: "Mejora la digestión, alivia dolores musculares y estimula la memoria.",
    linea2: "Infusión: 1 cucharada en 1 litro de agua, dejar reposar y colar.",
    paraQueSirve: [
      "Mejora la digestión.",
      "Alivia dolores musculares.",
      "Estimula la memoria."
    ],
    comoSeToma: "Infusión: 1 cucharada en 1 litro de agua, dejar reposar y colar.",
    consejos: "No consumir en embarazo y evitar en exceso."
  },
  {
    id: "albahaca",
    nombre: "Albahaca",
    emoji: "🍃",
    calida: false,
    linea1: "Facilita la digestión, alivia cólicos y gases, aporta antioxidantes.",
    linea2: "Infusión o uso en comidas: hojas frescas en agua caliente o ensaladas.",
    paraQueSirve: [
      "Facilita la digestión.",
      "Alivia cólicos y gases.",
      "Aporta antioxidantes."
    ],
    comoSeToma: "Infusión o uso en comidas: hojas frescas en agua caliente o en ensaladas.",
    consejos: "Puede causar alergias en personas sensibles."
  },
  {
    id: "melisa-toronjil",
    nombre: "Melisa (Toronjil)",
    emoji: "🍀",
    calida: false,
    linea1: "Reduce estrés y ansiedad, alivia el insomnio y mejora la digestión.",
    linea2: "Infusión: 1 cucharada en 1 taza de agua, dejar reposar 5–10 min.",
    paraQueSirve: [
      "Reduce el estrés y la ansiedad.",
      "Alivia el insomnio.",
      "Mejora la digestión."
    ],
    comoSeToma: "Infusión: 1 cucharada en 1 taza de agua, dejar reposar 5–10 min.",
    consejos: "Ideal antes de dormir."
  },
  {
    id: "llanten-mayor",
    nombre: "Llantén mayor",
    emoji: "🌾",
    calida: false,
    linea1: "Alivia tos y afecciones respiratorias, cicatrizante, antiinflamatorio y digestivo.",
    linea2: "Infusión: 2 cucharadas en 1 litro de agua, reposar y colar.",
    paraQueSirve: [
      "Alivia la tos y afecciones respiratorias.",
      "Cicatrizante y antiinflamatorio.",
      "Mejora la digestión."
    ],
    comoSeToma: "Infusión: 2 cucharadas en 1 litro de agua, reposar y colar.",
    consejos: "Uso externo en heridas y no exceder su consumo."
  },
  {
    id: "paico",
    nombre: "Paico",
    emoji: "🌿",
    calida: true,
    linea1: "Combate parásitos intestinales y alivia gases y cólicos.",
    linea2: "Infusión suave (pocas hojas) en 1 taza de agua.",
    paraQueSirve: [
      "Combate parásitos intestinales.",
      "Alivia gases y cólicos."
    ],
    comoSeToma: "Infusión suave (pocas hojas) en 1 taza de agua.",
    consejos: "No usar en exceso, puede ser tóxico."
  },
  {
    id: "poleo",
    nombre: "Poleo",
    emoji: "🪻",
    calida: true,
    linea1: "Mejora la digestión y alivia gases y cólicos.",
    linea2: "Infusión: 1 cucharadita en 1 taza de agua, reposar 5–10 min.",
    paraQueSirve: [
      "Mejora la digestión.",
      "Alivia gases y cólicos."
    ],
    comoSeToma: "Infusión: 1 cucharadita en 1 taza de agua, reposar 5–10 min.",
    consejos: "Evitar en embarazo y niños."
  },
  {
    id: "ruda",
    nombre: "Ruda",
    emoji: "🌼",
    calida: true,
    linea1: "Alivia cólicos y espasmos; se usa como repelente natural.",
    linea2: "No se recomienda su consumo como infusión medicinal.",
    paraQueSirve: [
      "Alivia cólicos y espasmos.",
      "Se usa como repelente natural."
    ],
    comoSeToma: "No se recomienda su consumo como infusión medicinal.",
    consejos: "Puede ser tóxica, especialmente en embarazadas."
  },
  {
    id: "viadil-cedron",
    nombre: "Viadil (si es cedrón)",
    emoji: "🎋",
    calida: true,
    linea1: "Calma nervios y ansiedad y alivia molestias digestivas.",
    linea2: "Infusión: 1 cucharada en 1 litro de agua, reposar y colar.",
    paraQueSirve: [
      "Calma nervios y ansiedad.",
      "Alivia molestias digestivas."
    ],
    comoSeToma: "Infusión: 1 cucharada en 1 litro de agua, reposar y colar.",
    consejos: "Evitar uso prolongado."
  }
];

const CONSEJOS_GENERALES_PLANTAS = [
  "Usa agua recién hervida.",
  "Deja reposar 5–10 min.",
  "Cuela antes de beber."
];

const AVISO_IMPORTANTE_PLANTAS = [
  "No todas las plantas son aptas para todos.",
  "Consulta a un profesional si tomas medicamentos, estás embarazada, tienes alguna enfermedad o presentas reacciones adversas."
];
